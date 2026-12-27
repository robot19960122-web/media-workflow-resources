import test from 'node:test'
import assert from 'node:assert/strict'
import {gifBoundariesMs, align, renderLength, cueFlags, nearestFrame} from './timing-checks.mjs'

test('variable holds and loop boundary', () => {
  assert.deepEqual(gifBoundariesMs([4,12,4]), [0,40,160,200])
  assert.throws(() => gifBoundariesMs([-1]))
})
test('apply speed before translation', () => {
  const {speed, offsetAfterSpeed} = align(2,42,3,44)
  assert.equal(speed, 1.025)
  for (const [a,b] of [[2,3],[42,44]]) assert.ok(Math.abs(b/speed + offsetAfterSpeed - a) < 1e-9)
  assert.throws(() => align(0,0,1,2))
})
test('tail in output seconds', () => {
  assert.equal(renderLength(90,1.2,3),78)
  assert.throws(() => renderLength(90,0,0))
})
test('nested cues preserve longest coverage', () => {
  assert.deepEqual(cueFlags([[1,5],[3,4],[8,9]]), [[2,'overlap',2],[3,'gap',3]])
  assert.throws(() => cueFlags([[3,4],[2,3]]))
})
test('zero-based frame at constant rate', () => {
  assert.equal(nearestFrame(2.12,25,-0.08),51)
  assert.equal(nearestFrame(1,30000/1001),30)
  assert.throws(() => nearestFrame(0,25,-1))
})
