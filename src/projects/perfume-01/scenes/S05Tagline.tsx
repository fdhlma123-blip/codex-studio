import React from "react";
import {interpolate, Easing, useCurrentFrame} from "remotion";
import {SceneSurface, LightingRig, Wordmark, MotionLayer} from "../../../lib/primitives";
import style from "../style.json";

export const S05Tagline: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 24, 149], [0, 1, 1], {easing: Easing.bezier(.22, .72, .22, 1)});
  const scale = interpolate(frame, [0, 28, 149], [.975, 1, 1], {easing: Easing.bezier(.22, .72, .22, 1)});
  return (
    <SceneSurface background="#050506" vignette={.18} grain={.025} atmosphere={false}>
      <LightingRig lighting={style.lighting.s05_tagline}/>
      <MotionLayer scale={scale} opacity={opacity}>
        <Wordmark tagline/>
      </MotionLayer>
    </SceneSurface>
  );
};
