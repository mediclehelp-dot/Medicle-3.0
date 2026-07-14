// Helper to generate a dense, organic ambient star field
function generateAmbientField(count, seed, radius = 6) {
  const stars = [];
  // Simple seeded random function
  const random = (s) => {
    let x = Math.sin(s) * 10000;
    return x - Math.floor(x);
  };
  
  for (let i = 0; i < count; i++) {
    // Spherical distribution for organic feel
    const u = random(seed + i * 1.1);
    const v = random(seed + i * 2.2);
    const theta = u * 2.0 * Math.PI;
    const phi = Math.acos(2.0 * v - 1.0);
    const r = Math.cbrt(random(seed + i * 3.3)) * radius;
    
    const rx = r * Math.sin(phi) * Math.cos(theta);
    const ry = r * Math.sin(phi) * Math.sin(theta);
    const rz = r * Math.cos(phi);
    
    const rSize = random(seed + i * 4.4) * 0.5 + 0.1;
    // Introduce beautiful deep space colors
    let color = '#ffffff';
    const colorChance = random(seed + i * 5.5);
    if (colorChance > 0.95) color = '#00d2ff'; // Cyan
    else if (colorChance > 0.90) color = '#7b2cbf'; // Purple
    
    stars.push({ position: [rx, ry, rz], size: rSize, color });
  }
  return stars;
}

export const constellations3D = {
  // A beautiful abstract spiral subtly hinting at a cochlea
  'basic-audiology': {
    nodes: [
      { id: 'n1', position: [0.2, 0.1, 0.5], size: 1.8, delay: 0.2 },
      { id: 'n2', position: [0.8, -0.4, 0.2], size: 1.2, delay: 0.7 },
      { id: 'n3', position: [1.1, 0.5, -0.3], size: 2.5, delay: 1.2, color: '#00d2ff' },
      { id: 'n4', position: [0.3, 1.4, -0.7], size: 1.0, delay: 1.7 },
      { id: 'n5', position: [-0.9, 1.1, -0.5], size: 1.6, delay: 2.2 },
      { id: 'n6', position: [-1.5, -0.1, 0.1], size: 0.9, delay: 2.7 },
      { id: 'n7', position: [-1.2, -1.4, 0.8], size: 2.0, delay: 3.2, color: '#00d2ff' },
      { id: 'n8', position: [0.1, -1.8, 1.2], size: 1.4, delay: 3.7 },
      { id: 'e1', position: [1.5, -1.2, 0.5], size: 0.8, delay: 1.5 },
      { id: 'e2', position: [-2.0, 0.8, -0.2], size: 0.6, delay: 2.5 }
    ],
    ambient: generateAmbientField(250, 101),
    paths: [
      { source: 'n1', target: 'n2', delay: 0.4, duration: 0.8 },
      { source: 'n2', target: 'n3', delay: 0.9, duration: 0.8 },
      { source: 'n3', target: 'n4', delay: 1.4, duration: 0.8 },
      { source: 'n4', target: 'n5', delay: 1.9, duration: 0.8 },
      { source: 'n5', target: 'n6', delay: 2.4, duration: 0.8 },
      { source: 'n6', target: 'n7', delay: 2.9, duration: 0.8 },
      { source: 'n7', target: 'n8', delay: 3.4, duration: 0.8 }
    ]
  },
  
  // A fractured, fragmented spiral representing sensory disruption
  'hearing-disorders': {
    nodes: [
      { id: 'n1', position: [0.1, 0.3, 0.6], size: 1.5, delay: 0.2 },
      { id: 'n2', position: [1.2, -0.1, 0.0], size: 0.9, delay: 0.6 },
      { id: 'n3', position: [1.5, 0.8, -0.5], size: 2.2, delay: 1.0 },
      { id: 'n4', position: [-0.5, 1.6, -1.0], size: 1.2, delay: 1.4, color: '#00d2ff' },
      { id: 'n5', position: [-1.8, 0.5, -0.2], size: 1.9, delay: 1.8 },
      { id: 'n6', position: [-1.4, -1.2, 0.7], size: 1.5, delay: 2.2 },
      { id: 'n7', position: [0.5, -2.1, 1.1], size: 1.0, delay: 2.6 },
      { id: 'e1', position: [2.0, -1.5, 0.5], size: 0.7, delay: 1.2 },
      { id: 'e2', position: [-2.5, 1.5, -1.2], size: 0.6, delay: 2.0 }
    ],
    ambient: generateAmbientField(250, 202),
    paths: [
      { source: 'n1', target: 'n2', delay: 0.3, duration: 0.6 },
      { source: 'n2', target: 'n3', delay: 0.7, duration: 0.6 },
      // Intentional gap between n3 and n4
      { source: 'n4', target: 'n5', delay: 1.5, duration: 0.6 },
      { source: 'n5', target: 'n6', delay: 1.9, duration: 0.6 },
      // Intentional dashed/faint fracture
      { source: 'n6', target: 'n7', delay: 2.3, duration: 0.6, dashed: true }
    ]
  },

  // Abstract branching tree resembling clinical diagnostic pathways
  'diagnostic-audiology': {
    nodes: [
      { id: 'base', position: [0.0, -2.2, 0.5], size: 2.8, delay: 0.2, color: '#00d2ff' },
      { id: 'mid', position: [-0.2, -0.8, 0.1], size: 1.4, delay: 0.7 },
      { id: 'l1', position: [-1.5, 0.2, 0.8], size: 1.1, delay: 1.2 },
      { id: 'r1', position: [1.2, 0.5, -0.5], size: 1.3, delay: 1.2 },
      { id: 'l2', position: [-2.2, 1.6, -0.2], size: 0.9, delay: 1.7 },
      { id: 'r2', position: [2.1, 1.8, 0.3], size: 0.9, delay: 1.7 },
      { id: 'top', position: [0.1, 2.4, 1.2], size: 2.2, delay: 2.2, color: '#00d2ff' },
      { id: 'e1', position: [-1.2, -1.5, -0.8], size: 0.6, delay: 0.8 },
      { id: 'e2', position: [1.6, -0.5, 1.0], size: 0.8, delay: 1.5 }
    ],
    ambient: generateAmbientField(250, 303),
    paths: [
      { source: 'base', target: 'mid', delay: 0.4, duration: 0.7 },
      { source: 'mid', target: 'l1', delay: 0.9, duration: 0.7 },
      { source: 'mid', target: 'r1', delay: 0.9, duration: 0.7 },
      { source: 'l1', target: 'l2', delay: 1.4, duration: 0.7 },
      { source: 'r1', target: 'r2', delay: 1.4, duration: 0.7 },
      { source: 'l1', target: 'top', delay: 1.9, duration: 0.7 },
      { source: 'r1', target: 'top', delay: 1.9, duration: 0.7 }
    ]
  },

  // Abstract binaural hemispheres linked by faint transmission lines
  'amplification-rehabilitation': {
    nodes: [
      { id: 'hubL', position: [-2.4, 0.2, 1.2], size: 3.0, delay: 0.5, color: '#00d2ff' },
      { id: 'hubR', position: [2.2, -0.1, -1.4], size: 2.8, delay: 0.5, color: '#00d2ff' },
      { id: 'lL1', position: [-3.1, 1.4, 0.2], size: 1.2, delay: 1.0 },
      { id: 'lL2', position: [-2.6, -1.5, 1.8], size: 1.4, delay: 1.2 },
      { id: 'lR1', position: [2.9, 1.5, -0.5], size: 1.1, delay: 1.0 },
      { id: 'lR2', position: [2.5, -1.4, -2.1], size: 1.5, delay: 1.2 },
      { id: 'bridge1', position: [-0.9, 0.6, 0.4], size: 0.9, delay: 1.8 },
      { id: 'bridge2', position: [0.8, -0.4, -0.6], size: 0.9, delay: 2.0 },
      { id: 'e1', position: [-1.5, 2.5, -0.5], size: 0.6, delay: 1.2 },
      { id: 'e2', position: [1.2, 2.2, 1.0], size: 0.5, delay: 1.5 }
    ],
    ambient: generateAmbientField(250, 404),
    paths: [
      { source: 'hubL', target: 'lL1', delay: 0.7, duration: 0.6 },
      { source: 'hubL', target: 'lL2', delay: 0.9, duration: 0.6 },
      { source: 'hubR', target: 'lR1', delay: 0.7, duration: 0.6 },
      { source: 'hubR', target: 'lR2', delay: 0.9, duration: 0.6 },
      { source: 'hubL', target: 'bridge1', delay: 1.5, duration: 0.8, dashed: true },
      { source: 'bridge1', target: 'bridge2', delay: 1.8, duration: 0.8, dashed: true },
      { source: 'bridge2', target: 'hubR', delay: 2.1, duration: 0.8, dashed: true }
    ]
  },

  // Deep spatial web hinting at neural connectivity
  'speech-language-disorders': {
    nodes: [
      { id: 'c1', position: [0.2, 0.1, -0.3], size: 3.5, delay: 0.2, color: '#00d2ff' },
      { id: 'n1', position: [-1.6, 1.8, 0.8], size: 1.6, delay: 0.8 },
      { id: 'n2', position: [1.7, 1.3, -1.1], size: 1.4, delay: 0.9 },
      { id: 'n3', position: [-1.2, -1.9, 0.7], size: 1.7, delay: 1.0 },
      { id: 'n4', position: [2.1, -1.2, -0.6], size: 1.3, delay: 1.1 },
      { id: 'n5', position: [-2.6, 0.4, 1.9], size: 1.1, delay: 1.4 },
      { id: 'n6', position: [2.7, -0.1, -1.8], size: 1.0, delay: 1.5 },
      { id: 'n7', position: [-0.1, 2.7, 1.1], size: 1.2, delay: 1.6 },
      { id: 'n8', position: [0.6, -2.6, -1.4], size: 1.2, delay: 1.7 },
      { id: 'e1', position: [-2.2, -0.8, -0.7], size: 0.8, delay: 1.0 },
      { id: 'e2', position: [1.4, 0.7, 1.6], size: 0.7, delay: 1.2 }
    ],
    ambient: generateAmbientField(250, 505),
    paths: [
      { source: 'c1', target: 'n1', delay: 0.5, duration: 0.6 },
      { source: 'c1', target: 'n2', delay: 0.6, duration: 0.6 },
      { source: 'c1', target: 'n3', delay: 0.7, duration: 0.6 },
      { source: 'c1', target: 'n4', delay: 0.8, duration: 0.6 },
      { source: 'n1', target: 'n5', delay: 1.1, duration: 0.6 },
      { source: 'n2', target: 'n6', delay: 1.2, duration: 0.6 },
      { source: 'n1', target: 'n7', delay: 1.3, duration: 0.6 },
      { source: 'n4', target: 'n8', delay: 1.4, duration: 0.6 },
      { source: 'n5', target: 'n3', delay: 1.7, duration: 0.6, dashed: true },
      { source: 'n6', target: 'n2', delay: 1.8, duration: 0.6, dashed: true }
    ]
  },

  // Abstract depiction of three flowing systems (respiratory, laryngeal, articulatory)
  'voice-fluency-swallowing': {
    nodes: [
      { id: 's1', position: [-2.6, 2.1, 0.8], size: 1.2, delay: 0.2 },
      { id: 's2', position: [-2.4, 0.3, -0.1], size: 1.1, delay: 0.4 },
      { id: 's3', position: [-2.7, -1.9, -1.1], size: 1.4, delay: 0.6 },
      { id: 'm1', position: [-0.9, 1.4, 0.4], size: 1.6, delay: 0.8 },
      { id: 'm2', position: [-0.4, 0.1, -0.6], size: 1.4, delay: 1.0 },
      { id: 'm3', position: [-0.8, -1.4, 0.2], size: 1.5, delay: 1.2 },
      { id: 'conv', position: [1.6, 0.3, -0.1], size: 3.0, delay: 1.8, color: '#00d2ff' },
      { id: 'end', position: [3.2, 0.1, 0.9], size: 1.7, delay: 2.4 },
      { id: 'e1', position: [-1.2, 2.8, -0.4], size: 0.6, delay: 1.0 },
      { id: 'e2', position: [1.2, -2.2, -1.2], size: 0.7, delay: 1.5 }
    ],
    ambient: generateAmbientField(250, 606),
    paths: [
      { source: 's1', target: 'm1', delay: 0.5, duration: 0.6 },
      { source: 's2', target: 'm2', delay: 0.7, duration: 0.6 },
      { source: 's3', target: 'm3', delay: 0.9, duration: 0.6 },
      { source: 'm1', target: 'conv', delay: 1.1, duration: 0.8 },
      { source: 'm2', target: 'conv', delay: 1.3, duration: 0.8 },
      { source: 'm3', target: 'conv', delay: 1.5, duration: 0.8 },
      { source: 'conv', target: 'end', delay: 2.1, duration: 0.7 }
    ]
  },

  // Abstract neurogenic network mimicking cerebral hemisphere connectivity
  'neurogenic-communication-disorders': {
    nodes: [
      { id: 'center', position: [0.1, 0.2, 0.3], size: 4.2, delay: 3.5, color: '#00d2ff' },
      
      { id: 'c1a', position: [-2.1, 2.1, 1.2], size: 1.4, delay: 0.2 },
      { id: 'c1b', position: [-1.4, 2.7, 1.8], size: 0.9, delay: 0.5 },
      
      { id: 'c2a', position: [2.2, 1.9, -1.1], size: 1.3, delay: 0.4 },
      { id: 'c2b', position: [2.7, 1.4, -1.6], size: 0.8, delay: 0.7 },
      
      { id: 'c3a', position: [-1.9, -2.1, 0.7], size: 1.4, delay: 0.6 },
      { id: 'c3b', position: [-2.5, -1.6, 1.3], size: 1.0, delay: 0.9 },
      
      { id: 'c4a', position: [2.1, -2.4, -0.5], size: 1.3, delay: 0.8 },
      { id: 'c4b', position: [1.6, -2.8, -1.0], size: 0.9, delay: 1.1 },
      
      { id: 'c5a', position: [-0.3, 0.4, 2.6], size: 1.5, delay: 1.0 },
      { id: 'c5b', position: [0.2, 0.9, 3.1], size: 1.0, delay: 1.3 },
      
      { id: 'e1', position: [-1.2, 0.1, -2.2], size: 0.8, delay: 1.5 }
    ],
    ambient: generateAmbientField(250, 707),
    paths: [
      { source: 'c1a', target: 'c1b', delay: 0.3, duration: 0.5 },
      { source: 'c2a', target: 'c2b', delay: 0.5, duration: 0.5 },
      { source: 'c3a', target: 'c3b', delay: 0.7, duration: 0.5 },
      { source: 'c4a', target: 'c4b', delay: 0.9, duration: 0.5 },
      { source: 'c5a', target: 'c5b', delay: 1.1, duration: 0.5 },
      
      { source: 'c1a', target: 'center', delay: 2.0, duration: 1.0 },
      { source: 'c2a', target: 'center', delay: 2.2, duration: 1.0 },
      { source: 'c3a', target: 'center', delay: 2.4, duration: 1.0 },
      { source: 'c4a', target: 'center', delay: 2.6, duration: 1.0 },
      { source: 'c5a', target: 'center', delay: 2.8, duration: 1.0 }
    ]
  },

  // Abstract developmental structure representing early human growth
  'pediatric-aslp': {
    nodes: [
      { id: 'origin', position: [-0.1, -2.6, 0.2], size: 3.0, delay: 0.2, color: '#00d2ff' },
      
      { id: 'l1', position: [-1.6, -1.0, 1.1], size: 1.5, delay: 0.7 },
      { id: 'r1', position: [1.4, -1.1, -0.9], size: 1.5, delay: 0.7 },
      { id: 'c1', position: [-0.2, -0.5, 0.8], size: 1.8, delay: 0.9 },
      
      { id: 'l2', position: [-2.5, 0.5, 1.5], size: 1.2, delay: 1.4 },
      { id: 'r2', position: [2.2, 0.4, -1.4], size: 1.2, delay: 1.4 },
      { id: 'c2', position: [-0.3, 1.0, 1.1], size: 1.5, delay: 1.6 },
      
      { id: 'l3', position: [-1.5, 2.0, 2.0], size: 1.0, delay: 2.1 },
      { id: 'r3', position: [1.2, 1.9, -1.9], size: 1.0, delay: 2.1 },
      { id: 'c3', position: [-0.2, 2.5, 1.5], size: 2.4, delay: 2.3, color: '#00d2ff' },
      
      { id: 'e1', position: [1.6, -2.4, 1.3], size: 0.7, delay: 1.0 }
    ],
    ambient: generateAmbientField(250, 808),
    paths: [
      { source: 'origin', target: 'l1', delay: 0.4, duration: 0.6 },
      { source: 'origin', target: 'r1', delay: 0.4, duration: 0.6 },
      { source: 'origin', target: 'c1', delay: 0.6, duration: 0.6 },
      
      { source: 'l1', target: 'l2', delay: 1.1, duration: 0.6 },
      { source: 'r1', target: 'r2', delay: 1.1, duration: 0.6 },
      { source: 'c1', target: 'c2', delay: 1.3, duration: 0.6 },
      
      { source: 'l2', target: 'l3', delay: 1.8, duration: 0.6 },
      { source: 'r2', target: 'r3', delay: 1.8, duration: 0.6 },
      { source: 'c2', target: 'c3', delay: 2.0, duration: 0.6 },
      
      { source: 'l1', target: 'c1', delay: 1.5, duration: 0.6, dashed: true },
      { source: 'r1', target: 'c1', delay: 1.5, duration: 0.6, dashed: true },
      { source: 'l2', target: 'c2', delay: 2.2, duration: 0.6, dashed: true },
      { source: 'r2', target: 'c2', delay: 2.2, duration: 0.6, dashed: true }
    ]
  },

  // Abstract convergence representing interdisciplinary clinical excellence
  'clinical-practice-research': {
    nodes: [
      { id: 'center', position: [-0.2, 0.2, 0.4], size: 4.8, delay: 4.5, color: '#00d2ff' },
      
      { id: 'a1', position: [-2.4, 2.1, 2.0], size: 1.6, delay: 0.2 },
      { id: 'a2', position: [-1.8, 2.7, 1.5], size: 1.2, delay: 0.5 },
      { id: 'a3', position: [-2.8, 1.6, 1.1], size: 1.4, delay: 0.8 },
      
      { id: 'b1', position: [2.1, 2.2, -2.1], size: 1.6, delay: 0.4 },
      { id: 'b2', position: [1.6, 2.9, -1.6], size: 1.2, delay: 0.7 },
      { id: 'b3', position: [2.6, 1.7, -1.1], size: 1.4, delay: 1.0 },
      
      { id: 'c1', position: [-2.3, -2.1, -2.0], size: 1.6, delay: 0.6 },
      { id: 'c2', position: [-1.9, -2.6, -1.6], size: 1.2, delay: 0.9 },
      { id: 'c3', position: [-2.6, -1.6, -1.1], size: 1.4, delay: 1.2 },
      
      { id: 'd1', position: [2.3, -2.2, 2.1], size: 1.6, delay: 0.8 },
      { id: 'd2', position: [1.8, -2.7, 1.6], size: 1.2, delay: 1.1 },
      { id: 'd3', position: [2.8, -1.7, 1.1], size: 1.4, delay: 1.4 },
      
      { id: 'e1', position: [-0.1, 3.4, 0.1], size: 1.0, delay: 1.5 },
      { id: 'e2', position: [0.1, -3.6, -0.1], size: 1.0, delay: 1.5 },
      { id: 'e3', position: [-3.6, 0.1, 0.2], size: 1.0, delay: 1.5 },
      { id: 'e4', position: [3.4, -0.2, -0.3], size: 1.0, delay: 1.5 }
    ],
    ambient: generateAmbientField(300, 909),
    paths: [
      { source: 'a1', target: 'a2', delay: 0.3, duration: 0.6 },
      { source: 'a1', target: 'a3', delay: 0.6, duration: 0.6 },
      { source: 'b1', target: 'b2', delay: 0.5, duration: 0.6 },
      { source: 'b1', target: 'b3', delay: 0.8, duration: 0.6 },
      { source: 'c1', target: 'c2', delay: 0.7, duration: 0.6 },
      { source: 'c1', target: 'c3', delay: 1.0, duration: 0.6 },
      { source: 'd1', target: 'd2', delay: 0.9, duration: 0.6 },
      { source: 'd1', target: 'd3', delay: 1.2, duration: 0.6 },
      
      { source: 'a1', target: 'b1', delay: 1.8, duration: 1.2, dashed: true },
      { source: 'b1', target: 'd1', delay: 2.1, duration: 1.2, dashed: true },
      { source: 'd1', target: 'c1', delay: 2.4, duration: 1.2, dashed: true },
      { source: 'c1', target: 'a1', delay: 2.7, duration: 1.2, dashed: true },
      
      { source: 'a1', target: 'center', delay: 3.5, duration: 1.2 },
      { source: 'b1', target: 'center', delay: 3.6, duration: 1.2 },
      { source: 'c1', target: 'center', delay: 3.7, duration: 1.2 },
      { source: 'd1', target: 'center', delay: 3.8, duration: 1.2 }
    ]
  }
};
