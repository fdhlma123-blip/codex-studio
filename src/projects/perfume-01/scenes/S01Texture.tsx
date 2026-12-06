import React from "react";
import {interpolate, Easing, useCurrentFrame} from "remotion";
import {SceneSurface, LightingRig, SkinTexture, FabricFold, DepthPlane, TransformLayer, AtmospherePlane} from "../../../lib/primitives";
import style from "../style.json";

export const S01Texture: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 179], [0, -18], {easing: Easing.bezier(.22, .7, .24, 1)});
  return (
    <SceneSurface background="#0B0B0F" vignette={.88} grain={.07}>
      <TransformLayer transform={`translate3d(${drift}px,0,0) scale(1.025)`}>
        <SkinTexture/>
        <FabricFold/>
      </TransformLayer>
      <AtmospherePlane background="linear-gradient(#050507, transparent)" opacity={.62}/>
      <LightingRig lighting={style.lighting.s01_texture}/>
      <DepthPlane kind="foreground" opacity={.64}/>
    </SceneSurface>
  );
};
