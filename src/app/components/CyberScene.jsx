'use client';

import React, { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber'; // <-- Nambah useThree
import { 
  OrbitControls, 
  PerspectiveCamera, 
  MeshTransmissionMaterial, 
  MeshDistortMaterial, 
  Float, 
  Environment, 
  Trail,      
  Sparkles,   
  Stars,
  CameraShake, 
  Text
} from '@react-three/drei';
import { 
  EffectComposer, 
  Bloom, 
  ChromaticAberration, 
  Noise, 
  Vignette,
  ToneMapping
} from '@react-three/postprocessing';
import * as THREE from 'three';

// --- NEW: COMPONENT MOUSE LIGHT 3D ---
// Ini bikin mouse lu jadi "Senter" di dalem dunia 3D
function MouseLight() {
  const lightRef = useRef();
  const { viewport } = useThree(); // Buat tau ukuran layar 3D

  useFrame(({ mouse }) => {
    // Convert posisi mouse 2D ke koordinat 3D
    const x = (mouse.x * viewport.width) / 2;
    const y = (mouse.y * viewport.height) / 2;
    
    // Pindahin lampu ngikutin mouse
    // z=8 biar lampunya ada di depan objek (di antara kamera dan reaktor)
    lightRef.current.position.set(x, y, 8); 
  });

  return (
    <pointLight 
        ref={lightRef} 
        distance={15} 
        decay={2} 
        intensity={30} // Terang banget biar kelihatan pas kena objek
        color="#ffffff" 
    />
  );
}

// --- 1. EXPLOSIVE SHOCKWAVE ---
function Shockwave() {
  const ref = useRef();
  const [start] = useState(() => Math.random() * 10);
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const cycle = (t + start) % 2.5; 
    const scale = 1 + cycle * 15;
    ref.current.scale.set(scale, scale, scale);
    ref.current.material.opacity = Math.max(0, 1 - cycle / 2);
  });

  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[0.8, 1, 64]} />
      <meshBasicMaterial color="#ffffff" transparent side={THREE.DoubleSide} blending={THREE.AdditiveBlending} />
    </mesh>
  );
}

// --- 2. HYPER GALAXY ---
function GalaxyField() {
  const points = useRef();

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 4000; i++) {
      const t = Math.random() * 100;
      const factor = 20 + Math.random() * 100;
      const speed = 0.01 + Math.random() / 100;
      const x = Math.cos(t) * factor + (Math.random() - 0.5) * 10; 
      const y = (Math.random() - 0.5) * 30; 
      const z = Math.sin(t) * factor + (Math.random() - 0.5) * 10;
      temp.push({ x, y, z });
    }
    return temp;
  }, []);

  useFrame(() => {
    points.current.rotation.y += 0.001; 
    points.current.rotation.z += 0.0005; 
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute 
            attach="attributes-position" 
            count={particles.length} 
            array={new Float32Array(particles.length * 3).map((_, i) => 
                i % 3 === 0 ? particles[Math.floor(i/3)].x : 
                i % 3 === 1 ? particles[Math.floor(i/3)].y : 
                particles[Math.floor(i/3)].z
            )} 
            itemSize={3} 
        />
      </bufferGeometry>
      <pointsMaterial 
        size={0.4} 
        color="#00f3ff" 
        transparent 
        opacity={0.6} 
        sizeAttenuation={true} 
        depthWrite={false} 
        blending={THREE.AdditiveBlending} 
      />
    </points>
  );
}

// --- 3. TECHNO RINGS ---
function RunicRing({ radius, speed, color, thickness = 0.1, reverse = false }) {
    const ref = useRef();
    useFrame((state, delta) => {
        ref.current.rotation.z += delta * speed * (reverse ? -1 : 1);
        ref.current.rotation.x = -Math.PI / 2 + Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    });
    return (
        <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]}>
            <torusGeometry args={[radius, thickness, 16, 100]} />
            <meshStandardMaterial 
              color={color} 
              emissive={color}
              emissiveIntensity={2}
              transparent 
              opacity={0.8} 
              roughness={0}
              metalness={1}
            />
            <group>
                 {Array.from({ length: 6 }).map((_, i) => (
                    <mesh key={i} position={[radius, 0, 0]} rotation={[0, 0, (i / 6) * Math.PI * 2]}>
                        <boxGeometry args={[0.5, 0.5, 2]} />
                        <meshBasicMaterial color="white" wireframe />
                    </mesh>
                 ))}
            </group>
        </mesh>
    )
}

// --- 4. METEOR SYSTEM ---
function SingleMeteor({ radius, speed, incline, offset, color, size }) {
  const ref = useRef();
  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speed + offset;
    ref.current.position.x = Math.sin(t) * radius;
    ref.current.position.z = Math.cos(t) * radius;
    ref.current.position.y = Math.sin(t * incline) * (radius * 0.3) + Math.cos(t * 0.5);
    ref.current.rotation.x += 0.1;
    ref.current.rotation.y += 0.1;
  });
  return (
    <group ref={ref}>
        <Trail width={size * 3} length={8} color={new THREE.Color(color).multiplyScalar(20)} attenuation={(t) => t * t}>
            <mesh>
                <octahedronGeometry args={[size, 0]} /> 
                <meshBasicMaterial color={color} toneMapped={false} />
            </mesh>
        </Trail>
    </group>
  );
}

// --- 5. THE OP REACTOR ---
function ReactorCore() {
  const outerRef = useRef();
  const innerRef = useRef();
  const distortRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    outerRef.current.rotation.y = t * 0.5;
    outerRef.current.rotation.x = Math.sin(t * 0.2) * 0.2;
    innerRef.current.rotation.z = -t * 0.8;
    innerRef.current.rotation.y = Math.cos(t * 0.5) * 0.5;
    const scale = 1 + Math.sin(t * 4) * 0.05;
    distortRef.current.scale.set(scale, scale, scale);
  });

  return (
    <group>
      <Float speed={5} rotationIntensity={0.2} floatIntensity={0.2}>
        <group ref={outerRef}>
             <mesh>
                <torusGeometry args={[4.5, 0.1, 16, 100]} />
                <meshStandardMaterial color="black" metalness={1} roughness={0} />
             </mesh>
             <mesh rotation={[Math.PI/2, 0, 0]}>
                <torusGeometry args={[5, 0.05, 16, 100]} />
                <meshBasicMaterial color="#00f3ff" toneMapped={false} />
             </mesh>
        </group>

        <group ref={innerRef}>
            <mesh>
                <torusGeometry args={[3.5, 0.2, 4, 100]} /> 
                <meshStandardMaterial color="#333" metalness={1} roughness={0.2} emissive="#bd00ff" emissiveIntensity={0.5} />
            </mesh>
        </group>

        <mesh>
          <icosahedronGeometry args={[2.5, 4]} />
          <MeshTransmissionMaterial 
            backside samples={16} resolution={512} transmission={0.95} roughness={0.0} thickness={3.0} ior={1.2} chromaticAberration={1} anisotropy={20} distortion={0.5} color="#ffffff"
          />
        </mesh>
        
        <mesh ref={distortRef} scale={[1.8, 1.8, 1.8]}>
            <sphereGeometry args={[1, 64, 64]} />
            <MeshDistortMaterial 
                color="#00f3ff" envMapIntensity={1} clearcoat={1} clearcoatRoughness={0} metalness={0.1} distort={0.6} speed={3} toneMapped={false}
            />
        </mesh>
        
        <mesh scale={[0.5, 0.5, 0.5]}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshBasicMaterial color="white" toneMapped={false} />
        </mesh>
      </Float>
      <Shockwave />
      <group rotation={[Math.PI/4,0,0]}><Shockwave /></group>
    </group>
  );
}

export default function CyberScene() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#000' }}>
      <Canvas dpr={[1, 2]} gl={{ antialias: false, toneMapping: THREE.ReinhardToneMapping, toneMappingExposure: 1.5 }}>
        <PerspectiveCamera makeDefault position={[0, 2, 16]} fov={55} />
        <color attach="background" args={['#000000']} />
        
        <fog attach="fog" args={['#000000', 10, 60]} /> 
        <Environment preset="city" />

        {/* --- INI YANG GW TAMBAHIN: MOUSE LIGHT --- */}
        <MouseLight /> 
        {/* ----------------------------------------- */}

        <group>
            <ReactorCore />
            <group>
                <SingleMeteor radius={8} speed={1.5} incline={0.5} offset={0} color="#ff0055" size={0.2} />
                <SingleMeteor radius={11} speed={-1} incline={-0.2} offset={2} color="#00f3ff" size={0.3} /> 
                <SingleMeteor radius={14} speed={0.8} incline={0.8} offset={4} color="#bd00ff" size={0.2} />
                <SingleMeteor radius={18} speed={-0.5} incline={-0.5} offset={1} color="#ffe600" size={0.2} />
            </group>
            <GalaxyField /> 
            <RunicRing radius={12} speed={0.2} color="#00f3ff" thickness={0.05} />
            <RunicRing radius={16} speed={0.1} color="#ff0055" thickness={0.08} reverse />
        </group>

        <ambientLight intensity={0.5} />
        <pointLight position={[0, 0, 0]} intensity={20} color="#00f3ff" distance={10} />
        <spotLight position={[-20, 10, 10]} intensity={10} color="#ff0055" angle={0.5} penumbra={1} />
        <spotLight position={[20, -10, 10]} intensity={10} color="#00f3ff" angle={0.5} penumbra={1} />
    
        <OrbitControls 
          enablePan={false} 
          autoRotate 
          autoRotateSpeed={0.8}
          minDistance={8}
          maxDistance={35}
        />

        <Stars radius={200} depth={100} count={7000} factor={6} saturation={1} fade speed={2} />

        <EffectComposer disableNormalPass>
            <Bloom luminanceThreshold={1} mipmapBlur intensity={2.5} radius={0.6} levels={8} />
            <ChromaticAberration offset={[0.004, 0.004]} radialModulation={false} modulationOffset={0} />
            <Noise opacity={0.08} />
            <Vignette eskil={false} offset={0.1} darkness={1.1} />
        </EffectComposer>
        
        <CameraShake maxYaw={0.05} maxPitch={0.05} maxRoll={0.05} yawFrequency={0.5} pitchFrequency={0.5} rollFrequency={0.5} intensity={1} />
      </Canvas>
    </div>
  );
}