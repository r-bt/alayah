// Configuration file for the 3D Portfolio
// Edit these values to customize your portfolio

export const config = {
  // Globe Settings
  globe: {
    radius: 20,  // Size of the planet (5-30 recommended)
                 // Smaller = more curved, Larger = flatter
    
    rotationSpeed: 0,  // How fast the globe rotates (0 = no rotation)
  },
  
  // Turtle Settings
  turtle: {
    modelPath: null,  // Path to GLB model: '/models/turtle.glb' or null for procedural
    speed: 0.1,       // Movement speed (0.05 - 0.2 recommended)
    rotationSpeed: 0.05,  // Turn speed (0.02 - 0.1 recommended)
  },
  
  // Camera Settings
  camera: {
    followDistance: 8,  // Distance behind turtle (5-15 recommended)
    height: 8,          // Height above turtle (1-5 recommended)
    smoothing: 0.1,     // Camera smoothing (0.05-0.2, lower = smoother but slower)
    fov: 75,           // Field of view (60-90 recommended)
  },
  
  // Environment Settings
  environment: {
    backgroundColor: 0x000428,  // Space background color
    grassPatches: 100,          // Number of grass patches (50-200)
    trees: 20,                  // Number of trees (10-50)
    clouds: 15,                 // Number of clouds (10-30)
  },
  
  // Lighting
  lighting: {
    ambientIntensity: 0.6,      // Overall brightness (0.4-0.8)
    sunIntensity: 0.8,          // Directional light (0.5-1.0)
  }
};

// Helper function to update config at runtime
export function updateConfig(updates) {
  Object.keys(updates).forEach(key => {
    if (config[key] && typeof config[key] === 'object') {
      Object.assign(config[key], updates[key]);
    } else {
      config[key] = updates[key];
    }
  });
  return config;
}
