import type { Recording } from "./types";

export function saveRecording(recording: Recording) {
  localStorage.setItem("recording", JSON.stringify(recording));
}

export function loadRecording(): Recording | null {
  const data = localStorage.getItem("recording");
  return data ? JSON.parse(data) : null;
}

export function clearRecording() {
  localStorage.removeItem("recording");
}
