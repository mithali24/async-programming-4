import type { Recording } from "./types";
//playrecording
export function playRecording(
  recording: Recording,
  playSound: (key: string) => void,
) {
  if (!recording.beats.length) return;

  const start = recording.beats[0].timestamp;

  recording.beats.forEach((beat) => {
    const delay = beat.timestamp - start;

    setTimeout(() => {
      playSound(beat.key);
    }, delay);
  });
}
