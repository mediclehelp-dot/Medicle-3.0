export const vertexShader = `
  varying vec2 vUv;
  
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const fragmentShader = `
  uniform sampler2D u_texture;
  uniform vec2 u_resolution;
  uniform vec2 u_ripple_pos;
  uniform vec3 u_ripple_data; // x: age, y: radius, z: strength
  
  varying vec2 vUv;
  
  void main() {
    float age = u_ripple_data.x;
    vec2 distortion = vec2(0.0);
    
    // Only calculate physics if the ripple is currently active
    if (age < 1.0) {
      float radius = u_ripple_data.y * 0.3; 
      float strength = u_ripple_data.z;

      vec2 aspect = vec2(u_resolution.x / u_resolution.y, 1.0);
      vec2 dir = (vUv - u_ripple_pos) * aspect;
      float dist = length(dir);
      
      // Define the optical thickness of the wave refraction
      float thickness = mix(0.03, 0.005, age);
      float distToRing = abs(dist - radius);
      
      if (distToRing < thickness) {
        // Generate a smooth wave profile using a sine function
        float wave = sin((dist - radius) * 60.0);
        
        // Smooth out the edges of the distortion field
        float falloff = 1.0 - smoothstep(0.0, thickness, distToRing);
        
        // Calculate final UV offset: Direction * Wave Profile * Smoothing * Simulation Strength
        // The 0.015 multiplier limits the maximum optical severity of the refraction
        distortion = normalize(dir) * wave * falloff * strength * 0.015;
      }
    }

    // Sample the scene texture using the bent UV coordinates
    vec4 color = texture2D(u_texture, vUv + distortion);
    gl_FragColor = color;
  }
`;