import React from "react";
export const TransformLayer: React.FC<{children: React.ReactNode; transform: string; opacity?: number}> = ({children, transform, opacity = 1}) => (
  <div style={{position: "absolute", inset: 0, transform, opacity, transformOrigin: "center center"}}>{children}</div>
);
