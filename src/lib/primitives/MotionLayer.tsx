import React from "react";
export const MotionLayer: React.FC<{children: React.ReactNode; scale?: number; opacity?: number}> = ({children, scale = 1, opacity = 1}) => (
  <div style={{position: "absolute", inset: 0, transform: `scale(${scale})`, opacity, transformOrigin: "center center"}}>{children}</div>
);
