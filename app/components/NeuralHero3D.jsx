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

/* ─── Math utilities ─── */
function randomGaussian() {
  let u = 0, v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

/* ─── Generators ─── */

// Human silhouette outline from head to torso (star distribution)
function generateSilhouette(count) {
  const nodes = [];
  for (let i = 0; i < count; i++) {
    const r = Math.abs(randomGaussian()) * 0.9;
    const u = Math.random();
    const v = Math.random();
    const theta = 2 * Math.PI * u;
    const phi = Math.acos(2 * v - 1);

    // Head region (upper)
    if (i < count * 0.15) {
      const x = r * Math.sin(phi) * Math.cos(theta) * 1.1;
      const y = r * Math.sin(phi) * Math.sin(theta) * 1.3 + 5.8;
      const z = r * Math.cos(phi) * 0.7;
      nodes.push({ pos: [x, y, z], delay: 1.0 + Math.random() * 2, size: 0.6 + Math.random() * 0.4, type: 'silhouette' });
    }
    // Neck
    else if (i < count * 0.18) {
      const x = randomGaussian() * 0.25;
      const y = 4.2 + Math.random() * 0.8;
      const z = randomGaussian() * 0.2;
      nodes.push({ pos: [x, y, z], delay: 1.5 + Math.random() * 2, size: 0.5 + Math.random() * 0.3, type: 'silhouette' });
    }
    // Torso
    else if (i < count * 0.55) {
      const spread = 1.2 + (5.8 - (4.2 - (i / count) * 4)) * 0.08;
      const x = randomGaussian() * 1.3;
      const y = 1.5 + Math.random() * 2.7;
      const z = randomGaussian() * 0.4;
      nodes.push({ pos: [x, y, z], delay: 2.0 + Math.random() * 2.5, size: 0.5 + Math.random() * 0.4, type: 'silhouette' });
    }
    // Shoulders & arms (faint)
    else if (i < count * 0.75) {
      const side = Math.random() > 0.5 ? 1 : -1;
      const armProgress = Math.random();
      const x = side * (1.3 + armProgress * 2.2) + randomGaussian() * 0.15;
      const y = 3.8 - armProgress * 2.5 + randomGaussian() * 0.15;
      const z = randomGaussian() * 0.15;
      nodes.push({ pos: [x, y, z], delay: 2.5 + Math.random() * 3, size: 0.3 + Math.random() * 0.3, type: 'silhouette' });
    }
    // Lower torso / fade out
    else {
      const x = randomGaussian() * 1.0;
      const y = 1.5 - Math.random() * 2.0;
      const z = randomGaussian() * 0.3;
      nodes.push({ pos: [x, y, z], delay: 3.0 + Math.random() * 3, size: 0.3 + Math.random() * 0.3, type: 'silhouette' });
    }
  }
  return nodes;
}

// Brain neural network (dense, inside skull)
function generateBrainNetwork(count) {
  const nodes = [];
  for (let i = 0; i < count; i++) {
    const r = Math.abs(randomGaussian()) * 0.9;
    const u = Math.random();
    const v = Math.random();
    const theta = 2 * Math.PI * u;
    const phi = Math.acos(2 * v - 1);

    const x = r * Math.sin(phi) * Math.cos(theta) * 1.0;
    const y = r * Math.sin(phi) * Math.sin(theta) * 0.7 + 5.8;
    const z = r * Math.cos(phi) * 0.65;
    nodes.push({
      pos: [x, y, z],
      delay: 3.0 + Math.random() * 3.0,
      size: 0.4 + Math.random() * 0.6,
      type: 'brain'
    });
  }
  return nodes;
}

// Cochlea (logarithmic spiral at ear)
function generateCochleaNodes(count) {
  const nodes = [];
  const startTheta = 0;
  const endTheta = 5 * Math.PI;
  for (let i = 0; i < count; i++) {
    const progress = i / count;
    const theta = startTheta + progress * (endTheta - startTheta);
    const a = 0.06;
    const b = 0.18;
    const r = a * Math.exp(b * theta);
    const baseX = r * Math.cos(theta);
    const baseY = r * Math.sin(theta);
    const scatter = Math.max(0.03, r * 0.12);
    const x = baseX + (Math.random() - 0.5) * scatter - 1.3;
    const y = baseY + (Math.random() - 0.5) * scatter + 5.6;
    const z = (Math.random() - 0.5) * scatter * 1.2;
    nodes.push({
      pos: [x, y, z],
      delay: 8.0 + progress * 3.0,
      size: 0.5 + Math.random() * 0.8,
      type: 'cochlea',
      theta
    });
  }
  return nodes;
}

// Vestibulocochlear nerve pathway (brain → cochlea)
function generateNervePathway(count) {
  const nodes = [];
  const start = new THREE.Vector3(-0.5, 5.4, 0);
  const end = new THREE.Vector3(-1.1, 5.7, 0);
  const cp1 = new THREE.Vector3(-0.8, 5.5, 0.3);
  const curve = new THREE.CubicBezierCurve3(start, cp1, cp1, end);
  for (let i = 0; i < count; i++) {
    const progress = i / count;
    const pt = curve.getPoint(progress);
    const scatter = 0.1;
    nodes.push({
      pos: [
        pt.x + (Math.random() - 0.5) * scatter,
        pt.y + (Math.random() - 0.5) * scatter,
        pt.z + (Math.random() - 0.5) * scatter
      ],
      delay: 6.0 + progress * 1.5,
      size: 0.4 + Math.random() * 0.4,
      type: 'nerve',
      progress
    });
  }
  return nodes;
}

// Speech pathway: larynx → pharynx → oral → nasal → resonance
function generateSpeechPathway(count) {
  const nodes = [];
  const waypoints = [
    new THREE.Vector3(0, 3.8, 0),     // base of skull / upper airway
    new THREE.Vector3(0, 3.3, 0.1),   // pharynx
    new THREE.Vector3(0, 2.8, 0.15),  // larynx
    new THREE.Vector3(0.1, 2.5, 0.2), // below larynx
    new THREE.Vector3(0.15, 3.5, 0.3), // oral cavity
    new THREE.Vector3(0, 4.2, 0.15),  // nasal cavity
    new THREE.Vector3(-0.3, 4.5, 0.1), // resonance left
    new THREE.Vector3(0.3, 4.5, 0.1), // resonance right
  ];
  const curve = new THREE.CatmullRomCurve3(waypoints, false, 'catmullrom', 0.5);
  for (let i = 0; i < count; i++) {
    const progress = i / count;
    const pt = curve.getPoint(progress);
    const scatter = 0.18;
    nodes.push({
      pos: [
        pt.x + (Math.random() - 0.5) * scatter,
        pt.y + (Math.random() - 0.5) * scatter,
        pt.z + (Math.random() - 0.5) * scatter
      ],
      delay: 10.0 + progress * 2.5,
      size: 0.5 + Math.random() * 0.5,
      type: 'speech',
      progress
    });
  }
  return nodes;
}

// Brain connections (neural web)
function generateBrainConnections(nodes) {
  const lines = [];
  const brainNodes = nodes.filter(n => n.type === 'brain');
  for (let i = 0; i < brainNodes.length; i++) {
    let connCount = 0;
    for (let j = i + 1; j < brainNodes.length; j++) {
      if (connCount >= 2) break;
      const n1 = brainNodes[i], n2 = brainNodes[j];
      const dist = new THREE.Vector3(...n1.pos).distanceTo(new THREE.Vector3(...n2.pos));
      if (dist < 0.5) {
        lines.push({
          source: n1.pos, target: n2.pos,
          delay: Math.max(n1.delay, n2.delay) + 0.8,
          type: 'web'
        });
        connCount++;
      }
    }
  }
  return lines;
}

// Pathway connections
function generatePathwayConnections(nodes) {
  const lines = [];
  const nerveNodes = nodes.filter(n => n.type === 'nerve').sort((a, b) => a.progress - b.progress);
  for (let i = 0; i < nerveNodes.length - 1; i++) {
    if (Math.random() > 0.35) {
      lines.push({
        source: nerveNodes[i].pos, target: nerveNodes[i + 1].pos,
        delay: nerveNodes[i + 1].delay + 0.4,
        type: 'nerve'
      });
    }
  }
  const speechNodes = nodes.filter(n => n.type === 'speech').sort((a, b) => a.progress - b.progress);
  for (let i = 0; i < speechNodes.length - 1; i++) {
    if (Math.random() > 0.3) {
      lines.push({
        source: speechNodes[i].pos, target: speechNodes[i + 1].pos,
        delay: speechNodes[i + 1].delay + 0.4,
        type: 'speech'
      });
    }
  }
  return lines;
}

/* ─── Signal particles that travel along pathways ─── */
function TravelingSignal({ curve, speed = 0.3, delay = 0, color = '#00d2ff', prefersReducedMotion = false }) {
  const meshRef = useRef();
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (!meshRef.current) return;
    if (prefersReducedMotion) {
      meshRef.current.scale.setScalar(0);
      return;
    }
    const adjusted = ((t - delay) * speed) % 1;
    const pt = curve.getPoint(Math.abs(adjusted));
    meshRef.current.position.copy(pt);
    const pulse = 0.5 + Math.sin(t * 6) * 0.5;
    meshRef.current.scale.setScalar(0.03 * pulse + 0.01);
  });
  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1, 6, 6]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  );
}

/* ─── Star Node (individual, for lines & special nodes) ─── */
function StarNode({ nodeData, prefersReducedMotion = false }) {
  const meshRef = useRef();
  const twinkleOffset = useMemo(() => Math.random() * 100, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (!meshRef.current) return;
    if (t < nodeData.delay) {
      meshRef.current.scale.setScalar(0);
    } else {
      const progress = Math.min((t - nodeData.delay) / 2.0, 1.0);
      const twinkle = prefersReducedMotion ? 1.0 : Math.sin(t * 0.8 + twinkleOffset) * 0.2 + Math.sin(t * 0.4 + twinkleOffset) * 0.1 + 0.8;
      const fade = Math.pow(progress, 2.0);
      let pulseGlow = 1;
      if (!prefersReducedMotion) {
        if (nodeData.type === 'cochlea') {
          pulseGlow = 1 + Math.max(0, Math.sin(t * 1.5 - nodeData.theta * 0.5) * 0.3);
        }
        if (nodeData.type === 'brain' && t > 10) {
          pulseGlow = 1 + Math.sin(t * 0.5 + twinkleOffset * 0.05) * 0.15;
        }
        if (nodeData.type === 'speech' && t > 12) {
          pulseGlow = 1 + Math.sin(t * 2.0 + twinkleOffset * 0.03) * 0.25;
        }
      }
      const baseSize = 0.02;
      const targetScale = nodeData.size * twinkle * fade * pulseGlow * baseSize;
      easing.damp3(meshRef.current.scale, [targetScale, targetScale, targetScale], 0.2, delta);
    }
  });

  let color = 'rgba(255,255,255,0.25)';
  if (nodeData.type === 'brain') color = '#ffffff';
  if (nodeData.type === 'cochlea') color = '#00d2ff';
  if (nodeData.type === 'nerve') color = '#b0e2ff';
  if (nodeData.type === 'speech') color = '#a78bfa';

  return (
    <mesh ref={meshRef} position={nodeData.pos}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color={color} toneMapped={false} transparent opacity={nodeData.type === 'silhouette' ? 0.15 : 1} />
    </mesh>
  );
}

/* ─── Constellation line ─── */
function ConstellationLine({ data, prefersReducedMotion = false }) {
  const lineRef = useRef();
  const length = useMemo(() => new THREE.Vector3(...data.source).distanceTo(new THREE.Vector3(...data.target)), [data]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (!lineRef.current || !lineRef.current.material) return;
    if (t < data.delay) {
      lineRef.current.material.opacity = 0;
      lineRef.current.material.dashOffset = length;
    } else {
      const progress = prefersReducedMotion ? 1.0 : Math.min((t - data.delay) / 1.5, 1.0);
      const targetOpacity = data.type === 'web' ? 0.02 : 0.06;
      easing.damp(lineRef.current.material, 'opacity', targetOpacity, 0.2, delta);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      lineRef.current.material.dashOffset = length * (1 - easeOut);
    }
  });

  const color = data.type === 'speech' ? '#a78bfa' : data.type === 'nerve' ? '#00d2ff' : '#ffffff';
  return (
    <Line
      ref={lineRef}
      points={[data.source, data.target]}
      color={color}
      lineWidth={data.type === 'web' ? 0.3 : 0.6}
      transparent
      opacity={0}
      dashed
      dashSize={length}
      gapSize={length}
      toneMapped={false}
    />
  );
}

/* ─── Main installation group ─── */
function NeuralInstallation({ prefersReducedMotion = false, lowPower = false }) {
  const groupRef = useRef();

  const { nodes, lines } = useMemo(() => {
    // Generate fewer particles on mobile viewports to save memory/processing
    const isMobileDevice = typeof window !== 'undefined' && window.innerWidth < 768;
    const densityFactor = lowPower ? 0.25 : (isMobileDevice ? 0.45 : 1.0);

    const silhouette = generateSilhouette(Math.round(350 * densityFactor));
    const brain = generateBrainNetwork(Math.round(400 * densityFactor));
    const cochlea = generateCochleaNodes(Math.round(150 * densityFactor));
    const nerve = generateNervePathway(Math.round(100 * densityFactor));
    const speech = generateSpeechPathway(Math.round(150 * densityFactor));

    const allNodes = [...silhouette, ...brain, ...cochlea, ...nerve, ...speech];
    
    const brainLines = generateBrainConnections(allNodes);
    const pathLines = generatePathwayConnections(allNodes);
    const allLines = [...brainLines, ...pathLines];

    return { nodes: allNodes, lines: allLines };
  }, [lowPower]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      if (prefersReducedMotion) {
        groupRef.current.rotation.set(0, 0, 0);
      } else {
        const swayX = Math.sin(t * 0.05) * 0.06;
        const swayY = Math.cos(t * 0.07) * 0.06;
        easing.damp3(
          groupRef.current.rotation,
          [swayY, t * 0.015 + swayX, Math.sin(t * 0.03) * 0.04],
          0.5,
          delta
        );
      }
    }
  });

  return (
    <group ref={groupRef} position={[0, -6.0, 0]} scale={[1.15, 1.25, 1.15]}>
      {nodes.map((node, i) => (
        <StarNode key={`${node.type}-${i}-${node.pos.join('-')}`} nodeData={node} prefersReducedMotion={prefersReducedMotion} />
      ))}
      {lines.map((line, idx) => (
        <ConstellationLine key={`line-${idx}`} data={line} prefersReducedMotion={prefersReducedMotion} />
      ))}
    </group>
  );
}

/* ─── Animated bloom ─── */
function AnimatedBloom() {
  const bloomRef = useRef();
  useFrame((state, delta) => {
    if (bloomRef.current) {
      easing.damp(bloomRef.current, 'intensity', 3.5, 0.8, delta);
    }
  });
  return (
    <Bloom
      ref={bloomRef}
      luminanceThreshold={0.08}
      luminanceSmoothing={0.9}
      intensity={0}
      mipmapBlur
    />
  );
}

/* ─── Exported canvas ─── */
export default function NeuralHero3D() {
  const [isReady, setIsReady] = useState(false);
  const [lowPower, setLowPower] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  const isMobileDevice = typeof window !== 'undefined' && window.innerWidth < 768;
  const starsCount = lowPower ? 150 : (isMobileDevice ? 600 : 1500);

  return (
    <div
      className={`relative flex items-center justify-center w-full h-full pointer-events-none transition-opacity duration-[2000ms] ease-in-out ${isReady ? 'opacity-100' : 'opacity-0'}`}
    >
      <div
        className="absolute -inset-40 z-0"
        style={{
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,1) 15%, rgba(0,0,0,0) 65%)',
          maskImage: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,1) 15%, rgba(0,0,0,0) 65%)'
        }}
      >
        <Canvas
          dpr={lowPower ? 1 : (isMobileDevice ? [1, 1.25] : [1, 1.5])}
          performance={{ min: 0.5 }}
          gl={{ alpha: true, antialias: false, toneMapping: THREE.NoToneMapping }}
          style={{ background: 'transparent' }}
          camera={{ position: [0, 0, 10], fov: 45 }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
            setTimeout(() => setIsReady(true), 200);
          }}
        >
          <PerformanceMonitor onDecline={() => setLowPower(true)} />
          <AdaptiveCamera />
          <Stars radius={100} depth={50} count={starsCount} factor={2} saturation={0} fade speed={prefersReducedMotion ? 0 : 0.2} />
          
          <Float speed={prefersReducedMotion ? 0 : 0.15} rotationIntensity={prefersReducedMotion ? 0 : 0.04} floatIntensity={prefersReducedMotion ? 0 : 0.08}>
            <NeuralInstallation prefersReducedMotion={prefersReducedMotion} lowPower={lowPower} />
          </Float>

          {/* Conditional post-processing: disabled on low-power systems */}
          {!lowPower && (
            <EffectComposer disableNormalPass alpha>
              <AnimatedBloom />
            </EffectComposer>
          )}
        </Canvas>
      </div>
    </div>
  );
}
