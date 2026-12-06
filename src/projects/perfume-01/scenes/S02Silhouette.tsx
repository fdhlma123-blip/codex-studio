import React from "react";
import {interpolate, Easing, useCurrentFrame} from "remotion";
import {SceneSurface, LightingRig, FigureSilhouette, DepthPlane, AtmospherePlane} from "../../../lib/primitives";
import style from "../style.json";

export const S02Silhouette: React.FC = () => {
  const frame = useCurrentFrame();
  const cameraZ = interpolate(frame, [0, 149], [8.4, 6.9], {easing: Easing.bezier(.22, .72, .22, 1)});
  return (
    <SceneSurface background="#11100F" vignette={.9} grain={.06}>
      <AtmospherePlane background="radial-gradient(ellipse at 50% 48%, #40362b 0%, #1a1714 32%, #08080a 78%)"/>
      <AtmospherePlane background="linear-gradient(90deg, rgba(0,0,0,.42), transparent 34%, transparent 66%, rgba(0,0,0,.6))"/>
      <FigureSilhouette cameraZ={cameraZ} frame={frame}/>
      <LightingRig lighting={style.lighting.s02_silhouette}/>
      <DepthPlane kind="foreground" opacity={.8}/>
    </SceneSurface>
  );
};
