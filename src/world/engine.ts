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

export function createEngine() {
  const context = new AudioContext(),
    gain = context.createGain();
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
    .then((r) => r.arrayBuffer())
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
  return { context, ready, update };
}
