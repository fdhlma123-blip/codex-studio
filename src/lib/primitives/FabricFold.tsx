import React from "react";
export const FabricFold: React.FC<{style?: React.CSSProperties}> = ({style}) => (
  <svg viewBox="0 0 1200 620" style={{position: "absolute", width: 1250, height: 650, right: -80, bottom: -110, ...style}} aria-hidden="true">
    <defs><linearGradient id="fabric-fill" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#3A332B"/><stop offset=".5" stopColor="#100F10"/><stop offset="1" stopColor="#050507"/></linearGradient></defs>
    <path d="M0 390 C180 260 290 220 420 250 C570 285 650 470 820 405 C970 350 1040 170 1200 100 L1200 620 L0 620Z" fill="url(#fabric-fill)"/>
    <g fill="none" stroke="#B39A76" strokeOpacity=".2" strokeWidth="4">
      <path d="M0 392 C190 255 300 220 430 252 S650 472 820 405 S1050 160 1200 100"/>
      <path d="M0 430 C190 315 310 285 440 315 S660 510 830 448 S1060 220 1200 160" strokeOpacity=".1"/>
      <path d="M120 620 C280 440 390 405 540 430 S740 580 910 500" strokeOpacity=".13"/>
    </g>
  </svg>
);
