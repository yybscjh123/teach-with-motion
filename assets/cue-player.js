/*
把本文件全文内联到 HTML 的 script 中。先定义停点数 count 和纯绘制函数 render，再调用
const player = window.createCuePlayer({count, render})
停点从 0 编号。可传 duration 指定毫秒数或函数 i => 毫秒数，默认 600，0 直接到位。
render({i,t,dir,paused,reduced,votes}) 创建时同步执行一次。静止时 i 是当前停点，
t 和 dir 均为 0。运动时按同一条 i → i+1 轨迹绘制，线性进度 t ∈ [0,1]，
dir 为 ±1。缓动只依赖 t。反向从原位置折返，同向再按只完成当前镜。暂停时冻结。
系统或手动开启减少动态即到达目标停点。绘制端需按 reduced 关闭外部循环和 CSS 动画。
按钮绑定 next、prev、go(i)、reset、pause、resume、setReduced(bool)，卸载用 destroy。
vote(选项ID) 仅在停点生效，用 votes[问题所在停点编号] 读取。null 清空，返回该题即失效。
默认空格 / → 前进，← 后退，R 重置，P 暂停或继续。shortcuts 可传 {f, n, escape}
等小写键名对应的处理函数。keys:null 禁用键盘。测试时可注入 clock，需提供
requestAnimationFrame 和 cancelAnimationFrame。挂起超过 500 ms 的帧间隔不计时。
*/
window.createCuePlayer = function (options) {
  'use strict'
  const {count, render, duration = 600, shortcuts = {}, keys = window, clock = window} = options
  let reduced = !!options.reduced
  if (!Number.isSafeInteger(count) || count < 1 || typeof render !== 'function')
    throw new TypeError('需提供正整数 count 和绘制函数 render')
  const media = window.matchMedia?.('(prefers-reduced-motion: reduce)')
  let i = 0, dir = 0, elapsed = 0, length = 0, last = null, frame = null
  let paused = false, dead = false, votes = Object.freeze({})
  const minimal = () => !!(reduced || media?.matches)
  const target = () => dir > 0 ? i + 1 : i
  function stop() {
    if (frame !== null) clock.cancelAnimationFrame(frame)
    frame = last = null
  }
  function paint() {
    render({ i, t: dir ? elapsed / length : 0, dir, paused, reduced: minimal(), votes })
    if (!dead && dir && !paused && frame === null)
      frame = clock.requestAnimationFrame(tick)
  }
  function tick(now) {
    frame = null
    const dt = last === null ? 0 : now - last
    last = now
    // 恢复标签页时丢弃挂起时间。
    if (dt > 0 && dt <= 500) elapsed += dir * dt
    if (dir > 0 ? elapsed >= length : elapsed <= 0) go(target())
    else paint()
  }
  function go(n) {
    if (dead || !Number.isInteger(n) || n < 0 || n >= count) return
    stop()
    i = n
    dir = elapsed = 0
    paused = false
    const kept = {}
    for (const k of Object.keys(votes)) if (+k < n) kept[k] = votes[k]
    votes = Object.freeze(kept)
    paint()
  }
  function move(d) {
    if (dead) return
    if (dir === d) return go(target())
    if (!dir) {
      if (i + d < 0 || i + d >= count) return
      if (minimal()) return go(i + d)
      const low = Math.min(i, i + d)
      length = typeof duration === 'function' ? duration(low) : duration
      if (!Number.isFinite(length) || length < 0) throw new RangeError('镜头时长无效')
      if (!length) return go(i + d)
      i = low
      elapsed = d > 0 ? 0 : length
    }
    stop()
    paused = false
    dir = d
    if (elapsed === (d > 0 ? length : 0)) return go(target())
    paint()
  }
  function hold(flag) {
    if (dead || !dir || paused === flag) return
    stop()
    paused = flag
    paint()
  }
  function motionChanged() {
    if (dead) return
    if (minimal() && dir) go(target())
    else paint()
  }
  function vote(value) {
    if (dead || dir) return
    const next = {...votes}
    if (value == null) delete next[i]
    else next[i] = value
    votes = Object.freeze(next)
    paint()
  }
  const next = () => move(1), prev = () => move(-1), reset = () => go(0)
  const actions = new Map(Object.entries({
    ' ': next, arrowright: next, arrowleft: prev, r: reset, p: () => hold(!paused), ...shortcuts
  }))
  function onKey(e) {
    if (e.defaultPrevented || e.isComposing || e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) return
    const run = actions.get(e.key.toLowerCase())
    if (!run) return
    const controls = 'input,textarea,select,button,a[href],summary,[contenteditable],[role="button"],[role="slider"],[role="textbox"]'
    if ((e.composedPath?.() || [e.target]).some(el => el?.isContentEditable || el?.closest?.(controls))) return
    e.preventDefault()
    if (!e.repeat) run(e)
  }
  function destroy() {
    dead = true
    stop()
    keys?.removeEventListener('keydown', onKey)
    media?.removeEventListener?.('change', motionChanged)
  }
  paint()
  keys?.addEventListener('keydown', onKey)
  media?.addEventListener?.('change', motionChanged)
  return {
    next, prev, go, reset, vote, destroy,
    pause: () => hold(true), resume: () => hold(false),
    setReduced(flag) { reduced = !!flag; motionChanged() }
  }
};
