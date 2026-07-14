"use client";

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { vertexShader, fragmentShader } from './RippleShader';

const RippleCanvas = ({ manager, imageUrl }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // =========================================================
    // RENDERER SETUP
    // =========================================================
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    mountRef.current.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 1;

    // =========================================================
    // TEXTURE & UNIFORMS
    // =========================================================
    const textureLoader = new THREE.TextureLoader();
    const bgTexture = textureLoader.load(imageUrl);

    const uniforms = {
      u_texture: { value: bgTexture },
      u_resolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      u_ripple_pos: { value: new THREE.Vector2(0.5, 0.5) },
      u_ripple_data: { value: new THREE.Vector3(1.0, 0.0, 0.0) } 
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      uniforms: uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false
    });
    
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // =========================================================
    // RESIZE & ANIMATION LOOP
    // =========================================================
    const handleResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      uniforms.u_resolution.value.set(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    let animationFrameId;
    const clock = new THREE.Clock();
    
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      
      manager.update(delta);
      const ripple = manager.getSingleRippleData();
      
      uniforms.u_ripple_pos.value.set(ripple.x, ripple.y);
      uniforms.u_ripple_data.value.set(ripple.age, ripple.radius, ripple.strength);

      renderer.render(scene, camera);
    };
    
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      
      geometry.dispose();
      material.dispose();
      bgTexture.dispose();
      renderer.dispose();
    };
  }, [manager, imageUrl]);

  return <div style={{ width: '100%', height: '100%' }} ref={mountRef} />;
};

export default RippleCanvas;