import React from "react";
import {interpolate, Easing, useCurrentFrame} from "remotion";
import {SceneSurface, LightingRig, PerfumeBottle, DepthPlane, AtmospherePlane, SpecularSweep} from "../../../lib/primitives";
import style from "../style.json";

export const S03BottleReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const sweep = interpolate(frame, [18, 132], [-48, 48], {easing: Easing.bezier(.3, .05, .2, 1)});
  return (
    <SceneSurface background="#09090B" vignette={.72} grain={.055}>
      <AtmospherePlane background="radial-gradient(ellipse at 50% 54%, #33271e 0%, #12100e 35%, #070709 75%)"/>
      <PerfumeBottle frame={frame} duration={180}/>
      <SpecularSweep position={sweep}/>
      <LightingRig lighting={style.lighting.s03_bottle_reveal}/>
      <DepthPlane kind="foreground" opacity={.38}/>
    </SceneSurface>
  );
};
