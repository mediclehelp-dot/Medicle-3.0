'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Line, Stars, Float, PerformanceMonitor } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { useMemo, useRef, useState, useEffect } from 'react';
import * as THREE from 'three';
import { easing } from 'maath';

function AdaptiveCamera() {
  const { camera, size } = useThree();
  
  useEffect(() => {
    const aspect = size.width / size.height;
    const defaultZ = 10;
    const targetZ = aspect < 1 ? defaultZ / aspect : defaultZ;
    camera.position.z = targetZ;
    camera.updateProjectionMatrix();
  }, [size.width, size.height, camera]);

  return null;
}

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const listener = (event) => setPrefersReducedMotion(event.matches);
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  return prefersReducedMotion;
}

// --- MATH UTILS ---
function randomGaussian() {
  let u = 0, v = 0;
  while(u === 0) u = Math.random();
  while(v === 0) v = Math.random();
  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

// --- GENERATORS ---
function generateBirdBody(count) {
  const nodes = [];
  for (let i = 0; i < count; i++) {
    const r = Math.abs(randomGaussian()) * 0.8;
    const u = Math.random();
    const v = Math.random();
    const theta = 2 * Math.PI * u;
    const phi = Math.acos(2 * v - 1);
    
    // Body is an elongated ellipsoid
    const x = r * Math.sin(phi) * Math.cos(theta) * 0.8;
    const y = r * Math.sin(phi) * Math.sin(theta) * 1.5;
    const z = r * Math.cos(phi) * 1.0;
    
    // Tilt the body upwards
    const tilt = 0.4; // radians
    const rotY = y * Math.cos(tilt) - z * Math.sin(tilt);
    const rotZ = y * Math.sin(tilt) + z * Math.cos(tilt);

    nodes.push({
      id: `body-${i}`,
      pos: [x, rotY, rotZ],
      delay: 2.0 + (Math.random() * 2.0),
      size: Math.random() * 0.8 + 0.3,
      type: 'brain' // uses white color
    });
  }
  return nodes;
}

// --- WINGS WIDE LAYOUT ---
function generateBirdWings(count) {
  const nodes = [];
  for (let i = 0; i < count; i++) {
    const isLeft = i % 2 === 0;
    const progress = Math.random(); // Distance along the wing (0 to 1)
    const chord = randomGaussian() * 0.4; // Width of the wing at this point
    
    // Shape the wing
    const span = 4.5;
    const x = (progress * span + 0.4) * (isLeft ? -1 : 1);
    
    // Wings arch upwards then dip
    const y = Math.sin(progress * Math.PI) * 1.4 + (chord * 0.5);
    
    // Wings sweep backwards
    const z = -progress * 2.0 + chord;
    
    nodes.push({
      id: `wing-${i}`,
      pos: [x, y + 0.5, z], // slightly elevated from center
      delay: 3.0 + (progress * 2.0), // Fades in moving outward
      size: Math.random() * 0.7 + 0.2,
      type: 'pathway' // icy blue
    });
  }
  return nodes;
}

function generateBirdTail(count) {
  const nodes = [];
  for (let i = 0; i < count; i++) {
    const progress = Math.random(); // Length along tail (0 to 1)
    const spread = randomGaussian() * 0.6 * progress; // Spreads out further back
    
    const x = spread;
    const y = -progress * 1.0 + (randomGaussian() * 0.1) - 1.0;
    const z = -progress * 3.0 - 1.0;
    
    nodes.push({
      id: `tail-${i}`,
      pos: [x, y, z],
      delay: 4.0 + (progress * 1.5),
      size: Math.random() * 0.6 + 0.3,
      type: 'cochlea' // vibrant cyan
    });
  }
  return nodes;
}

function generateBirdHead(count) {
  const nodes = [];
  for (let i = 0; i < count; i++) {
    const r = Math.abs(randomGaussian()) * 0.4;
    const u = Math.random();
    const v = Math.random();
    const theta = 2 * Math.PI * u;
    const phi = Math.acos(2 * v - 1);
    
    const x = r * Math.sin(phi) * Math.cos(theta);
    const y = r * Math.sin(phi) * Math.sin(theta) + 1.8; // Positioned up and forward
    const z = r * Math.cos(phi) + 1.4;
    
    nodes.push({
      id: `head-${i}`,
      pos: [x, y, z],
      delay: 1.5 + (Math.random() * 1.0),
      size: Math.random() * 0.9 + 0.4,
      type: 'brain' // white
    });
  }
  
  // Add a few nodes for the beak
  for(let i = 0; i < 25; i++) {
     const p = Math.random();
     const x = randomGaussian() * 0.05 * (1-p);
     const y = 1.8 + p * 0.6 + randomGaussian()*0.05;
     const z = 1.8 + p * 1.2 + randomGaussian()*0.05;
     
     nodes.push({
       id: `beak-${i}`,
       pos: [x,y,z],
       delay: 1.0 + (p * 0.5),
       size: Math.random() * 0.5 + 0.2,
       type: 'cochlea' // Cyan beak tip!
     });
  }
  
  return nodes;
}

function generateConnections(nodes) {
  const lines = [];
  
  // Connect dense nodes (body/head)
  const denseNodes = nodes.filter(n => n.type === 'brain');
  for (let i = 0; i < denseNodes.length; i++) {
    let connectionsCount = 0;
    for (let j = i + 1; j < denseNodes.length; j++) {
      if (connectionsCount >= 2) break;
      const n1 = denseNodes[i];
      const n2 = denseNodes[j];
      const dist = new THREE.Vector3(...n1.pos).distanceTo(new THREE.Vector3(...n2.pos));
      if (dist < 0.6) {
        lines.push({ source: n1.pos, target: n2.pos, delay: Math.max(n1.delay, n2.delay) + 0.5, type: 'web' });
        connectionsCount++;
      }
    }
  }

  // Connect wing/tail nodes to create feathery lines
  const featherNodes = nodes.filter(n => n.type !== 'brain');
  for(let i = 0; i < featherNodes.length; i++) {
    let connectionsCount = 0;
    for(let j = i + 1; j < featherNodes.length; j++) {
      if(connectionsCount >= 1) break; // extremely sparse connections for feathers
      const n1 = featherNodes[i];
      const n2 = featherNodes[j];
      const dist = new THREE.Vector3(...n1.pos).distanceTo(new THREE.Vector3(...n2.pos));
      if(dist < 0.8 && dist > 0.2 && Math.random() > 0.5) {
        lines.push({ source: n1.pos, target: n2.pos, delay: Math.max(n1.delay, n2.delay) + 0.5, type: 'path' });
        connectionsCount++;
      }
    }
  }

  return lines;
}

// --- COMPONENTS ---

function StarNode({ nodeData, prefersReducedMotion = false }) {
  const meshRef = useRef();
  const twinkleOffset = useMemo(() => Math.random() * 100, []);
  
  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (meshRef.current) {
      if (t < nodeData.delay) {
        meshRef.current.scale.setScalar(0);
      } else {
        const progress = Math.min((t - nodeData.delay) / 2.0, 1.0);
        
        // Twinkle (calmer, elegant - skip if prefers reduced motion)
        const twinkle = prefersReducedMotion ? 1.0 : (Math.sin(t * 0.8 + twinkleOffset) * 0.2) + 
                        (Math.sin(t * 0.4 + twinkleOffset) * 0.1) + 0.8;
        
        // Appear smoothly
        const fade = Math.pow(progress, 2.0);
        
        // Breathing animation logic based on node type
        let pulseGlow = 1;
        
        if (!prefersReducedMotion) {
          if (nodeData.type === 'cochlea') {
            pulseGlow = 1 + Math.max(0, Math.sin(t * 1.5) * 0.3);
          }

          if (nodeData.type === 'brain' && t > 10) {
            pulseGlow = 1 + (Math.sin(t * 0.5 + twinkleOffset * 0.05) * 0.15);
          }
        }
        
        const baseSize = 0.025; 
        let targetScale = nodeData.size * twinkle * fade * pulseGlow * baseSize;
        
        easing.damp3(meshRef.current.scale, [targetScale, targetScale, targetScale], 0.2, delta);
      }
    }
  });

  // Assign distinct colors. Brain = pure white, Pathway = icy blue, Cochlea = vibrant cyan/blue
  let color = '#ffffff';
  if (nodeData.type === 'pathway') color = '#b0e2ff';
  if (nodeData.type === 'cochlea') color = '#00d2ff';

  return (
    <mesh ref={meshRef} position={nodeData.pos}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  );
}

function ConstellationLine({ data, prefersReducedMotion = false }) {
  const lineRef = useRef();
  const length = useMemo(() => new THREE.Vector3(...data.source).distanceTo(new THREE.Vector3(...data.target)), [data]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (lineRef.current && lineRef.current.material) {
      if (t < data.delay) {
        lineRef.current.material.opacity = 0;
        lineRef.current.material.dashOffset = length;
      } else {
        const progress = prefersReducedMotion ? 1.0 : Math.min((t - data.delay) / 1.5, 1.0);
        // Extremely faint connections. The stars define the shape.
        const targetOpacity = data.type === 'path' ? 0.05 : 0.02; 
        easing.damp(lineRef.current.material, 'opacity', targetOpacity, 0.2, delta);
        
        const easeOut = 1 - Math.pow(1 - progress, 3);
        lineRef.current.material.dashOffset = length * (1 - easeOut);
      }
    }
  });

  return (
    <Line
      ref={lineRef}
      points={[data.source, data.target]}
      color={data.type === 'path' ? '#00d2ff' : '#ffffff'}
      lineWidth={data.type === 'path' ? 0.8 : 0.4} 
      transparent
      opacity={0}
      dashed={true}
      dashSize={length}
      gapSize={length}
      toneMapped={false}
    />
  );
}

function BirdInstallation({ prefersReducedMotion = false, lowPower = false }) {
  const groupRef = useRef();

  // Procedurally generate the constellation exactly once
  const { nodes, lines } = useMemo(() => {
    // Generate fewer particles on mobile/low-power viewports
    const isMobileDevice = typeof window !== 'undefined' && window.innerWidth < 768;
    const densityFactor = lowPower ? 0.25 : (isMobileDevice ? 0.4 : 1.0);

    const head = generateBirdHead(Math.round(60 * densityFactor));
    const body = generateBirdBody(Math.round(250 * densityFactor));
    const wings = generateBirdWings(Math.round(300 * densityFactor));
    const tail = generateBirdTail(Math.round(100 * densityFactor));
    
    const allNodes = [...head, ...body, ...wings, ...tail];
    const allLines = generateConnections(allNodes);

    return { nodes: allNodes, lines: allLines };
  }, [lowPower]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
       if (prefersReducedMotion) {
         groupRef.current.rotation.set(0, 0, 0);
         groupRef.current.position.set(0, -0.5, 0);
       } else {
         // Calm, subtle cinematic sway (bird flying)
         const swayY = Math.sin(t * 0.5) * 0.1;
         const swayX = Math.cos(t * 0.3) * 0.05;
         easing.damp3(
           groupRef.current.rotation,
           [swayX, t * 0.05, swayY], // Rotates slowly on Y axis
           0.5,
           delta
         );
         
         // Simulate gentle flying bob
         easing.damp3(
           groupRef.current.position,
           [0, -0.5 + Math.sin(t * 1.5) * 0.2, 0],
           0.5,
           delta
         );
       }
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.5, 0]}>
      {nodes.map(node => (
        <StarNode key={node.id} nodeData={node} prefersReducedMotion={prefersReducedMotion} />
      ))}
      
      {lines.map((line, idx) => (
        <ConstellationLine key={`line-${idx}`} data={line} prefersReducedMotion={prefersReducedMotion} />
      ))}
    </group>
  );
}

function AnimatedBloom() {
  const bloomRef = useRef();
  useFrame((state, delta) => {
    if (bloomRef.current) {
      easing.damp(bloomRef.current, 'intensity', 3.0, 0.8, delta);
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

export default function BirdHero3D() {
  const [isReady, setIsReady] = useState(false);
  const [lowPower, setLowPower] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  const isMobileDevice = typeof window !== 'undefined' && window.innerWidth < 768;
  const starsCount = lowPower ? 200 : (isMobileDevice ? 800 : 2000);

  return (
    <div 
      className={`relative flex items-center justify-center w-full h-full min-h-[600px] pointer-events-none transition-opacity duration-1000 ease-in-out ${isReady ? 'opacity-100' : 'opacity-0'}`}
    >
      <div 
        className="absolute -inset-32 z-0"
        style={{
          WebkitMaskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 70%)',
          maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 70%)'
        }}
      >
        <Canvas 
          dpr={lowPower ? 1 : (isMobileDevice ? [1, 1.25] : [1, 1.5])}
          performance={{ min: 0.5 }}
          gl={{ alpha: true, antialias: false, toneMapping: THREE.NoToneMapping }} 
          style={{ background: "transparent" }}
          camera={{ position: [0, 0, 10], fov: 45 }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
            setTimeout(() => setIsReady(true), 150);
          }}
        >
          <PerformanceMonitor onDecline={() => setLowPower(true)} />
          <AdaptiveCamera />
          {/* Ambient space remains but pushed further back */}
          <Stars radius={100} depth={50} count={starsCount} factor={2} saturation={0} fade speed={prefersReducedMotion ? 0 : 0.2} />
          
          <Float speed={prefersReducedMotion ? 0 : 0.2} rotationIntensity={prefersReducedMotion ? 0 : 0.05} floatIntensity={prefersReducedMotion ? 0 : 0.1}>
            <BirdInstallation prefersReducedMotion={prefersReducedMotion} lowPower={lowPower} />
          </Float>

          {/* Conditional post-processing: disabled on low-power systems */}
          {!lowPower && (
            <EffectComposer disableNormalPass alpha={true}>
              <AnimatedBloom />
            </EffectComposer>
          )}
        </Canvas>
      </div>
    </div>
  );
}
