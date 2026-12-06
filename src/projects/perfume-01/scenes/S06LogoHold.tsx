import React from "react";
import {SceneSurface, Wordmark} from "../../../lib/primitives";

export const S06LogoHold: React.FC = () => (
  <SceneSurface background="#050506" vignette={.12} grain={0} atmosphere={false}>
    <Wordmark size="small"/>
  </SceneSurface>
);
