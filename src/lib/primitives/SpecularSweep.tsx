import React from "react";
export const SpecularSweep: React.FC<{position: number; opacity?: number}> = ({position, opacity = 1}) => (
  <div aria-hidden="true" style={{position: "absolute", inset: 0, pointerEvents: "none", opacity, background: `linear-gradient(110deg, transparent ${position-5}%, rgba(244,218,174,.12) ${position}%, transparent ${position+8}%)`}}/>
);
