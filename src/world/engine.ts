import type { State } from "./physics";

export function engineFrame(speed: number, throttle: number, boost: boolean) {
  const kmh = Math.round(speed * 3.6);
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
  const ready = fetch("/ferrari.mp3")
    .then((r) => r.arrayBuffer())
    .then((b) => context.decodeAudioData(b))
    .then((buffer) => {
      if (context.state === "closed") return;
      // Crossfade the tail of each excerpt into its leading samples.
      for (const [start, end] of [
        [0.4, 3.9],
        [10.7, 11.58],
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
        node.connect(vol).connect(gain);
        node.start();
        layers.push({ node, vol });
      }
    });
  function update(s: State, audible: boolean) {
    const now = context.currentTime,
      frame = engineFrame(Math.hypot(s.vx, s.vz), s.throttle, s.boosting);
    gain.gain.setTargetAtTime(audible ? frame.volume : 0, now, 0.045);
    layers.forEach(({ node, vol }, i) => {
      node.playbackRate.setTargetAtTime(
        i ? frame.rate : 0.93 + frame.mix * 0.41,
        now,
        0.055,
      );
      vol.gain.setTargetAtTime(i ? frame.mix : 1 - frame.mix, now, 0.07);
    });
  }
  return { context, ready, update };
}
