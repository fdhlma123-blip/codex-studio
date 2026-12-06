import React from "react";
import {useCurrentFrame} from "remotion";
import {SceneSurface, LightingRig, PerfumeBottle, DepthPlane, AtmospherePlane} from "../../../lib/primitives";
import style from "../style.json";

export const S04Detail: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <SceneSurface background="#070708" vignette={.92} grain={.045}>
      <AtmospherePlane background="radial-gradient(ellipse at 48% 48%, #302017 0%, #0b0908 48%, #030304 100%)"/>
      <PerfumeBottle frame={frame} duration={120} detail/>
      <LightingRig lighting={style.lighting.s04_detail}/>
      <DepthPlane kind="foreground" opacity={.54}/>
    </SceneSurface>
  );
};
