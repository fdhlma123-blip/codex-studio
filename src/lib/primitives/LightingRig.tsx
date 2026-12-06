import React from "react";

type Light = {direction?: string; intensity?: number; temperatureK?: number; softness?: number};
type Rig = {key?: Light; rim?: Light | null; negativeFill?: {side?: string; strength?: number} | null};
export const LightingRig: React.FC<{lighting: Rig}> = ({lighting}) => {
  const key = lighting.key ?? {};
  const rim = lighting.rim ?? null;
  const keyColor = (key.temperatureK ?? 3200) < 4000 ? "255,210,150" : "230,236,255";
  const keyOpacity = Math.min(0.55, (key.intensity ?? 0.6) * 0.42);
  const keyPosition = key.direction === "camera-right" ? "100% 35%" : key.direction === "top" ? "50% 0%" : "0% 38%";
  return (
    <>
      <div style={{position: "absolute", inset: 0, pointerEvents: "none", background: `radial-gradient(ellipse at ${keyPosition}, rgba(${keyColor},${keyOpacity}) 0%, transparent 48%)`, filter: `blur(${Math.round((key.softness ?? .7) * 28)}px)`}} />
      {rim ? <div style={{position: "absolute", inset: 0, pointerEvents: "none", background: `linear-gradient(110deg, transparent 58%, rgba(220,174,103,${Math.min(.5, (rim.intensity ?? .5) * .35)}) 72%, transparent 84%)`}} /> : null}
      {lighting.negativeFill ? <div style={{position: "absolute", inset: 0, pointerEvents: "none", background: lighting.negativeFill.side === "camera-left" ? "linear-gradient(90deg, rgba(0,0,0,.72), transparent 52%)" : "linear-gradient(270deg, rgba(0,0,0,.72), transparent 52%)", opacity: lighting.negativeFill.strength ?? .5}} /> : null}
    </>
  );
};
