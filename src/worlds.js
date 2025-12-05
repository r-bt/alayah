// World definitions for the portal system
export const worlds = {
  main: {
    name: 'Main World',
    backgroundColor: 0x000428,
    globeColors: {
      low: { r: 34, g: 139, b: 34 },      // Green
      mid: { r: 100, g: 130, b: 50 },     // Olive
      high: { r: 120, g: 120, b: 120 }    // Gray
    },
    portals: [
      {
        name: 'Fire World',
        targetWorld: 'fire',
        type: 'game',
        color: 0xff4500,
        description: 'A volcanic realm of lava and flames',
        tech: 'Unity, C#, Blender',
        theta: Math.PI / 2,
        phi: 0
      },
      {
        name: 'Ice World',
        targetWorld: 'ice',
        type: 'web',
        color: 0x00bfff,
        description: 'A frozen tundra of eternal winter',
        tech: 'Three.js, WebGL, React',
        theta: Math.PI / 2,
        phi: Math.PI * 2 / 3
      },
      {
        name: 'Forest World',
        targetWorld: 'forest',
        type: 'mobile',
        color: 0x228b22,
        description: 'An enchanted forest full of life',
        tech: 'Unity, AR Foundation',
        theta: Math.PI / 2,
        phi: Math.PI * 4 / 3
      },
      {
        name: 'Desert World',
        targetWorld: 'desert',
        type: 'game',
        color: 0xffd700,
        description: 'Endless dunes under scorching sun',
        tech: 'Unreal Engine, C++',
        theta: Math.PI / 3,
        phi: Math.PI / 3
      },
      {
        name: 'Ocean World',
        targetWorld: 'ocean',
        type: 'web',
        color: 0x1e90ff,
        description: 'Deep underwater mysteries await',
        tech: 'WebGL, GLSL Shaders',
        theta: Math.PI / 3,
        phi: Math.PI
      },
      {
        name: 'Space World',
        targetWorld: 'space',
        type: 'game',
        color: 0x9b59b6,
        description: 'Zero gravity cosmic adventure',
        tech: 'Three.js, Physics Engine',
        theta: Math.PI / 3,
        phi: Math.PI * 5 / 3
      }
    ]
  },
  
  fire: {
    name: 'Fire World',
    backgroundColor: 0x330000,
    globeColors: {
      low: { r: 139, g: 0, b: 0 },        // Dark red
      mid: { r: 255, g: 69, b: 0 },       // Red-orange
      high: { r: 255, g: 140, b: 0 }      // Orange
    },
    portals: [
      {
        name: 'Return Home',
        targetWorld: 'main',
        type: 'web',
        color: 0x00ff00,
        description: 'Return to the main world',
        tech: 'Portal Technology',
        theta: Math.PI / 2,
        phi: 0
      }
    ]
  },
  
  ice: {
    name: 'Ice World',
    backgroundColor: 0x001133,
    globeColors: {
      low: { r: 200, g: 220, b: 255 },    // Light blue
      mid: { r: 150, g: 180, b: 230 },    // Blue
      high: { r: 255, g: 255, b: 255 }    // White
    },
    portals: [
      {
        name: 'Return Home',
        targetWorld: 'main',
        type: 'web',
        color: 0x00ff00,
        description: 'Return to the main world',
        tech: 'Portal Technology',
        theta: Math.PI / 2,
        phi: 0
      }
    ]
  },
  
  forest: {
    name: 'Forest World',
    backgroundColor: 0x001a00,
    globeColors: {
      low: { r: 20, g: 100, b: 20 },      // Dark green
      mid: { r: 34, g: 139, b: 34 },      // Forest green
      high: { r: 85, g: 107, b: 47 }      // Olive
    },
    portals: [
      {
        name: 'Return Home',
        targetWorld: 'main',
        type: 'web',
        color: 0x00ff00,
        description: 'Return to the main world',
        tech: 'Portal Technology',
        theta: Math.PI / 2,
        phi: 0
      }
    ]
  },
  
  desert: {
    name: 'Desert World',
    backgroundColor: 0x332200,
    globeColors: {
      low: { r: 194, g: 178, b: 128 },    // Tan
      mid: { r: 218, g: 165, b: 32 },     // Goldenrod
      high: { r: 255, g: 222, b: 173 }    // Navajo white
    },
    portals: [
      {
        name: 'Return Home',
        targetWorld: 'main',
        type: 'web',
        color: 0x00ff00,
        description: 'Return to the main world',
        tech: 'Portal Technology',
        theta: Math.PI / 2,
        phi: 0
      }
    ]
  },
  
  ocean: {
    name: 'Ocean World',
    backgroundColor: 0x000033,
    globeColors: {
      low: { r: 0, g: 50, b: 100 },       // Deep blue
      mid: { r: 30, g: 100, b: 180 },     // Ocean blue
      high: { r: 70, g: 130, b: 200 }     // Light blue
    },
    portals: [
      {
        name: 'Return Home',
        targetWorld: 'main',
        type: 'web',
        color: 0x00ff00,
        description: 'Return to the main world',
        tech: 'Portal Technology',
        theta: Math.PI / 2,
        phi: 0
      }
    ]
  },
  
  space: {
    name: 'Space World',
    backgroundColor: 0x000000,
    globeColors: {
      low: { r: 30, g: 0, b: 50 },        // Deep purple
      mid: { r: 75, g: 0, b: 130 },       // Indigo
      high: { r: 138, g: 43, b: 226 }     // Blue violet
    },
    portals: [
      {
        name: 'Return Home',
        targetWorld: 'main',
        type: 'web',
        color: 0x00ff00,
        description: 'Return to the main world',
        tech: 'Portal Technology',
        theta: Math.PI / 2,
        phi: 0
      }
    ]
  }
};
