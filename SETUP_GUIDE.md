# Quick Start Guide - 3D Globe Portfolio

## ✅ What's Been Set Up

Your 3D portfolio is now a **globe world**! The turtle walks on a spherical planet floating in space.

### Key Changes:
1. **Globe Environment** - The flat ground is now a sphere with trees and grass on its surface
2. **Space Background** - Starfield with atmosphere effects
3. **Spherical Movement** - Turtle walks around the globe with proper gravity
4. **GLB Model Support** - Ready to load your turtle 3D model

## 🚀 Running the App

The dev server is already running at: **http://localhost:5175/**

Open that URL in your browser to see the globe world!

## 🐢 Adding Your Turtle GLB Model

### Step 1: Convert 3MF to GLB

Your `.3mf` file needs to be converted to `.glb` format:

**Option A - Online Converter (Easiest):**
1. Go to: https://products.aspose.app/3d/conversion/3mf-to-glb
2. Upload your turtle.3mf file
3. Download the converted turtle.glb

**Option B - Blender (More Control):**
1. Download Blender (free): https://www.blender.org/download/
2. Open Blender
3. Delete default cube (select it, press X, confirm)
4. Import: File > Import > 3MF > Select your turtle file
5. Export: File > Export > glTF 2.0 (.glb/.gltf)
6. Choose **GLB** format in the export settings
7. Save as `turtle.glb`

### Step 2: Add Model to Project

1. Place `turtle.glb` in: `public/models/turtle.glb`

### Step 3: Enable in Code

Edit `src/Scene3D.js` around line 45:

```javascript
// Find this line:
this.turtle = new Turtle(this.scene);

// Replace with:
this.turtle = new Turtle(this.scene, '/models/turtle.glb');
```

Save the file - Vite will hot-reload and your custom turtle will appear!

### Step 4: Adjust Scale (if needed)

If your turtle is too big or small, edit `src/Turtle.js` around line 27:

```javascript
// Adjust these numbers to scale your model:
model.scale.set(2, 2, 2); // Make it 2x bigger
// or
model.scale.set(0.5, 0.5, 0.5); // Make it half size
```

## 🎮 Controls

- **↑** Forward
- **↓** Backward
- **←** Turn Left
- **→** Turn Right

## 🎨 Customizing Projects

Edit `src/Scene3D.js` to change project positions and info.

Projects use spherical coordinates:
- `theta`: Vertical angle (0 to π) - like latitude
- `phi`: Horizontal angle (0 to 2π) - like longitude

## 🐛 Troubleshooting

**Model doesn't load?**
- Check browser console (F12) for errors
- Verify file is at `public/models/turtle.glb`
- Try a different GLB conversion tool
- Check file size (keep under 5MB)

**Model is upside down?**
- In Blender, rotate before exporting
- Or adjust rotation in `Turtle.js` after loading

**Model is wrong size?**
- Adjust `model.scale.set()` in `Turtle.js`

## 📝 Next Steps

1. Convert your 3MF turtle to GLB
2. Add it to the project
3. Customize the project displays with your real projects
4. Adjust colors, positions, and content to match your style!

Enjoy your space turtle portfolio! 🌍✨🐢
