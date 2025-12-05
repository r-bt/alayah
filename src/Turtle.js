import * as THREE from 'three';
import { GLTFLoader } from 'three-stdlib';

export class Turtle {
  constructor(scene, modelPath = null) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.velocity = new THREE.Vector3();
    this.speed = 0.1;
    this.rotationSpeed = 0.05;
    this.modelPath = modelPath;
    this.isLoaded = false;
    
    // Create turtle group
    this.turtleGroup = new THREE.Group();
    this.group.add(this.turtleGroup);
    
    if (modelPath) {
      this.loadModel(modelPath);
    } else {
      this.createTurtle();
    }
    this.scene.add(this.group);
  }

  async loadModel(path) {
    const loader = new GLTFLoader();
    try {
      const gltf = await loader.loadAsync(path);
      const model = gltf.scene;
      
      // Scale and position the model appropriately
      model.scale.set(1, 1, 1); // Adjust scale as needed
      
      // Enable shadows
      model.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });
      
      this.group.add(model);
      this.model = model;
      this.isLoaded = true;
      console.log('Turtle model loaded successfully!');
    } catch (error) {
      console.warn('Failed to load turtle model, using procedural turtle:', error);
      this.createTurtle();
    }
  }


  createTurtle() {
    // Turtle body (shell)
    const shellGeometry = new THREE.SphereGeometry(0.5, 16, 16);
    shellGeometry.scale(1, 0.6, 1.2);
    const shellMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x2d5016,
      roughness: 0.7,
      metalness: 0.3
    });
    const shell = new THREE.Mesh(shellGeometry, shellMaterial);
    shell.position.y = 0.3;
    shell.castShadow = true;
    this.turtleGroup.add(shell);

    // Shell pattern
    const patternGeometry = new THREE.SphereGeometry(0.52, 12, 12);
    patternGeometry.scale(1, 0.6, 1.2);
    const patternMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x3d6d1f,
      roughness: 0.8
    });
    const pattern = new THREE.Mesh(patternGeometry, patternMaterial);
    pattern.position.y = 0.35;
    pattern.castShadow = true;
    this.turtleGroup.add(pattern);

    // Head
    const headGeometry = new THREE.SphereGeometry(0.25, 16, 16);
    headGeometry.scale(0.8, 0.8, 1.2);
    const headMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x4a7c1f,
      roughness: 0.6
    });
    const head = new THREE.Mesh(headGeometry, headMaterial);
    head.position.set(0, 0.2, 0.7);
    head.castShadow = true;
    this.turtleGroup.add(head);
    this.head = head;

    // Eyes
    const eyeGeometry = new THREE.SphereGeometry(0.08, 8, 8);
    const eyeMaterial = new THREE.MeshStandardMaterial({ color: 0x000000 });
    
    const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    leftEye.position.set(-0.12, 0.25, 0.85);
    this.turtleGroup.add(leftEye);
    
    const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    rightEye.position.set(0.12, 0.25, 0.85);
    this.turtleGroup.add(rightEye);

    // Legs
    const legGeometry = new THREE.CylinderGeometry(0.1, 0.12, 0.3, 8);
    const legMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x4a7c1f,
      roughness: 0.6
    });

    const positions = [
      { x: -0.35, z: 0.3 },  // Front left
      { x: 0.35, z: 0.3 },   // Front right
      { x: -0.35, z: -0.3 }, // Back left
      { x: 0.35, z: -0.3 }   // Back right
    ];

    this.legs = [];
    positions.forEach(pos => {
      const leg = new THREE.Mesh(legGeometry, legMaterial);
      leg.position.set(pos.x, 0.05, pos.z);
      leg.castShadow = true;
      this.turtleGroup.add(leg);
      this.legs.push(leg);
    });

    // Tail
    const tailGeometry = new THREE.ConeGeometry(0.08, 0.3, 8);
    const tailMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x4a7c1f,
      roughness: 0.6
    });
    const tail = new THREE.Mesh(tailGeometry, tailMaterial);
    tail.position.set(0, 0.15, -0.6);
    tail.rotation.x = Math.PI / 2;
    tail.castShadow = true;
    this.turtleGroup.add(tail);

    // Set initial position
    this.group.position.y = 0;
  }

  update(keys, globeRadius = 10) {
    const moveSpeed = this.speed;
    let isMoving = false;
    let rotationDirection = 0;

    // Rotation with left/right keys
    if (keys['ArrowLeft']) {
      rotationDirection = 1;
    }
    if (keys['ArrowRight']) {
      rotationDirection = -1;
    }

    // Movement with arrow keys
    if (keys['ArrowUp']) {
      isMoving = true;
      this.velocity.z = -moveSpeed;
    } else if (keys['ArrowDown']) {
      isMoving = true;
      this.velocity.z = moveSpeed;
    } else {
      this.velocity.z = 0;
    }

    // Apply velocity and move along globe surface
    if (isMoving || rotationDirection !== 0) {
      // Get current position and normal
      const currentPos = this.group.position.clone();
      const up = currentPos.clone().normalize();
      
      // Apply rotation around the up vector FIRST
      if (rotationDirection !== 0) {
        const rotationAxis = up;
        const rotationAngle = rotationDirection * this.rotationSpeed;
        const rotationQuat = new THREE.Quaternion().setFromAxisAngle(rotationAxis, rotationAngle);
        this.group.quaternion.premultiply(rotationQuat);
      }
      
      // Get the current forward direction AFTER rotation (tangent to sphere)
      const currentForward = new THREE.Vector3(0, 0, -1);
      currentForward.applyQuaternion(this.group.quaternion);
      
      // Get right vector (cross product of up and forward)
      const right = new THREE.Vector3().crossVectors(up, currentForward).normalize();
      
      // Recalculate forward to ensure it's perpendicular to up
      const forward = new THREE.Vector3().crossVectors(right, up).normalize();
      
      // Move forward/backward if keys pressed
      if (isMoving) {
        // Move along the forward direction
        const moveDir = forward.multiplyScalar(this.velocity.z);
        const newPos = currentPos.add(moveDir);
        
        // Normalize to keep on sphere surface
        newPos.normalize().multiplyScalar(globeRadius + 0.5);
        this.group.position.copy(newPos);
        
        // Update orientation to match new position while preserving heading
        const newUp = newPos.clone().normalize();
        
        // Calculate the rotation needed to align the turtle with the new surface
        const oldUp = up;
        const rotationToNewSurface = new THREE.Quaternion().setFromUnitVectors(oldUp, newUp);
        
        // Apply this rotation to the current quaternion to maintain heading
        this.group.quaternion.premultiply(rotationToNewSurface);
        
        // Animate legs when moving
        this.animateLegs();
        
        // Bob head slightly
        if (this.head) {
          this.head.position.y = 0.2 + Math.sin(Date.now() * 0.01) * 0.05;
        }
      }
    }
  }

  animateLegs() {
    const time = Date.now() * 0.01;
    this.legs.forEach((leg, index) => {
      const offset = index * Math.PI / 2;
      leg.rotation.x = Math.sin(time + offset) * 0.3;
    });
  }

  getPosition() {
    return this.group.position.clone();
  }

  setPosition(x, y, z) {
    this.group.position.set(x, y, z);
  }
}
