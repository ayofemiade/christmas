// The sound of the town, made in the browser: wind in the trees, the bus, and paper. There are no sound files.
// Nothing is created before the visitor asks for sound.

/** How loud each of the three is at one step of the journey. */
export function mix(step: string, scene: number) {
  const bus = { "1.3-1.4a": 0.75, "1.4a-1.4b": 1, "1.4b": 0.8, "1.4c-2.1a": 0.3 }[step] ?? 0;
  const close = /^(3\.3|5\.[2-5])/.test(step);
  return {
    // Quieter where people are close, and almost gone in the memory.
    wind: scene === 4 ? 0.12 : close ? 0.35 : scene === 6 ? 0.8 : 1,
    bus,
    paper: step.startsWith("wash") ? 1 : 0,
  };
}

export function createTownSound() {
  const Context =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const audio = new Context();
  const main = audio.createGain();
  main.gain.value = 0;
  main.connect(audio.destination);

  // Four seconds of noise whose end runs into its beginning, so the loop is not heard.
  const rate = audio.sampleRate;
  const size = rate * 4;
  const fade = rate / 2;
  const noise = audio.createBuffer(1, size, rate);
  const raw = Float32Array.from({ length: size + fade }, () => Math.random() * 2 - 1);
  const data = noise.getChannelData(0);
  for (let i = 0; i < size; i++) {
    const k = i / fade;
    data[i] = k < 1 ? raw[i] * Math.sqrt(k) + raw[size + i] * Math.sqrt(1 - k) : raw[i];
  }

  const parts: AudioScheduledSourceNode[] = [];
  const start = <T extends AudioScheduledSourceNode>(node: T) => {
    node.start();
    parts.push(node);
    return node;
  };
  /** A slow change, up and down, of anything that can change. */
  const sway = (what: AudioParam, seconds: number, amount: number) => {
    const wave = audio.createOscillator();
    const depth = audio.createGain();
    wave.frequency.value = 1 / seconds;
    depth.gain.value = amount;
    wave.connect(depth);
    depth.connect(what);
    start(wave);
  };
  const hiss = (
    type: BiquadFilterType,
    pitch: number,
    q: number,
    level: number,
    out: AudioNode,
  ) => {
    const source = audio.createBufferSource();
    const filter = audio.createBiquadFilter();
    const gain = audio.createGain();
    source.buffer = noise;
    source.loop = true;
    filter.type = type;
    filter.frequency.value = pitch;
    filter.Q.value = q;
    gain.gain.value = level;
    // One connection at a time: older Safari returns nothing from connect().
    source.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    start(source);
    return { filter, gain };
  };
  const group = () => {
    const gain = audio.createGain();
    gain.gain.value = 0;
    gain.connect(main);
    return gain;
  };

  const wind = group();
  const low = hiss("lowpass", 240, 0.4, 0.3, wind);
  sway(low.gain.gain, 13, 0.1);
  const high = hiss("bandpass", 620, 1.4, 0.07, wind);
  // Two slow waves that never meet at the same place: gusts without a pattern.
  sway(high.filter.frequency, 17, 180);
  sway(high.gain.gain, 11, 0.035);

  const bus = group();
  hiss("lowpass", 130, 0.8, 0.22, bus);
  const engine = audio.createOscillator();
  const soft = audio.createBiquadFilter();
  const level = audio.createGain();
  engine.type = "triangle";
  engine.frequency.value = 41;
  soft.frequency.value = 160;
  level.gain.value = 0.2;
  sway(level.gain, 0.16, 0.05);
  engine.connect(soft);
  soft.connect(level);
  level.connect(bus);
  start(engine);

  const paper = group();
  const rustle = hiss("highpass", 2600, 0.5, 0.028, paper);
  sway(rustle.gain.gain, 0.37, 0.014);
  sway(rustle.gain.gain, 1.3, 0.012);

  const to = (what: AudioParam, value: number, seconds: number) =>
    what.setTargetAtTime(value, audio.currentTime, seconds);
  return {
    async on(yes: boolean) {
      if (yes) await audio.resume().catch(() => {});
      to(main.gain, yes ? 0.55 : 0, yes ? 0.5 : 0.15);
    },
    at(step: string, scene: number) {
      const now = mix(step, scene);
      to(wind.gain, now.wind, 1.2);
      to(bus.gain, now.bus, 0.9);
      to(paper.gain, now.paper, 0.4);
    },
    stop() {
      parts.forEach((part) => part.stop());
      void audio.close();
    },
  };
}
