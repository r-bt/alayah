# 3D Models

Place your turtle GLB model in this directory.

## To use your custom turtle model:

1. Convert your `.3mf` file to `.glb` format:
   - Use online tools like: https://products.aspose.app/3d/conversion/3mf-to-glb
   - Or use Blender (free):
     - Open Blender
     - Import your `.3mf` file: File > Import > 3MF
     - Export as GLB: File > Export > glTF 2.0 (.glb/.gltf)
     - Choose GLB format and export

2. Save the file as `turtle.glb` in this directory

3. In `/src/Scene3D.js`, uncomment line ~45:
   ```javascript
   // Change from:
   this.turtle = new Turtle(this.scene);
   
   // To:
   this.turtle = new Turtle(this.scene, '/models/turtle.glb');
   ```

4. Adjust the scale in `/src/Turtle.js` line ~27 if needed:
   ```javascript
   model.scale.set(1, 1, 1); // Adjust these values to scale your model
   ```

## Model Requirements:

- Format: GLB (GLTF Binary)
- Recommended size: < 5MB
- The model should be facing forward (+Z direction in Blender)
- Origin should be at the model's center/base

If the model doesn't load, check the browser console for error messages.
