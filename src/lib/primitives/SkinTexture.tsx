import React from "react";
export const SkinTexture: React.FC<{style?: React.CSSProperties}> = ({style}) => (
  <svg viewBox="0 0 820 520" style={{position: "absolute", width: 920, height: 585, left: 120, top: 170, ...style}} aria-hidden="true">
    <defs>
      <linearGradient id="skin-grad" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#9B745A"/><stop offset=".42" stopColor="#4B3429"/><stop offset="1" stopColor="#171311"/></linearGradient>
      <filter id="skin-soft"><feGaussianBlur stdDeviation="1.4"/></filter>
    </defs>
    <path d="M12 360 C90 230 180 100 330 82 C460 62 570 140 812 4 L820 520 L0 520Z" fill="url(#skin-grad)" opacity=".72"/>
    <g fill="none" stroke="#C59A78" strokeOpacity=".22" strokeWidth="2" filter="url(#skin-soft)">
      <path d="M35 400 C190 280 250 235 405 210 S650 145 795 72"/><path d="M40 438 C190 320 270 280 420 255 S655 200 820 112"/>
      <path d="M65 475 C220 365 300 335 460 300 S680 245 820 180"/><path d="M130 505 C260 410 350 385 500 350 S700 300 820 240"/>
    </g>
    <g fill="none" stroke="#E5C2A0" strokeOpacity=".16" strokeWidth="1">
      {Array.from({length: 16}, (_, i) => <path key={i} d={`M${40+i*42} 480 Q${120+i*38} ${300-i*5} ${170+i*39} ${150+i*9}`} />)}
    </g>
  </svg>
);
