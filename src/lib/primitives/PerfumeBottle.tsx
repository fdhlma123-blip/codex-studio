import React, {useMemo} from "react";
import {ThreeCanvas} from "@remotion/three";
import {Shape, ExtrudeGeometry} from "three";

const BottleMeshes: React.FC<{detail: boolean}> = ({detail}) => {
  const body = useMemo(() => {
    const s = new Shape();
    s.moveTo(-0.82, -1.12); s.lineTo(-0.9, -0.72); s.quadraticCurveTo(-0.96, -0.58, -0.84, -0.45);
    s.lineTo(-0.72, 0.78); s.quadraticCurveTo(-0.68, 1.02, -0.42, 1.08);
    s.lineTo(0.42, 1.08); s.quadraticCurveTo(0.68, 1.02, 0.72, 0.78);
    s.lineTo(0.84, -0.45); s.quadraticCurveTo(0.96, -0.58, 0.9, -0.72);
    s.lineTo(0.82, -1.12); s.quadraticCurveTo(0, -1.28, -0.82, -1.12);
    return new ExtrudeGeometry(s, {depth: 0.48, bevelEnabled: true, bevelSegments: 5, steps: 1, bevelSize: 0.07, bevelThickness: 0.07, curveSegments: 24});
  }, []);
  const liquid = useMemo(() => {
    const s = new Shape();
    s.moveTo(-0.72, -1.0); s.lineTo(-0.78, -0.54); s.lineTo(-0.65, -0.32); s.lineTo(0.65, -0.32); s.lineTo(0.78, -0.54); s.lineTo(0.72, -1.0); s.quadraticCurveTo(0, -1.14, -0.72, -1.0);
    return new ExtrudeGeometry(s, {depth: 0.28, bevelEnabled: false, curveSegments: 16});
  }, []);
  return (
    <group scale={detail ? 1.42 : 1} position={[0, detail ? -0.1 : -0.08, 0]}>
      <mesh geometry={body} position={[0, 0, -0.24]} castShadow>
        <meshPhysicalMaterial color="#d8c9ae" transmission={1} ior={1.5} roughness={0.08} thickness={0.5} metalness={0.02} clearcoat={1} clearcoatRoughness={0.05}/>
      </mesh>
      <mesh geometry={liquid} position={[0, 0, -0.1]}>
        <meshPhysicalMaterial color="#25120d" emissive="#4b1f12" emissiveIntensity={0.22} roughness={0.19} metalness={0.08} clearcoat={0.8}/>
      </mesh>
      <mesh position={[0, 1.25, 0]}><cylinderGeometry args={[0.31, 0.31, 0.36, 48]}/><meshStandardMaterial color="#171310" metalness={0.68} roughness={0.28}/></mesh>
      <mesh position={[0, 1.46, 0]}><cylinderGeometry args={[0.34, 0.31, 0.08, 48]}/><meshStandardMaterial color="#b38a42" metalness={1} roughness={0.22}/></mesh>
      <mesh position={[0, 0.22, 0.29]}><torusGeometry args={[0.22, 0.025, 12, 48]}/><meshStandardMaterial color="#c8a24a" metalness={1} roughness={0.22}/></mesh>
      <mesh position={[0, 0.22, 0.31]} rotation={[0, 0, Math.PI / 4]}><boxGeometry args={[0.22, 0.22, 0.035]}/><meshStandardMaterial color="#c8a24a" metalness={1} roughness={0.22}/></mesh>
      <mesh position={[0, 0.22, 0.34]}><sphereGeometry args={[0.045, 16, 16]}/><meshStandardMaterial color="#f2e8d5" metalness={0.8} roughness={0.16}/></mesh>
      <mesh position={[0.78, -0.2, 0.32]} rotation={[0, 0, -0.12]}><planeGeometry args={[0.018, 1.2]}/><meshBasicMaterial color="#f2dfbd" transparent opacity={0.65}/></mesh>
    </group>
  );
};

export const PerfumeBottle: React.FC<{frame: number; duration: number; detail?: boolean}> = ({frame, duration, detail = false}) => {
  const p = Math.min(1, Math.max(0, frame / Math.max(1, duration - 1)));
  const eased = p * p * (3 - 2 * p);
  const orbitAngle = detail ? 0 : (p - 0.5) * Math.PI / 12;
  const cameraDistance = detail ? 5.1 : 6.6;
  const cameraX = Math.sin(orbitAngle) * cameraDistance;
  const cameraZ = Math.cos(orbitAngle) * cameraDistance;
  const cameraY = detail ? -0.12 + eased * 0.24 : 0;
  return (
    <div style={{position: "absolute", inset: 0}}>
      <ThreeCanvas width={1920} height={1080} camera={{position: [cameraX, cameraY, cameraZ], fov: detail ? 31 : 36}}>
        <ambientLight intensity={0.32}/>
        <spotLight position={[-3.8, 4.2, 4.2]} angle={0.52} penumbra={0.85} intensity={5.2} color="#f0d8b0"/>
        <spotLight position={[3.5, 1.8, -2.5]} angle={0.55} penumbra={0.7} intensity={4.2} color="#c18b4c"/>
        <pointLight position={[0, -1.7, 2.8]} intensity={1.2} color="#6b321b"/>
        <BottleMeshes detail={detail}/>
      </ThreeCanvas>
    </div>
  );
};
