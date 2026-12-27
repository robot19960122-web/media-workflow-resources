// Times in seconds unless the function name states otherwise.
function finite(x) {
  if (!Number.isFinite(x)) throw new TypeError('Expected a finite number')
  return x
}
function positive(x) {
  if (finite(x) <= 0) throw new RangeError('Expected a positive value')
  return x
}

export function gifBoundariesMs(delaysCs) {
  const marks = [0]
  for (const delay of delaysCs) {
    if (!Number.isSafeInteger(delay) || delay < 0) throw new RangeError('Invalid GIF delay')
    marks.push(marks.at(-1) + 10 * delay)
  }
  return marks
}

export function align(referenceStart, referenceEnd, sourceStart, sourceEnd) {
  const target = positive(finite(referenceEnd) - finite(referenceStart))
  const original = positive(finite(sourceEnd) - finite(sourceStart))
  const speed = original / target
  return {speed, offsetAfterSpeed: referenceStart - sourceStart / speed}
}

export function renderLength(duration, speed, tail) {
  if (finite(tail) < 0) throw new RangeError('Negative tail')
  return positive(duration) / positive(speed) + tail
}

export function cueFlags(cues, gapThreshold = 2) {
  positive(gapThreshold)
  let coveredUntil = -Infinity
  let previous = -Infinity
  const flags = []
  for (const [i, [start, end]] of cues.entries()) {
    if (finite(start) < 0 || finite(end) <= start) throw new RangeError('Invalid cue')
    if (start < previous) throw new RangeError('Sort cues by start time')
    if (start < coveredUntil) flags.push([i + 1, 'overlap', coveredUntil - start])
    if (i && start - coveredUntil >= gapThreshold) flags.push([i + 1, 'gap', start - coveredUntil])
    coveredUntil = Math.max(coveredUntil, end)
    previous = start
  }
  return flags
}

export function nearestFrame(seconds, fps, shift = 0) {
  const time = finite(seconds) + finite(shift)
  if (time < 0) throw new RangeError('Before frame zero')
  return Math.round(time * positive(fps))
}
