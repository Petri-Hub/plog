type NoiseKind = 'white' | 'crinkle'

type Engine = {
  context: AudioContext
  master: GainNode
  paperBus: GainNode
  noises: Record<NoiseKind, AudioBuffer>
}

type Filter = {
  type: BiquadFilterType
  frequency: number
  to?: number
  q?: number
}

type NoiseSound = {
  noise: NoiseKind
  filters: Filter[]
  attack: number
  peak: number
  duration: number
  rate?: number
  delay?: number
  output?: GainNode
}

type ToneSound = {
  from: number
  to: number
  peak: number
  attack: number
  duration: number
  delay?: number
}

type NotebookPage = {
  turnFrom: number
  turnTo: number
  bedFrom: number
  bedTo: number
  attack?: number
  duration: number
  delay: number
}

const masterVolume = 0.22
const paperVolume = 0.5
const noiseSeconds = 0.6

let engine: Engine | null = null
let lastPaperSound = -1

const between = (min: number, max: number): number => {
  return min + Math.random() * (max - min)
}

const createNoiseBuffer = (context: AudioContext, toSample: (index: number) => number) => {
  const buffer = context.createBuffer(
    1,
    Math.round(context.sampleRate * noiseSeconds),
    context.sampleRate,
  )
  const samples = buffer.getChannelData(0)

  for (let index = 0; index < samples.length; index++) {
    samples[index] = toSample(index)
  }

  return buffer
}

const createCrinkleSample = (): ((index: number) => number) => {
  const every = 160
  const chance = 0.35
  const floor = 0.25
  let grain = 0

  return (index) => {
    if (index % every === 0) {
      grain = Math.random() < chance ? Math.random() : grain * 0.6
    }

    return (Math.random() * 2 - 1) * (floor + grain)
  }
}

const createEngine = (): Engine | null => {
  if (typeof AudioContext === 'undefined') {
    return null
  }

  const context = new AudioContext()
  const master = context.createGain()
  const paperBus = context.createGain()

  master.gain.value = masterVolume
  master.connect(context.destination)
  paperBus.gain.value = paperVolume
  paperBus.connect(master)

  return {
    context,
    master,
    paperBus,
    noises: {
      white: createNoiseBuffer(context, () => Math.random() * 2 - 1),
      crinkle: createNoiseBuffer(context, createCrinkleSample()),
    },
  }
}

const getRunningEngine = (): Engine | null => {
  return engine?.context.state === 'running' ? engine : null
}

const createEnvelope = (
  context: AudioContext,
  {
    now,
    peak,
    attack,
    duration,
  }: Pick<ToneSound, 'peak' | 'attack' | 'duration'> & { now: number },
): GainNode => {
  const envelope = context.createGain()

  envelope.gain.setValueAtTime(0, now)
  envelope.gain.linearRampToValueAtTime(peak, now + attack)
  envelope.gain.exponentialRampToValueAtTime(0.001, now + duration)

  return envelope
}

const playNoise = (
  { context, master, noises }: Engine,
  { noise, filters, attack, peak, duration, rate = 1, delay = 0, output = master }: NoiseSound,
): void => {
  const now = context.currentTime + delay
  const source = context.createBufferSource()
  const envelope = createEnvelope(context, { now, peak, attack, duration })
  let chain: AudioNode = source

  source.buffer = noises[noise]
  source.playbackRate.value = rate

  for (const { type, frequency, to, q = 0.7 } of filters) {
    const filter = context.createBiquadFilter()

    filter.type = type
    filter.frequency.setValueAtTime(frequency, now)
    filter.Q.value = q

    if (to) {
      filter.frequency.exponentialRampToValueAtTime(to, now + duration)
    }

    chain.connect(filter)
    chain = filter
  }

  chain.connect(envelope)
  envelope.connect(output)
  source.start(now, Math.random() * 0.1)
  source.stop(now + duration + 0.02)
}

const playTone = (
  { context, master }: Engine,
  { from, to, peak, attack, duration, delay = 0 }: ToneSound,
): void => {
  const now = context.currentTime + delay
  const tone = context.createOscillator()
  const envelope = createEnvelope(context, { now, peak, attack, duration })

  tone.frequency.setValueAtTime(from, now)
  tone.frequency.exponentialRampToValueAtTime(to, now + duration)
  tone.connect(envelope)
  envelope.connect(master)
  tone.start(now)
  tone.stop(now + duration + 0.02)
}

const playNotebook = (
  running: Engine,
  { turnFrom, turnTo, bedFrom, bedTo, attack = 0.1, duration, delay }: NotebookPage,
): void => {
  playNoise(running, {
    noise: 'crinkle',
    rate: between(0.92, 1.08),
    filters: [{ type: 'bandpass', frequency: turnFrom, to: turnTo, q: 0.9 }],
    attack,
    peak: 0.6,
    duration,
    delay,
    output: running.paperBus,
  })
  playNoise(running, {
    noise: 'white',
    filters: [{ type: 'bandpass', frequency: bedFrom, to: bedTo, q: 0.6 }],
    attack,
    peak: 0.35,
    duration,
    delay,
    output: running.paperBus,
  })
}

const playNotebookPage = (running: Engine, delay: number): void => {
  playNotebook(running, {
    delay,
    turnFrom: between(1300, 1500),
    turnTo: between(2600, 2900),
    bedFrom: between(900, 1100),
    bedTo: between(1600, 1900),
    duration: between(0.3, 0.34),
  })
}

const playQuickPage = (running: Engine, delay: number): void => {
  playNotebook(running, {
    delay,
    turnFrom: between(1400, 1600),
    turnTo: between(2700, 3000),
    bedFrom: between(1000, 1200),
    bedTo: between(1700, 2000),
    attack: 0.05,
    duration: between(0.2, 0.23),
  })
}

const playSpiralPage = (running: Engine, delay: number): void => {
  const gap = between(0.025, 0.04)

  playNotebookPage(running, delay)

  for (let ring = 0; ring < 4; ring++) {
    playNoise(running, {
      noise: 'white',
      filters: [{ type: 'bandpass', frequency: between(4500, 5500), q: 4 }],
      attack: 0.001,
      peak: 0.5,
      duration: 0.012,
      delay: delay + 0.02 + ring * gap,
      output: running.paperBus,
    })
  }
}

const playSlidingSheet = (running: Engine, delay: number): void => {
  playNoise(running, {
    noise: 'white',
    filters: [
      { type: 'bandpass', frequency: between(700, 900), to: between(1500, 1800), q: 0.5 },
      { type: 'lowpass', frequency: 3000 },
    ],
    attack: 0.08,
    peak: 0.5,
    duration: between(0.32, 0.38),
    delay,
    output: running.paperBus,
  })
  playNoise(running, {
    noise: 'crinkle',
    filters: [
      { type: 'highpass', frequency: 1800 },
      { type: 'bandpass', frequency: between(3000, 3800), q: 0.8 },
    ],
    attack: 0.05,
    peak: 0.45,
    duration: between(0.22, 0.28),
    delay: delay + 0.04,
    output: running.paperBus,
  })
}

const paperSounds = [playNotebookPage, playQuickPage, playSpiralPage, playSlidingSheet]

export const playKey = (isSpace: boolean): void => {
  const running = getRunningEngine()

  if (!running) {
    return
  }

  const pitch = between(0.92, 1.08) * (isSpace ? 0.72 : 1)

  playNoise(running, {
    noise: 'white',
    filters: [{ type: 'bandpass', frequency: 4800 * pitch, q: 1.4 }],
    attack: 0.0005,
    peak: 0.55,
    duration: 0.016,
  })
  playTone(running, { from: 190 * pitch, to: 120, peak: 0.12, attack: 0.001, duration: 0.035 })
  playNoise(running, {
    noise: 'white',
    filters: [{ type: 'bandpass', frequency: 6500 * pitch, q: 1.6 }],
    attack: 0.0005,
    peak: 0.18,
    duration: 0.01,
    delay: 0.065,
  })
}

export const handleUserGesture = (): void => {
  engine ??= createEngine()

  if (engine?.context.state === 'suspended') {
    void engine.context.resume()
  }
}

export const playClick = (): void => {
  const running = getRunningEngine()

  if (!running) {
    return
  }

  playNoise(running, {
    noise: 'white',
    filters: [{ type: 'bandpass', frequency: 8000, q: 0.8 }],
    attack: 0.0005,
    peak: 0.42,
    duration: 0.012,
  })
  playTone(running, { from: 1020, to: 900, peak: 0.028, attack: 0.0005, duration: 0.012 })
  playNoise(running, {
    noise: 'white',
    filters: [{ type: 'bandpass', frequency: 8000, q: 0.8 }],
    attack: 0.0005,
    peak: 0.028,
    duration: 0.008,
    delay: 0.11,
  })
}

export const playPaper = (delay = 0): void => {
  const running = getRunningEngine()

  if (!running) {
    return
  }

  const choices = paperSounds.map((_, index) => index).filter((index) => index !== lastPaperSound)

  lastPaperSound = choices[Math.floor(Math.random() * choices.length)]
  paperSounds[lastPaperSound](running, delay)
}
