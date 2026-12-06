import React from "react";

export const Wordmark: React.FC<{tagline?: boolean; size?: "large" | "small"; opacity?: number}> = ({tagline = false, size = "large", opacity = 1}) => {
  const small = size === "small";
  return (
    <svg viewBox="0 0 1600 360" width={small ? 1050 : 1420} height={small ? 236 : 320} role="img" aria-label={tagline ? "AURUM NOCTIS — Presence, distilled." : "AURUM NOCTIS"} style={{position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", overflow: "visible", opacity}}>
      <defs><linearGradient id="wordmark-metal" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#b99557"/><stop offset=".48" stopColor="#f2e8d5"/><stop offset="1" stopColor="#b99557"/></linearGradient></defs>
      <text x="800" y={tagline ? 142 : 184} textAnchor="middle" fill="url(#wordmark-metal)" fontFamily="Bodoni 72, Didot, Times New Roman, serif" fontSize={small ? 100 : 112} fontWeight="400" letterSpacing={small ? "17" : "19"}>AURUM NOCTIS</text>
      {tagline ? <text x="800" y="232" textAnchor="middle" fill="#F2E8D5" fontFamily="Bodoni 72, Didot, Times New Roman, serif" fontSize="36" fontWeight="400" letterSpacing="7">Presence, distilled.</text> : null}
      {tagline ? <path d="M565 270 H1035" stroke="#C8A24A" strokeOpacity=".48" strokeWidth="1"/> : null}
    </svg>
  );
};
