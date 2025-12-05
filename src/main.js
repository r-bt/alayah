import './style.css';
import { Scene3D } from './Scene3D';
import { config } from './config';

let scene3D = null;

// Start button handler
document.getElementById('start-btn').addEventListener('click', () => {
  // Hide instructions
  document.getElementById('instructions').classList.add('hidden');
  
  // Add controls hint
  const controlsHint = document.createElement('div');
  controlsHint.className = 'controls-hint';
  controlsHint.innerHTML = `
    <p><strong>Controls:</strong></p>
    <p>↑ Move Forward</p>
    <p>↓ Move Backward</p>
    <p>← Turn Left</p>
    <p>→ Turn Right</p>
  `;
  document.getElementById('app').appendChild(controlsHint);
  
  // Initialize and start the 3D scene with config
  const container = document.getElementById('app');
  
  // Pass configuration options
  // You can edit values in src/config.js or override them here:
  const options = {
    globeRadius: config.globe.radius  // Uses value from config.js
  };
  
  scene3D = new Scene3D(container, options);
  scene3D.start();
});

