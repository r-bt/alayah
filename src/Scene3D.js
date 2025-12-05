import * as THREE from 'three';
import { Turtle } from './Turtle';
import { Project } from './Project';
import { config } from './config';
import { worlds } from './worlds';

export class Scene3D {
  constructor(container, options = {}) {
    this.container = container;
    this.keys = {};
    this.projects = [];
    this.currentNearProject = null;
    
    // Configurable globe radius (default: 10)
    this.globeRadius = options.globeRadius || config.globe.radius;
    
    // World management
    this.currentWorld = this.getWorldFromURL() || 'main';
    this.worldData = worlds[this.currentWorld];
    
    this.init();
    this.createEnvironment();
    this.createProjects();
    this.setupEventListeners();
  }

  getWorldFromURL() {
    const params = new URLSearchParams(window.location.search);
    const worldParam = params.get('world');
    return worldParam && worlds[worldParam] ? worldParam : null;
  }

  setWorldInURL(worldKey) {
    const url = new URL(window.location);
    url.searchParams.set('world', worldKey);
    window.history.pushState({}, '', url);
  }

  init() {
    // Scene
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(this.worldData.backgroundColor);
    
    // Add stars background
    this.createStarfield();

    // Camera
    this.camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    this.camera.position.set(0, 8, 12);
    this.camera.lookAt(0, 0, 0);

    // Renderer
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(window.devicePixelRatio);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.container.appendChild(this.renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    this.scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 10, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    directionalLight.shadow.camera.near = 0.5;
    directionalLight.shadow.camera.far = 50;
    directionalLight.shadow.camera.left = -20;
    directionalLight.shadow.camera.right = 20;
    directionalLight.shadow.camera.top = 20;
    directionalLight.shadow.camera.bottom = -20;
    this.scene.add(directionalLight);

    // Create turtle with optional model path
    // To use your GLB model, uncomment and update the path:
    // this.turtle = new Turtle(this.scene, '/models/turtle.glb');
    this.turtle = new Turtle(this.scene);
    
    // Position turtle on top of globe
    const startTheta = Math.PI / 2; // On equator
    const startPhi = 0;
    const x = this.globeRadius * Math.sin(startTheta) * Math.cos(startPhi);
    const y = this.globeRadius * Math.cos(startTheta);
    const z = this.globeRadius * Math.sin(startTheta) * Math.sin(startPhi);
    this.turtle.setPosition(x, y, z);
    
    // Orient turtle to point away from center
    const normal = new THREE.Vector3(x, y, z).normalize();
    this.turtle.group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
  }

  createStarfield() {
    const starsGeometry = new THREE.BufferGeometry();
    const starsMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.7,
      transparent: true
    });

    const starsVertices = [];
    for (let i = 0; i < 10000; i++) {
      const x = (Math.random() - 0.5) * 2000;
      const y = (Math.random() - 0.5) * 2000;
      const z = (Math.random() - 0.5) * 2000;
      starsVertices.push(x, y, z);
    }

    starsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starsVertices, 3));
    const starField = new THREE.Points(starsGeometry, starsMaterial);
    this.scene.add(starField);
  }

  createGlobeTexture() {
    // Create a canvas for the globe texture
    const canvas = document.createElement('canvas');
    const size = 1024;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    
    // Create noise-based terrain
    const imageData = ctx.createImageData(size, size);
    const data = imageData.data;
    
    // Simple Perlin-like noise for terrain variation
    const noise = (x, y, scale) => {
      let value = 0;
      let frequency = 1;
      let amplitude = 1;
      let maxValue = 0;
      
      for (let i = 0; i < 4; i++) {
        value += amplitude * (Math.sin(x * frequency * scale) * Math.cos(y * frequency * scale));
        maxValue += amplitude;
        amplitude *= 0.5;
        frequency *= 2;
      }
      
      return value / maxValue;
    };
    
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const i = (y * size + x) * 4;
        
        // Generate noise value
        const nx = x / size;
        const ny = y / size;
        const noiseValue = noise(nx * Math.PI * 2, ny * Math.PI, 0.02) + 
                          noise(nx * Math.PI * 4, ny * Math.PI * 2, 0.01) * 0.5;
        
        // All terrain - use world-specific colors based on elevation
        const elevation = (noiseValue + 1) / 2; // Normalize to 0-1
        const colors = this.worldData.globeColors;
        
        if (elevation < 0.3) {
          // Low areas
          data[i] = colors.low.r + elevation * 50;
          data[i + 1] = colors.low.g + elevation * 30;
          data[i + 2] = colors.low.b;
        } else if (elevation < 0.6) {
          // Mid elevation
          data[i] = colors.mid.r + elevation * 30;
          data[i + 1] = colors.mid.g;
          data[i + 2] = colors.mid.b;
        } else {
          // High peaks
          const mountainHeight = (elevation - 0.6) / 0.4;
          data[i] = colors.high.r + mountainHeight * 30;
          data[i + 1] = colors.high.g + mountainHeight * 30;
          data[i + 2] = colors.high.b + mountainHeight * 30;
        }
        data[i + 3] = 255; // Alpha
      }
    }
    
    ctx.putImageData(imageData, 0, 0);
    
    // Create Three.js texture from canvas
    this.globeTexture = new THREE.CanvasTexture(canvas);
    this.globeTexture.needsUpdate = true;
  }


  createEnvironment() {
    // Create Globe with simple texture
    const globeGeometry = new THREE.SphereGeometry(this.globeRadius, 64, 64);
    
    // Create simple terrain texture
    this.createGlobeTexture();
    
    // Create material with the texture
    const globeMaterial = new THREE.MeshStandardMaterial({ 
      map: this.globeTexture,
      roughness: 0.8,
      metalness: 0.2
    });
    
    this.globe = new THREE.Mesh(globeGeometry, globeMaterial);
    this.globe.receiveShadow = true;
    this.globe.castShadow = true;
    this.scene.add(this.globe);

    // Add texture variation to the globe surface
    this.addGlobeDetails();

    // Add atmosphere glow
    const atmosphereGeometry = new THREE.SphereGeometry(this.globeRadius + 0.5, 64, 64);
    const atmosphereMaterial = new THREE.MeshBasicMaterial({
      color: 0x87ceeb,
      transparent: true,
      opacity: 0.2,
      side: THREE.BackSide
    });
    const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
    this.scene.add(atmosphere);

    // Add some floating clouds around the globe
    this.createClouds();
  }

  addGlobeDetails() {
    // Add grass patches as small spheres on the surface
    for (let i = 0; i < 100; i++) {
      const phi = Math.random() * Math.PI * 2;
      const theta = Math.random() * Math.PI;
      
      const patchGeometry = new THREE.SphereGeometry(0.3 + Math.random() * 0.3, 8, 8);
      const patchMaterial = new THREE.MeshStandardMaterial({ 
        color: new THREE.Color().setHSL(0.25 + Math.random() * 0.1, 0.7, 0.25 + Math.random() * 0.2)
      });
      const patch = new THREE.Mesh(patchGeometry, patchMaterial);
      
      // Position on sphere surface
      const x = this.globeRadius * Math.sin(theta) * Math.cos(phi);
      const y = this.globeRadius * Math.cos(theta);
      const z = this.globeRadius * Math.sin(theta) * Math.sin(phi);
      
      patch.position.set(x, y, z);
      patch.scale.set(1, 1, 0.5);
      
      // Orient towards center
      patch.lookAt(0, 0, 0);
      
      this.globe.add(patch);
    }

    // Add trees around the globe
    for (let i = 0; i < 20; i++) {
      const phi = Math.random() * Math.PI * 2;
      const theta = Math.random() * Math.PI;
      
      const treeGroup = new THREE.Group();
      
      // Tree trunk
      const trunkGeometry = new THREE.CylinderGeometry(0.15, 0.2, 1, 8);
      const trunkMaterial = new THREE.MeshStandardMaterial({ color: 0x6b4423 });
      const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
      trunk.position.y = 0.5;
      trunk.castShadow = true;
      treeGroup.add(trunk);

      // Tree foliage
      const foliageGeometry = new THREE.SphereGeometry(0.7, 8, 8);
      const foliageMaterial = new THREE.MeshStandardMaterial({ color: 0x228b22 });
      const foliage = new THREE.Mesh(foliageGeometry, foliageMaterial);
      foliage.position.y = 1.2;
      foliage.castShadow = true;
      treeGroup.add(foliage);
      
      // Position tree on sphere surface
      const x = this.globeRadius * Math.sin(theta) * Math.cos(phi);
      const y = this.globeRadius * Math.cos(theta);
      const z = this.globeRadius * Math.sin(theta) * Math.sin(phi);
      
      treeGroup.position.set(x, y, z);
      
      // Orient tree to point away from center
      const normal = new THREE.Vector3(x, y, z).normalize();
      treeGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
      
      this.globe.add(treeGroup);
    }
  }

  createClouds() {
    for (let i = 0; i < 15; i++) {
      const phi = Math.random() * Math.PI * 2;
      const theta = Math.random() * Math.PI;
      const cloudRadius = this.globeRadius + 2 + Math.random() * 2;
      
      const cloudGeometry = new THREE.SphereGeometry(0.5 + Math.random() * 0.5, 8, 8);
      const cloudMaterial = new THREE.MeshBasicMaterial({ 
        color: 0xffffff,
        transparent: true,
        opacity: 0.6
      });
      const cloud = new THREE.Mesh(cloudGeometry, cloudMaterial);
      
      const x = cloudRadius * Math.sin(theta) * Math.cos(phi);
      const y = cloudRadius * Math.cos(theta);
      const z = cloudRadius * Math.sin(theta) * Math.sin(phi);
      
      cloud.position.set(x, y, z);
      this.scene.add(cloud);
    }
  }

  createProjects() {
    // Use portals from current world
    const portalsData = this.worldData.portals;

    portalsData.forEach(data => {
      // Convert spherical to Cartesian coordinates
      const x = this.globeRadius * Math.sin(data.theta) * Math.cos(data.phi);
      const y = this.globeRadius * Math.cos(data.theta);
      const z = this.globeRadius * Math.sin(data.theta) * Math.sin(data.phi);
      
      const position = new THREE.Vector3(x, y, z);
      const project = new Project(this.scene, position, data);
      
      // Orient project to face outward from globe
      const normal = position.clone().normalize();
      project.group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
      
      // Parent to globe so it rotates with it
      this.globe.add(project.group);
      
      this.projects.push(project);
    });
  }

  setupEventListeners() {
    // Keyboard controls
    window.addEventListener('keydown', (e) => {
      this.keys[e.key] = true;
      // Prevent arrow key scrolling
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
      }
      
      // Portal entry with 'E' key
      if (e.key === 'e' || e.key === 'E') {
        this.tryEnterPortal();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.key] = false;
    });

    // Window resize
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  checkProjectProximity() {
    const turtlePos = this.turtle.getPosition();
    let nearProject = null;

    for (const project of this.projects) {
      if (project.isNear(turtlePos)) {
        nearProject = project;
        break;
      }
    }

    // Update UI if proximity changed
    if (nearProject !== this.currentNearProject) {
      this.currentNearProject = nearProject;
      this.updateProjectInfo(nearProject);
    }
  }

  updateProjectInfo(project) {
    const infoDiv = document.getElementById('project-info');
    
    if (project) {
      const info = project.getInfo();
      const portalText = info.targetWorld ? '<p><strong>Press E to Enter Portal</strong></p>' : '';
      infoDiv.innerHTML = `
        <h3>${info.name}</h3>
        <p>${info.description}</p>
        <p><strong>Technologies:</strong> ${info.tech}</p>
        ${portalText}
      `;
      infoDiv.classList.remove('hidden');
    } else {
      infoDiv.classList.add('hidden');
    }
  }

  tryEnterPortal() {
    if (this.currentNearProject) {
      const portalData = this.currentNearProject.getInfo();
      if (portalData.targetWorld) {
        this.enterPortal(portalData.targetWorld);
      }
    }
  }

  enterPortal(targetWorld) {
    if (!worlds[targetWorld]) {
      console.error('World not found:', targetWorld);
      return;
    }
    
    // Update URL
    this.setWorldInURL(targetWorld);
    
    // Transition to new world without reloading
    this.transitionToWorld(targetWorld);
  }

  transitionToWorld(targetWorld) {
    // Store turtle position
    const turtlePos = this.turtle.getPosition();
    
    // Update current world
    this.currentWorld = targetWorld;
    this.worldData = worlds[targetWorld];
    
    // Clear old projects
    this.projects.forEach(project => {
      this.scene.remove(project.group);
    });
    this.projects = [];
    
    // Remove old globe
    if (this.globe) {
      this.scene.remove(this.globe);
    }
    
    // Update background color
    this.scene.background = new THREE.Color(this.worldData.backgroundColor);
    
    // Recreate environment with new world colors
    this.createEnvironment();
    
    // Recreate portals for new world
    this.createProjects();
    
    // Reposition turtle on new globe (same relative position)
    const normalized = turtlePos.clone().normalize();
    const newPos = normalized.multiplyScalar(this.globeRadius);
    this.turtle.setPosition(newPos.x, newPos.y, newPos.z);
    
    // Reorient turtle
    const normal = new THREE.Vector3(newPos.x, newPos.y, newPos.z).normalize();
    this.turtle.group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
    
    // Update world info display
    this.updateWorldInfo();
  }

  updateWorldInfo() {
    const worldInfoDiv = document.getElementById('world-info');
    if (worldInfoDiv) {
      worldInfoDiv.textContent = this.worldData.name;
    }
  }

  updateCamera() {
    // Camera follows turtle from behind, looking in the same direction
    // Globe always stays at bottom of screen
    const turtlePos = this.turtle.getPosition();
    
    // Get the turtle's forward direction (where it's facing)
    const turtleForward = new THREE.Vector3(0, 0, -1);
    turtleForward.applyQuaternion(this.turtle.group.quaternion);
    
    // Get the up direction (normal from globe center - points away from globe)
    const up = turtlePos.clone().normalize();
    
    // Get right vector (perpendicular to both forward and up)
    const right = new THREE.Vector3().crossVectors(turtleForward, up).normalize();
    
    // Recalculate forward to ensure it's perpendicular to up (tangent to globe)
    const adjustedForward = new THREE.Vector3().crossVectors(up, right).normalize();
    
    // Position camera behind the turtle (using config values)
    const cameraDistance = config.camera.followDistance;
    const cameraHeight = config.camera.height;
    
    // Camera position: BEHIND turtle (negative forward direction) + height above
    const behindOffset = adjustedForward.clone().multiplyScalar(cameraDistance); // Changed from -cameraDistance
    const heightOffset = up.clone().multiplyScalar(cameraHeight);
    const targetPos = turtlePos.clone().add(behindOffset).add(heightOffset);
    
    // Smooth camera movement
    this.camera.position.lerp(targetPos, config.camera.smoothing);
    
    // Make camera look forward in the same direction as turtle (toward where turtle is going)
    // The camera should look at a point ahead of the turtle in the forward direction
    const lookAtPoint = turtlePos.clone().add(adjustedForward.multiplyScalar(-5)); // Changed to negative
    
    // Set camera orientation to keep up direction pointing away from globe
    this.camera.up.copy(up);
    this.camera.lookAt(lookAtPoint);
    
    // Don't rotate the globe - keep it stationary
    // (Removed globe rotation)
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    // Update turtle with globe radius
    this.turtle.update(this.keys, this.globeRadius);

    // Update projects
    this.projects.forEach(project => project.update());

    // Check if turtle is near any project
    this.checkProjectProximity();

    // Update camera to follow turtle
    this.updateCamera();

    // Render scene
    this.renderer.render(this.scene, this.camera);
  }

  start() {
    this.updateWorldInfo();
    this.animate();
  }
}
