class Ripple {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.age = 0.0;
    this.lifetime = 2.0; // Seconds until the ripple disappears
    this.radius = 0.0;
    this.strength = 1.0;
  }

  update(delta) {
    // Increase age based on time elapsed
    this.age += delta / this.lifetime;
    
    // Smoothly expand radius (normalized 0.0 to 1.0)
    // Using an ease-out curve for natural expansion
    const easeOut = 1.0 - Math.pow(1.0 - this.age, 3);
    this.radius = easeOut;
    
    // Decrease strength smoothly as it expands
    this.strength = 1.0 - this.age;
  }
}

export default class RippleManager {
  constructor() {
    this.ripples = [];
  }

  addRipple(x, y) {
    this.ripples.push(new Ripple(x, y));
  }

  update(delta) {
    // Iterate backwards to safely remove expired ripples
    for (let i = this.ripples.length - 1; i >= 0; i--) {
      this.ripples[i].update(delta);
      
      if (this.ripples[i].age >= 1.0) {
        this.ripples.splice(i, 1);
      }
    }
  }

  // For Milestone 3, we only expose ONE active ripple to the shader
  getSingleRippleData() {
    if (this.ripples.length > 0) {
      // Return the oldest active ripple so it finishes its animation gracefully
      const active = this.ripples[0];
      return { 
        x: active.x, 
        y: active.y, 
        radius: active.radius, 
        strength: active.strength,
        age: active.age
      };
    }
    // Return a "dead" state if no ripples exist
    return { x: 0.5, y: 0.5, radius: 0.0, strength: 0.0, age: 1.0 };
  }
}