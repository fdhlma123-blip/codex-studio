import React from "react";
export const AtmospherePlane: React.FC<{background: string; opacity?: number}> = ({background, opacity = 1}) => (
  <div aria-hidden="true" style={{position: "absolute", inset: 0, pointerEvents: "none", opacity, background}}/>
);
