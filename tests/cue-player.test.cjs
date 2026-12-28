const assert = require('node:assert/strict')
const { test } = require('node:test')
const vm = require('node:vm')
const fs = require('node:fs')
const path = require('node:path')
const source = fs.readFileSync(path.join(__dirname, '../assets/cue-player.js'), 'utf8')

function lesson(reduced = false) {
  let pending = null
  let last
  const clock = {
    requestAnimationFrame(render) { pending = render; return 1 },
    cancelAnimationFrame() { pending = null },
  }
  const window = {}
  vm.runInNewContext(source, { window })
  const player = window.createCuePlayer({
    count: 3, duration: 400, clock, keys: null, reduced,
    render(frame) { last = frame },
  })
  return {
    player,
    frame: () => last,
    tick(ms) {
      const fn = pending
      pending = null
      assert.ok(fn, 'Expected a scheduled frame')
      fn(ms)
    },
  }
}

test('reduced motion skips animation, clamps endpoints and clears a vote on return', () => {
  const { player, frame } = lesson(true)
  assert.equal(frame().i, 0)
  player.prev()
  assert.equal(frame().i, 0)
  player.vote('B')
  player.next()
  assert.equal(frame().votes[0], 'B')
  player.prev()
  assert.equal(frame().votes[0], undefined)
  player.go(2)
  player.next()
  assert.equal(frame().i, 2)
  player.reset()
  assert.equal(frame().i, 0)
})

test('a paused transition resumes at the same position and can reverse', () => {
  const { player, frame, tick } = lesson()
  player.next()
  tick(0)
  tick(200)
  assert.equal(frame().t, 0.5)
  player.pause()
  assert.equal(frame().paused, true)
  player.resume()
  tick(9000)
  assert.equal(frame().t, 0.5)
  player.prev()
  tick(9100)
  tick(9300)
  assert.equal(frame().dir, 0)
  assert.equal(frame().i, 0)
})

test('an extra forward press completes only the current step', () => {
  const { player, frame } = lesson()
  player.next()
  player.next()
  assert.equal(frame().i, 1)
  assert.equal(frame().dir, 0)
  player.destroy()
  player.next()
  assert.equal(frame().i, 1)
})
