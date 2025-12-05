# 3D Portfolio - Interactive Turtle Explorer

An interactive 3D portfolio experience where you control a turtle character to explore different projects on a globe in space!

## Features

- 🐢 **3D Turtle Character**: Fully animated turtle with walking animations and head bobbing (supports custom GLB models!)
- � **Globe World**: Walk around a beautiful spherical planet floating in space
- �🎮 **Arrow Key Controls**: Intuitive movement using arrow keys
- ⭐ **Space Environment**: Starfield background with atmosphere effects
- 🎨 **Beautiful Environment**: Lush green landscape with trees and grass patches on the globe
- 📦 **Project Displays**: Interactive project pedestals positioned around the globe
- 📹 **Dynamic Camera**: Smooth camera that follows the turtle in 3D space
- ✨ **Animations**: Rotating project displays, pulsing rings, and animated environment
- 🎯 **Custom Models**: Support for loading your own turtle 3D model (GLB format)

## Controls

- **↑ Arrow Up**: Move turtle forward
- **↓ Arrow Down**: Move turtle backward  
- **← Arrow Left**: Rotate turtle left
- **→ Arrow Right**: Rotate turtle right

Walk around the globe - gravity works! The turtle sticks to the surface.

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open your browser to the URL shown in the terminal (usually http://localhost:5173)

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── main.js         # Application entry point
├── Scene3D.js      # Main 3D scene controller
├── Turtle.js       # Turtle character class
├── Project.js      # Project display class
└── style.css       # Global styles
```

## Using Your Own Turtle Model

Have a custom turtle 3D model? You can use it!

### Supported Format: GLB (GLTF Binary)

1. **Convert your `.3mf` file to `.glb`:**
   - Use online converters: [Aspose 3D Converter](https://products.aspose.app/3d/conversion/3mf-to-glb)
   - Or use Blender (free):
     - Import your `.3mf`: File > Import > 3MF
     - Export as GLB: File > Export > glTF 2.0 (.glb)

2. **Place the file:**
   - Save as `public/models/turtle.glb`

3. **Enable it in the code:**
   - Edit `src/Scene3D.js` line ~45
   - Change: `this.turtle = new Turtle(this.scene);`
   - To: `this.turtle = new Turtle(this.scene, '/models/turtle.glb');`

4. **Adjust scale if needed:**
   - Edit `src/Turtle.js` line ~27
   - Modify: `model.scale.set(1, 1, 1);`

See `public/models/README.md` for detailed instructions.

## Customizing Projects

Edit the `projectData` array in `src/Scene3D.js` to add your own projects:

```javascript
{
  name: 'Project Name',
  type: 'web',  // or 'mobile', 'ai', 'game'
  color: 0x667eea,  // Hex color
  description: 'Project description',
  tech: 'Technologies used',
  theta: Math.PI / 3,  // Vertical angle (latitude)
  phi: 0  // Horizontal angle (longitude)
}
```

Projects are positioned using spherical coordinates on the globe surface.

## Technologies

- **Three.js**: 3D graphics library
- **three-stdlib**: Model loaders (GLTFLoader for GLB files)
- **Vite**: Build tool and dev server
- **Vanilla JavaScript**: No framework, pure JS

## File Structure

- [ ] Click on projects to open detailed modal
- [ ] Add sound effects for walking
- [ ] More character animations (jumping, dancing)
- [ ] Different environments/themes
- [ ] VR support
- [ ] Mobile touch controls
- [ ] Loading screen with progress
- [ ] External links to actual projects

## License

MIT
