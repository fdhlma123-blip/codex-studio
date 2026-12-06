import React from "react";
export const DepthPlane: React.FC<{kind: "foreground" | "background"; opacity?: number}> = ({kind, opacity = .5}) => (
  <div aria-hidden="true" style={{position: "absolute", inset: 0, pointerEvents: "none", opacity, background: kind === "foreground" ? "linear-gradient(90deg, rgba(0,0,0,.62), transparent 18%, transparent 82%, rgba(0,0,0,.5))" : "linear-gradient(180deg, rgba(4,4,6,.35), transparent 44%, rgba(0,0,0,.7))"}} />
);
