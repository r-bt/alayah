import * as THREE from 'three';

export class Project {
  constructor(scene, position, info) {
    this.scene = scene;
    this.position = position;
    this.info = info;
    this.group = new THREE.Group();
    this.createProject();
    this.group.position.copy(position);
    this.scene.add(this.group);
  }

  createProject() {
    // Portal base platform
    const baseGeometry = new THREE.CylinderGeometry(1.2, 1.5, 0.2, 8);
    const baseMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x222222,
      metalness: 0.8,
      roughness: 0.3
    });
    const base = new THREE.Mesh(baseGeometry, baseMaterial);
    base.position.y = 0.1;
    base.castShadow = true;
    base.receiveShadow = true;
    this.group.add(base);

    // Portal frame (ring)
    const frameGeometry = new THREE.TorusGeometry(1, 0.15, 16, 32);
    const frameMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x333333,
      metalness: 0.9,
      roughness: 0.2,
      emissive: this.info.color || 0x667eea,
      emissiveIntensity: 0.3
    });
    const frame = new THREE.Mesh(frameGeometry, frameMaterial);
    frame.position.y = 1.5;
    frame.rotation.x = Math.PI / 2;
    frame.castShadow = true;
    this.group.add(frame);
    this.frame = frame;

    // Portal surface (swirling energy)
    const portalGeometry = new THREE.CircleGeometry(1, 32);
    const portalMaterial = new THREE.MeshStandardMaterial({ 
      color: this.info.color || 0x667eea,
      metalness: 0.3,
      roughness: 0.7,
      emissive: this.info.color || 0x667eea,
      emissiveIntensity: 0.6,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.8
    });
    const portal = new THREE.Mesh(portalGeometry, portalMaterial);
    portal.position.y = 1.5;
    this.group.add(portal);
    this.portal = portal;

    // Add swirling particles inside portal
    this.createPortalParticles();

    // Outer glow rings
    for (let i = 0; i < 3; i++) {
      const ringGeometry = new THREE.TorusGeometry(1.2 + i * 0.2, 0.03, 8, 32);
      const ringMaterial = new THREE.MeshStandardMaterial({ 
        color: this.info.color || 0x667eea,
        emissive: this.info.color || 0x667eea,
        emissiveIntensity: 0.5 - i * 0.15,
        transparent: true,
        opacity: 0.6 - i * 0.15
      });
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.position.y = 1.5;
      ring.rotation.x = Math.PI / 2;
      this.group.add(ring);
      if (i === 0) this.ring = ring;
    }

    // Add text label
    this.createLabel();
  }

  createPortalParticles() {
    const particleCount = 50;
    const positions = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 0.8;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = 0;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    const particleMaterial = new THREE.PointsMaterial({
      color: this.info.color || 0x667eea,
      size: 0.05,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    });
    
    this.particles = new THREE.Points(particleGeometry, particleMaterial);
    this.particles.position.y = 1.5;
    this.group.add(this.particles);
  }

  createLabel() {
    // Create a sprite for text label
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 64;
    const context = canvas.getContext('2d');
    
    // Background
    context.fillStyle = 'rgba(0, 0, 0, 0.7)';
    context.fillRect(0, 0, 256, 64);
    
    // Text
    context.fillStyle = 'white';
    context.font = 'bold 24px Arial';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(this.info.name, 128, 32);

    const texture = new THREE.CanvasTexture(canvas);
    const spriteMaterial = new THREE.SpriteMaterial({ map: texture });
    const sprite = new THREE.Sprite(spriteMaterial);
    sprite.scale.set(2, 0.5, 1);
    sprite.position.y = 2;
    this.group.add(sprite);
  }

  update() {
    // Rotate the portal frame
    if (this.frame) {
      this.frame.rotation.z += 0.005;
    }
    
    // Rotate portal surface slowly
    if (this.portal) {
      this.portal.rotation.z -= 0.01;
      // Pulse the portal
      const pulse = 0.8 + Math.sin(Date.now() * 0.003) * 0.2;
      this.portal.material.opacity = pulse;
      this.portal.material.emissiveIntensity = 0.4 + pulse * 0.4;
    }
    
    // Animate portal particles in a spiral
    if (this.particles) {
      const positions = this.particles.geometry.attributes.position.array;
      for (let i = 0; i < positions.length; i += 3) {
        const angle = Math.atan2(positions[i + 2], positions[i]);
        const radius = Math.sqrt(positions[i] * positions[i] + positions[i + 2] * positions[i + 2]);
        const newAngle = angle + 0.02;
        positions[i] = Math.cos(newAngle) * radius;
        positions[i + 2] = Math.sin(newAngle) * radius;
      }
      this.particles.geometry.attributes.position.needsUpdate = true;
      this.particles.rotation.z += 0.02;
    }

    // Pulse the outer rings
    if (this.ring) {
      this.ring.rotation.z += 0.005;
      const scale = 1 + Math.sin(Date.now() * 0.003) * 0.1;
      this.ring.scale.set(scale, scale, scale);
    }
  }

  isNear(position, threshold = 3) {
    // Get world position of the project group since it's parented to the globe
    const worldPos = new THREE.Vector3();
    this.group.getWorldPosition(worldPos);
    const distance = worldPos.distanceTo(position);
    return distance < threshold;
  }

  getInfo() {
    return this.info;
  }
}
