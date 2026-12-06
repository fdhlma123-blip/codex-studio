import React from "react";
import {Audio, staticFile} from "remotion";

const fade = (frame: number, start: number, peakAt: number, end: number, peak: number) => {
  if (frame <= start || frame >= end) return 0;
  if (frame < peakAt) return peak * (frame - start) / (peakAt - start);
  return peak * (end - frame) / (end - peakAt);
};

export const AudioTracks: React.FC = () => (
  <>
    <Audio src={staticFile("audio/room_tone.wav")} volume={0.12}/>
    <Audio src={staticFile("audio/breath.wav")} volume={(f) => fade(f, 8, 54, 164, 0.34)}/>
    <Audio src={staticFile("audio/glass_clink.wav")} volume={(f) => fade(f, 174, 188, 242, 0.52)}/>
    <Audio src={staticFile("audio/glass_resonance.wav")} volume={(f) => fade(f, 322, 360, 510, 0.42)}/>
    <Audio src={staticFile("audio/pad_music.wav")} volume={(f) => fade(f, 316, 440, 780, 0.26)}/>
  </>
);
