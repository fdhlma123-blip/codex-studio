import React from "react";
import {AbsoluteFill, Sequence} from "remotion";
import {AudioTracks} from "../../lib/primitives";
import {S01Texture} from "./scenes/S01Texture";
import {S02Silhouette} from "./scenes/S02Silhouette";
import {S03BottleReveal} from "./scenes/S03BottleReveal";
import {S04Detail} from "./scenes/S04Detail";
import {S05Tagline} from "./scenes/S05Tagline";
import {S06LogoHold} from "./scenes/S06LogoHold";

export const PerfumeOne: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: "#050506"}}>
    <Sequence from={0} durationInFrames={180}><S01Texture/></Sequence>
    <Sequence from={180} durationInFrames={150}><S02Silhouette/></Sequence>
    <Sequence from={330} durationInFrames={180}><S03BottleReveal/></Sequence>
    <Sequence from={510} durationInFrames={120}><S04Detail/></Sequence>
    <Sequence from={630} durationInFrames={150}><S05Tagline/></Sequence>
    <Sequence from={780} durationInFrames={120}><S06LogoHold/></Sequence>
    <AudioTracks/>
  </AbsoluteFill>
);
