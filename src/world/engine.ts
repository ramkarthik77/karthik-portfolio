import type { State } from "./physics";

export function engineFrame(speed: number, throttle: number, boost: boolean) {
  const kmh = Math.max(0, Math.round(speed * 3.6));
  const bands = [0, 28, 48, 66, 84, 100, 130];
  const gear = Math.min(6, bands.filter((x) => kmh >= x).length);
  const rev = Math.min(
    1,
    (kmh - bands[gear - 1]) / (bands[gear] - bands[gear - 1]),
  );
  const load = Math.min(1, Math.abs(throttle));
  return {
    gear,
    rate:
      0.59 + 0.66 * rev + 0.19 * load + 0.045 * (gear - 1) + (boost ? 0.23 : 0),
    mix: Math.min(1, speed / 12 + 0.46 * load),
    volume: 0.19 + 0.27 * load + 0.08 * rev + (boost ? 0.16 : 0),
  };
}

function createSampleEngine(context: AudioContext) {
  const gain = context.createGain();
  gain.gain.value = 0;
  gain.connect(context.destination);
  const layers: { node: AudioBufferSourceNode; vol: GainNode }[] = [];
  const tone = context.createBiquadFilter();
  tone.type = 'lowpass';
  tone.frequency.value = 900;
  tone.connect(gain);
  let lastThrottle = 0, lastGear = 1, shiftUntil = 0, popAt = -10;
  let recording: AudioBuffer | undefined;
  const ready = fetch("/ferrari.mp3")
    .then((r) => {
      if (!r.ok) throw new Error("Engine sample unavailable");
      return r.arrayBuffer();
    })
    .then((b) => context.decodeAudioData(b))
    .then((buffer) => {
      if (context.state === "closed") return;
      recording = buffer;
      // Crossfade the tail of each excerpt into its leading samples.
      for (const [start, end] of [
        [0.4, 3.9],
        [4.0, 7.2],
        [7.2, 10.7],
        [10.0, 11.58],
      ]) {
        const len = Math.floor((end - start) * buffer.sampleRate),
          fade = Math.floor(0.085 * buffer.sampleRate),
          loop = context.createBuffer(
            buffer.numberOfChannels,
            len - fade,
            buffer.sampleRate,
          );
        for (let i = 0; i < buffer.numberOfChannels; i++) {
          const src = buffer
              .getChannelData(i)
              .subarray(Math.floor(start * buffer.sampleRate)),
            out = loop.getChannelData(i);
          out.set(src.subarray(fade, len));
          for (let j = 0; j < fade; j++)
            out[out.length - fade + j] =
              out[out.length - fade + j] * (1 - j / fade) + (src[j] * j) / fade;
        }
        const node = context.createBufferSource(),
          vol = context.createGain();
        node.buffer = loop;
        node.loop = true;
        vol.gain.value = 0;
        node.connect(vol).connect(tone);
        node.start(0, (layers.length * 0.37) % loop.duration);
        layers.push({ node, vol });
      }
    });
  function update(s: State, audible: boolean) {
    const now = context.currentTime,
      frame = engineFrame(Math.hypot(s.vx, s.vz), s.throttle, s.boosting);
    const speed = Math.hypot(s.vx, s.vz);
    const load = Math.max(0, s.throttle);
    if (frame.gear !== lastGear) shiftUntil = now + 0.14;
    if (audible && recording && lastThrottle > 0.5 && load < 0.1 && speed > 6 && now - popAt > 0.45) {
      const burst = context.createBufferSource(), envelope = context.createGain();
      burst.buffer = recording;
      burst.playbackRate.value = 0.85 + Math.random() * 0.3;
      envelope.gain.setValueAtTime(0, now);
      envelope.gain.linearRampToValueAtTime(0.22, now + 0.025);
      envelope.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      burst.connect(envelope).connect(gain);
      burst.start(now, 10.7, 0.24);
      burst.onended = () => { burst.disconnect(); envelope.disconnect(); };
      popAt = now;
    }
    lastThrottle = load; lastGear = frame.gear;
    const shifting = now < shiftUntil;
    const variation = 1 + 0.018 * Math.sin(now * 2.3) + 0.009 * Math.sin(now * 5.7);
    tone.frequency.setTargetAtTime(700 + 4200 * load + 1600 * frame.mix, now, 0.12);
    gain.gain.setTargetAtTime(audible ? frame.volume * (shifting ? 0.68 : 1) : 0, now, 0.045);
    const position = Math.min(3, frame.mix * (1.5 + 1.5 * load));
    layers.forEach(({ node, vol }, i) => {
      node.playbackRate.setTargetAtTime(
        (i ? frame.rate * (0.94 + i * 0.035) : 0.93 + frame.mix * 0.41) * variation * (shifting ? 0.87 : 1),
        now,
        0.055,
      );
      vol.gain.setTargetAtTime(Math.sqrt(Math.max(0, 1 - Math.abs(position - i))) * 0.75, now, 0.12);
    });
  }
  return { ready, update };
}

// F2004-era naturally aspirated 3 L V10 model, not a Ferrari recording.
// Each four-stroke cycle has ten combustion events over two crank revolutions.
export function v10Frame(speed: number, throttle: number, boost: boolean) {
  const frame = engineFrame(speed, throttle, boost);
  const load = Math.min(1, Math.max(0, throttle));
  const kmh = Math.max(0, speed * 3.6);
  const bands = [0, 28, 48, 66, 84, 100, 130];
  const travel = Math.max(0, Math.min(1,
    (kmh - bands[frame.gear - 1]) / (bands[frame.gear] - bands[frame.gear - 1]),
  ));
  const floor = frame.gear === 1 ? 3700 + 2500 * load : 10200;
  const rpm = Math.min(19000, floor + (18200 - floor) * travel + (boost ? 800 : 0));
  return { gear: frame.gear, rpm, firingHz: rpm / 12, load,
    volume: 0.16 + 0.40 * load + 0.13 * travel + (boost ? 0.08 : 0) };
}

// Original pressure-pulse wavetable, with uneven cylinder strengths/arrival
// times and different exhaust vs intake spectra. No recorded rev sequence.
function combustionWave(context: AudioContext, intake: boolean) {
  const real = new Float32Array(65), imag = new Float32Array(65);
  for (let h = 1; h < real.length; h++) {
    const rolloff = 1 / (1 + (h / (intake ? 26 : 17)) ** 1.8);
    for (let cylinder = 0; cylinder < 10; cylinder++) {
      const bank = cylinder % 2 === 0 ? 1 : (intake ? 0.68 : 0.79);
      const strength = bank * (1 + 0.075 * Math.sin(cylinder * 2.41));
      const phase = 2 * Math.PI * h * (cylinder / 10 + 0.0028 * Math.sin(cylinder * 1.81));
      const pressure = strength * rolloff / 10;
      real[h] += pressure * Math.cos(phase);
      imag[h] -= pressure * Math.sin(phase);
    }
  }
  return context.createPeriodicWave(real, imag);
}

function createV10(context: AudioContext) {
  const master = context.createGain();
  master.gain.value = 0;
  const limiter = context.createDynamicsCompressor();
  limiter.threshold.value = -14;
  limiter.knee.value = 15;
  limiter.ratio.value = 5;
  master.connect(limiter).connect(context.destination);
  const tone = context.createBiquadFilter();
  tone.type = "lowpass";
  tone.frequency.value = 1600;
  tone.Q.value = 0.55;
  tone.connect(master);

  function voice(intake: boolean) {
    const osc = context.createOscillator(), level = context.createGain();
    osc.setPeriodicWave(combustionWave(context, intake));
    osc.frequency.value = 3700 / 120;
    level.gain.value = 0;
    const resonance = context.createBiquadFilter();
    resonance.type = "peaking";
    resonance.frequency.value = intake ? 2400 : 560;
    resonance.Q.value = intake ? 0.9 : 0.72;
    resonance.gain.value = intake ? 4 : 3.5;
    osc.connect(resonance).connect(level).connect(tone);
    osc.start();
    return { osc, level, resonance };
  }
  const exhaust = voice(false), intake = voice(true);
  const noise = context.createBuffer(1, context.sampleRate * 4, context.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;

  function texture(type: BiquadFilterType, frequency: number, q: number) {
    const source = context.createBufferSource(), filter = context.createBiquadFilter(), level = context.createGain();
    source.buffer = noise;
    source.loop = true;
    filter.type = type;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    level.gain.value = 0;
    source.connect(filter).connect(level).connect(master);
    source.start(0, Math.random() * noise.duration);
    return { filter, level };
  }
  const gas = texture("bandpass", 1300, 0.75);
  const wind = texture("lowpass", 600, 0.4);
  const tyres = texture("bandpass", 1800, 2.8);
  // Short, independently shaped exhaust transients, never replayed rev clips.
  function crackle(now: number, intensity: number) {
    const burst = context.createBufferSource(), envelope = context.createGain(), filter = context.createBiquadFilter();
    burst.buffer = noise;
    burst.playbackRate.value = 0.85 + Math.random() * 0.5;
    filter.type = "lowpass";
    filter.frequency.value = 950 + Math.random() * 2800;
    const duration = 0.065 + Math.random() * 0.09;
    envelope.gain.setValueAtTime(0, now);
    envelope.gain.linearRampToValueAtTime(intensity, now + 0.004);
    envelope.gain.exponentialRampToValueAtTime(0.001, now + duration);
    burst.connect(filter).connect(envelope).connect(master);
    burst.start(now, Math.random() * 2.8, duration * 1.4);
    burst.stop(now + duration + 0.005);
    burst.onended = () => { burst.disconnect(); filter.disconnect(); envelope.disconnect(); };
  }
  let lastGear = 1, lastLoad = 0, lastBoost = false, lastFlame = 0;
  let lastAudible = false, shiftUntil = 0, popAt = -10;
  function update(s: State, audible: boolean) {
    const now = context.currentTime, speed = Math.hypot(s.vx, s.vz);
    const f = v10Frame(speed, s.throttle, s.boosting);
    const changedGear = lastAudible && f.gear !== lastGear;
    if (audible && changedGear) shiftUntil = now + 0.105;
    if (!audible || !lastAudible) shiftUntil = 0;
    const shifting = now < shiftUntil;
    // Flutter from combustion imbalance, not periodic recordings or rev sweeps.
    const jitter = 1 + 0.004 * Math.sin(now * 23.4) + 0.002 * Math.sin(now * 41.1);
    const crank = f.rpm / 120 * jitter * (shifting ? 0.93 : 1);
    exhaust.osc.frequency.setTargetAtTime(crank, now, shifting ? 0.022 : 0.065);
    intake.osc.frequency.setTargetAtTime(crank, now, shifting ? 0.022 : 0.065);
    const cut = shifting ? 0.24 : 1;
    exhaust.level.gain.setTargetAtTime((0.37 + 0.24 * f.load) * cut, now, 0.025);
    intake.level.gain.setTargetAtTime((0.08 + 0.29 * f.load) * cut, now, 0.04);
    tone.frequency.setTargetAtTime(1500 + f.rpm * 0.25 + 4200 * f.load, now, 0.07);
    intake.resonance.frequency.setTargetAtTime(1450 + f.firingHz * 1.15, now, 0.06);
    gas.filter.frequency.setTargetAtTime(800 + f.firingHz * 1.6, now, 0.09);
    gas.level.gain.setTargetAtTime((0.027 + 0.12 * f.load) * cut, now, 0.07);
    wind.filter.frequency.setTargetAtTime(400 + speed * 48, now, 0.1);
    wind.level.gain.setTargetAtTime(Math.min(0.16, speed * speed / 6500), now, 0.1);
    tyres.level.gain.setTargetAtTime(Math.min(0.22, Math.max(0, Math.abs(s.slip) - 2.5) * 0.033), now, 0.06);
    master.gain.setTargetAtTime(audible ? f.volume : 0, now, audible ? 0.035 : 0.015);
    const lift = lastLoad > 0.5 && f.load < 0.1 && speed > 6;
    const flame = s.flame > 0.55 && lastFlame <= 0.55;
    if (audible && lastAudible && now - popAt > 0.14 && (lift || flame || changedGear || (s.boosting && !lastBoost))) {
      crackle(now, lift ? 0.45 : 0.29);
      if (lift && Math.random() > 0.35) crackle(now + 0.045, 0.22);
      popAt = now;
    }
    lastGear = f.gear;
    lastLoad = f.load;
    lastBoost = s.boosting;
    lastFlame = s.flame;
    lastAudible = audible;
  }
  return { update };
}

export function createEngine() {
  const context = new AudioContext();
  const car = createV10(context);
  let bike: ReturnType<typeof createSampleEngine> | undefined;
  let bikeFailed = false;
  function update(s: State, audible: boolean, vehicle: "car" | "bike" = "car") {
    car.update(s, audible && vehicle === "car");
    if (audible && vehicle === "bike" && !bike && !bikeFailed) {
      bike = createSampleEngine(context);
      // The legacy motorcycle sample is optional; a failed fetch must not mute the V10.
      void bike.ready.catch(() => { bikeFailed = true; bike = undefined; });
    }
    bike?.update(s, audible && vehicle === "bike");
  }
  return { context, ready: Promise.resolve(), update };
}
