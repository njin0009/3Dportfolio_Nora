// A shared D–A–E motif changes rhythm and instrumentation with each decision.
// A step is an eighth note. The Web Audio clock handles timing between UI updates.
type Cue = {
  bpm: number
  roots: number[]
  chords: number[][]
  motif: number[]
  pulse: number
  beat: number[]
  arpeggio?: number[]
}
const D = [54, 57, 61, 64],
  Bm = [54, 57, 61, 62],
  G = [55, 59, 62, 66],
  A = [52, 57, 59, 64]
const Em = [52, 55, 59, 62],
  FsharpMinor = [54, 57, 61, 64]
const score: Cue[] = [
  // Home, widely spaced bell notes over a slow pad.
  {
    bpm: 66,
    roots: [38, 35, 31, 33],
    chords: [D, Bm, G, A],
    motif: [74, 0, 0, 81, 0, 0, 76, 0, 0, 78, 0, 0, 73, 0, 0, 0],
    pulse: 0,
    beat: [],
  },
  // The release review, a steady low pulse.
  {
    bpm: 84,
    roots: [35, 31, 38, 33],
    chords: [Bm, G, D, A],
    motif: [74, 0, 69, 0, 0, 76, 0, 73, 0, 0, 71, 0, 0, 69, 0, 0],
    pulse: 0.048,
    beat: [0, 4],
  },
  // Interviews, alternating questions and answers.
  {
    bpm: 74,
    roots: [31, 38, 40, 33],
    chords: [G, D, Em, A],
    motif: [71, 0, 74, 0, 0, 81, 0, 0, 78, 0, 76, 0, 0, 74, 0, 0],
    pulse: 0,
    beat: [],
    arpeggio: [0, -1, 2, -1, 1, -1, 2, -1],
  },
  // PathwayIQ, a brighter rising sequence.
  {
    bpm: 94,
    roots: [38, 33, 35, 31],
    chords: [D, A, Bm, G],
    motif: [74, 0, 0, 78, 0, 81, 0, 83, 0, 0, 81, 0, 76, 0, 0, 0],
    pulse: 0.038,
    beat: [0, 4, 7],
    arpeggio: [0, 1, 2, 3, 1, 2, 3, 2],
  },
  // The outage, tight minor-key ostinato.
  {
    bpm: 114,
    roots: [35, 30, 31, 40],
    chords: [Bm, FsharpMinor, G, Em],
    motif: [74, 0, 73, 0, 0, 71, 0, 0, 0, 73, 0, 76, 0, 0, 0, 0],
    pulse: 0.056,
    beat: [0, 3, 4, 6],
    arpeggio: [0, 1, 0, 2, 0, 1, 3, 2],
  },
  // Sunrise, bring the motif back over a major resolution.
  {
    bpm: 70,
    roots: [31, 33, 38, 38],
    chords: [G, A, D, [54, 57, 62, 66]],
    motif: [
      74, 0, 0, 81, 0, 0, 83, 0, 81, 0, 0, 76, 0, 0, 74, 0, 78, 0, 0, 81, 0, 0, 76, 0, 74, 0, 0, 0,
      0, 0, 0, 0,
    ],
    pulse: 0,
    beat: [],
    arpeggio: [0, -1, 1, -1, 3, -1, 2, -1],
  },
]
type Instrument = 'pad' | 'bell' | 'pluck' | 'kick' | 'bass'
let context: AudioContext | undefined
let master: GainNode | undefined
let track: GainNode | undefined
let loop: number | undefined
let muteTimer: number | undefined
let playing = false

function note(
  bus: GainNode,
  pitch: number,
  at: number,
  length: number,
  volume: number,
  kind: Instrument,
  pan = 0,
) {
  const ctx = bus.context
  const env = ctx.createGain(),
    stereo = ctx.createStereoPanner()
  stereo.pan.value = pan
  env.connect(stereo).connect(bus)
  const attack = kind === 'pad' ? length * 0.26 : kind === 'kick' ? 0.004 : 0.018
  env.gain.setValueAtTime(0, at)
  env.gain.linearRampToValueAtTime(volume, at + attack)
  if (kind === 'pad') env.gain.setValueAtTime(volume * 0.85, at + length * 0.58)
  env.gain.exponentialRampToValueAtTime(0.0001, at + length)
  const hz = 440 * Math.pow(2, (pitch - 69) / 12)
  const voices =
    kind === 'pad'
      ? [
          [0.997, 0.5],
          [1.003, 0.5],
        ]
      : kind === 'bell'
        ? [
            [1, 1],
            [2, 0.19],
            [3.002, 0.055],
          ]
        : [[1, 1]]
  for (const [ratio, gain] of voices) {
    const osc = ctx.createOscillator(),
      voice = ctx.createGain()
    osc.type = kind === 'pluck' ? 'triangle' : 'sine'
    osc.frequency.setValueAtTime(hz * ratio, at)
    if (kind === 'kick') osc.frequency.exponentialRampToValueAtTime(42, at + 0.105)
    voice.gain.value = gain
    osc.connect(voice).connect(env)
    osc.start(at)
    osc.stop(at + length + 0.015)
  }
}

function schedule(bus: GainNode, cue: Cue, tick: number, at: number) {
  const beat = tick % 8,
    bar = Math.floor(tick / 8) % cue.roots.length
  const step = 30 / cue.bpm,
    chord = cue.chords[bar],
    root = cue.roots[bar]
  if (beat === 0) {
    chord.forEach((pitch, i) =>
      note(bus, pitch, at + i * 0.043, step * 10, 0.039, 'pad', (i - 1.5) * 0.32),
    )
    note(bus, root, at, step * 9, 0.078, 'pad')
  }
  const pitch = cue.motif[tick % cue.motif.length]
  if (pitch) {
    note(bus, pitch, at, step * 5, 0.052, 'bell', -0.14)
    note(bus, pitch, at + step * 1.5, step * 3, 0.012, 'bell', 0.48)
  }
  const index = cue.arpeggio?.[beat] ?? -1
  if (index >= 0)
    note(bus, chord[index] + 12, at, step * 1.9, 0.019, 'pluck', beat % 2 ? 0.32 : -0.32)
  if (cue.pulse && beat % 2 === 0) note(bus, root + 12, at, step * 1.8, cue.pulse, 'bass')
  if (cue.beat.includes(beat)) note(bus, 48, at, 0.29, 0.078, 'kick')
}

function fadeOut() {
  window.clearInterval(loop)
  if (!track || !context) return
  const old = track,
    now = context.currentTime
  old.gain.cancelScheduledValues(now)
  old.gain.setTargetAtTime(0, now, 0.19)
  window.setTimeout(() => old.disconnect(), 1250)
  track = undefined
}

export function scoreChapter(level: number) {
  if (!playing || !context || !master) return
  fadeOut()
  const ctx = context,
    bus = ctx.createGain(),
    cue = score[level]
  track = bus
  bus.connect(master)
  bus.gain.setValueAtTime(0.14, ctx.currentTime)
  bus.gain.linearRampToValueAtTime(1, ctx.currentTime + 0.55)
  let tick = 0,
    at = ctx.currentTime + 0.025
  const step = 30 / cue.bpm
  const fill = () => {
    // Do not replay a backlog after a suspended tab wakes up.
    if (at < ctx.currentTime) at = ctx.currentTime + 0.018
    while (at < ctx.currentTime + 0.38) {
      schedule(bus, cue, tick++, at)
      at += step
    }
  }
  fill()
  loop = window.setInterval(fill, 75)
}
export function sound(on: boolean, level: number) {
  window.clearTimeout(muteTimer)
  playing = on
  if (!on) {
    fadeOut()
    if (master && context) {
      master.gain.setTargetAtTime(0, context.currentTime, 0.02)
      muteTimer = window.setTimeout(() => context?.suspend(), 160)
    }
    return
  }
  context ??= new AudioContext()
  if (!master) {
    master = context.createGain()
    master.connect(context.destination)
  }
  context.resume()
  master.gain.setTargetAtTime(0.87, context.currentTime, 0.03)
  scoreChapter(level)
}
export function soften(reading: boolean) {
  if (playing && master && context)
    master.gain.setTargetAtTime(reading ? 0.32 : 0.87, context.currentTime, 0.16)
}
export function chime(star = false) {
  if (!playing || !context || !master) return
  const bus = master,
    at = context.currentTime
  const melody = star ? [74, 78, 81, 86] : [69, 76]
  melody.forEach((pitch, i) => note(bus, pitch, at + 0.095 * i, 0.74, 0.049, 'bell'))
}
