import React from "react";

type Props = {children?: React.ReactNode; background?: string; vignette?: number; grain?: number; atmosphere?: boolean};
export const SceneSurface: React.FC<Props> = ({children, background = "#0B0B0F", vignette = 0.8, grain = 0.08, atmosphere = true}) => (
  <div style={{position: "absolute", inset: 0, overflow: "hidden", background, isolation: "isolate"}}>
    {atmosphere ? <div style={{position: "absolute", inset: 0, background: "radial-gradient(ellipse at 48% 42%, rgba(68,54,42,.22), transparent 54%), linear-gradient(115deg, #171512 0%, #09090c 56%, #050507 100%)"}} /> : null}
    <div style={{position: "absolute", inset: 0, opacity: vignette, background: "radial-gradient(ellipse at center, transparent 25%, rgba(0,0,0,.92) 100%)"}} />
    {grain > 0 ? <svg aria-hidden="true" width="100%" height="100%" viewBox="0 0 1920 1080" preserveAspectRatio="none" style={{position: "absolute", inset: 0, opacity: grain, pointerEvents: "none"}}>
      <filter id="fine-grain"><feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="2" stitchTiles="stitch" /></filter>
      <rect width="100%" height="100%" filter="url(#fine-grain)" opacity=".28" />
    </svg> : null}
    {children}
  </div>
);
