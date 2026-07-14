'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Line, Stars, Float } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing';
import { useMemo, useRef, useState, useEffect } from 'react';
import * as THREE from 'three';
import { easing } from 'maath';
import { constellations3D } from '../lib/CategoryConstellations3D';

function StarNode({ position, size = 1, delay = 0, color = '#ffffff', isBackground = false }) {
  const meshRef = useRef();
  const twinkleOffset = useMemo(() => Math.random() * 100, []);
  
  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (meshRef.current) {
      if (t < delay && !isBackground) {
        meshRef.current.scale.setScalar(0);
      } else {
        const progress = isBackground ? 1 : Math.min((t - delay) / 1.5, 1.0);
        
        // Twinkle
        const twinkle = (Math.sin(t * 1.2 + twinkleOffset) * 0.3) + 
                        (Math.sin(t * 0.6 + twinkleOffset) * 0.2) + 0.7;
        
        // Appear smoothly from nothingness/dimness
        const fade = isBackground ? 1.0 : Math.pow(progress, 1.5);
        
        // Base size is scaled down a bit since spheres with Bloom appear larger than sprites
        const targetScale = size * twinkle * fade * (isBackground ? 0.015 : 0.035);
        
        easing.damp3(meshRef.current.scale, [targetScale, targetScale, targetScale], 0.2, delta);
      }
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[1, 16, 16]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  );
}

function ConstellationLine({ start, end, delay, duration, dashed = false, color = '#ffffff' }) {
  const lineRef = useRef();
  const length = useMemo(() => new THREE.Vector3(...start).distanceTo(new THREE.Vector3(...end)), [start, end]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (lineRef.current && lineRef.current.material) {
      if (t < delay) {
        lineRef.current.material.opacity = 0;
        lineRef.current.material.dashOffset = length;
      } else {
        const progress = Math.min((t - delay) / duration, 1.0);
        
        // Extremely faint opacity to make stars the focus
        const targetOpacity = dashed ? 0.03 : 0.08; 
        easing.damp(lineRef.current.material, 'opacity', targetOpacity, 0.2, delta);
        
        const easeOut = 1 - Math.pow(1 - progress, 3);
        lineRef.current.material.dashOffset = length * (1 - easeOut);
      }
    }
  });

  return (
    <Line
      ref={lineRef}
      points={[start, end]}
      color={color}
      lineWidth={dashed ? 0.5 : 1.2} 
      transparent
      opacity={0}
      dashed={true}
      dashSize={length}
      gapSize={length}
      toneMapped={false}
    />
  );
}

function ConstellationGroup({ type }) {
  const groupRef = useRef();
  const data = useMemo(() => constellations3D[type] || constellations3D['basic-audiology'], [type]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
       // Continuous cinematic camera sway across the constellation
       const swayX = Math.sin(t * 0.1) * 0.1;
       const swayY = Math.cos(t * 0.12) * 0.1;
       
       easing.damp3(
         groupRef.current.rotation,
         [swayY, t * 0.02 + swayX, Math.sin(t * 0.05) * 0.05],
         0.5,
         delta
       );
    }
  });

  return (
    <group ref={groupRef}>
      {data.nodes.map(node => (
        <StarNode key={node.id} position={node.position} size={node.size} delay={node.delay} color={node.color} />
      ))}
      
      {data.ambient && data.ambient.map((node, i) => (
        <StarNode key={`amb-${i}`} position={node.position} size={node.size} delay={0} color={node.color} isBackground={true} />
      ))}
      
      {data.paths && data.paths.map((path, idx) => {
        const sourceNode = data.nodes.find(n => n.id === path.source);
        const targetNode = data.nodes.find(n => n.id === path.target);
        if (!sourceNode || !targetNode) return null;
        return (
          <ConstellationLine 
            key={idx}
            start={sourceNode.position}
            end={targetNode.position}
            delay={path.delay}
            duration={path.duration}
            dashed={path.dashed}
          />
        );
      })}
    </group>
  );
}

function AnimatedBloom() {
  const bloomRef = useRef();
  
  useFrame((state, delta) => {
    if (bloomRef.current) {
      // Easing bloom intensity from 0 to 2.5 over the first second
      easing.damp(bloomRef.current, 'intensity', 2.5, 0.8, delta);
    }
  });

  return (
    <Bloom 
      ref={bloomRef}
      luminanceThreshold={0.1} 
      luminanceSmoothing={0.9} 
      intensity={0} 
      mipmapBlur 
    />
  );
}

export default function HeroIllustration3D({ type }) {
  const [isReady, setIsReady] = useState(false);

  return (
    <div 
      className={`relative flex items-center justify-center w-full h-full min-h-[400px] pointer-events-none transition-opacity duration-1000 ease-in-out ${isReady ? 'opacity-100' : 'opacity-0'}`}
    >
      <div 
        className="absolute -inset-32 z-0"
        style={{
          WebkitMaskImage: 'radial-gradient(circle closest-side, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 95%)',
          maskImage: 'radial-gradient(circle closest-side, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 95%)'
        }}
      >
        <Canvas 
          dpr={[1, 1.5]}
          performance={{ min: 0.5 }}
          gl={{ alpha: true, antialias: false, toneMapping: THREE.NoToneMapping }} 
          style={{ background: "transparent" }}
          camera={{ position: [0, 0, 10], fov: 45 }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
            // Allow the first frame to render (compiling shaders and uploading textures) invisibly
            // before triggering the smooth CSS fade-in
            setTimeout(() => setIsReady(true), 150);
          }}
        >
          {/* Deep space atmosphere */}
          <Stars radius={100} depth={50} count={3500} factor={3} saturation={0} fade speed={0.5} />
          
          <Float speed={0.5} rotationIntensity={0.2} floatIntensity={0.5}>
            <ConstellationGroup type={type} />
          </Float>

          {/* Post Processing Pipeline for true cinematic bloom and film grain */}
          <EffectComposer disableNormalPass>
            <AnimatedBloom />
            <Noise opacity={0.025} />
            <Vignette eskil={false} offset={0.1} darkness={1.1} />
          </EffectComposer>
        </Canvas>
      </div>
    </div>
  );
}
