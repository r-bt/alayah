# How to Change Globe Radius

The globe radius can be easily adjusted! Here are your options:

## Option 1: Edit the Config File (Recommended)

Open `src/config.js` and change this line:

```javascript
globe: {
  radius: 10,  // Change this number!
```

**Examples:**
- `radius: 5` - Small planet, very curved surface
- `radius: 10` - Default, balanced curvature
- `radius: 20` - Large planet, flatter surface
- `radius: 30` - Very large, almost flat

## Option 2: Edit main.js Directly

Open `src/main.js` and change:

```javascript
const options = {
  globeRadius: 15  // Your custom value here
};
```

## Other Settings You Can Change in config.js:

### Turtle Speed
```javascript
turtle: {
  speed: 0.1,  // 0.05 = slow, 0.2 = fast
  rotationSpeed: 0.05,  // How fast it turns
}
```

### Camera Distance
```javascript
camera: {
  followDistance: 8,  // How far camera follows (5-15)
}
```

### Environment
```javascript
environment: {
  grassPatches: 100,  // More patches = denser grass
  trees: 20,          // Number of trees on globe
  clouds: 15,         // Floating clouds
}
```

## Tips:

- **Small radius (5-8)**: Creates a "tiny planet" effect, great for close-up exploration
- **Medium radius (10-15)**: Balanced feel, turtle can see multiple projects
- **Large radius (20-30)**: More realistic planet, less curvature visible

The app will hot-reload when you save changes! 🔥

## Troubleshooting:

**Turtle falls through globe?**
- The turtle position adjusts automatically, but if issues occur, the turtle spawn position uses the radius value

**Projects floating?**
- Projects are positioned on the globe surface using the radius, they should adjust automatically

**Performance issues?**
- Reduce `grassPatches`, `trees`, and `clouds` in config.js
