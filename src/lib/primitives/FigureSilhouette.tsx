import React from "react";
import {ThreeCanvas} from "@remotion/three";

const Figure: React.FC = () => (
  <group position={[0, -0.15, 0]}>
    <mesh position={[0, 1.18, 0]} castShadow><sphereGeometry args={[0.38, 32, 32]}/><meshStandardMaterial color="#08090c" roughness={1}/></mesh>
    <mesh position={[0, 0.05, 0]} castShadow><capsuleGeometry args={[0.58, 1.45, 8, 18]}/><meshStandardMaterial color="#08090c" roughness={1}/></mesh>
    <mesh position={[-0.72, -0.05, 0]} rotation={[0, 0, -0.18]}><capsuleGeometry args={[0.17, 1.25, 6, 12]}/><meshStandardMaterial color="#09090b"/></mesh>
    <mesh position={[0.72, -0.05, 0]} rotation={[0, 0, 0.18]}><capsuleGeometry args={[0.17, 1.25, 6, 12]}/><meshStandardMaterial color="#09090b"/></mesh>
  </group>
);

export const FigureSilhouette: React.FC<{cameraZ: number; frame: number}> = ({cameraZ}) => (
  <div style={{position: "absolute", inset: 0}}>
    <ThreeCanvas width={1920} height={1080} camera={{position: [0, 0, cameraZ], fov: 34}}>
      <ambientLight intensity={0.08}/>
      <spotLight position={[2.5, 3.2, -2.4]} angle={0.62} penumbra={0.9} intensity={3.4} color="#d9a66c"/>
      <pointLight position={[-2.4, 1.4, -1.8]} intensity={1.6} color="#b57d45"/>
      <Figure/>
    </ThreeCanvas>
  </div>
);
