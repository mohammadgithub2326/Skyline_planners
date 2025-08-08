import * as THREE from 'three';

// Scene setup
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Bottom line
const lineMaterial = new THREE.LineBasicMaterial({ color: 0x222222 });
const lineGeometry = new THREE.BufferGeometry().setFromPoints([
  new THREE.Vector3(-2, 0, 0),
  new THREE.Vector3(2, 0, 0)
]);
const line = new THREE.Line(lineGeometry, lineMaterial);
scene.add(line);

// Building parameters
const buildingWidth = 0.5;
const buildingDepth = 0.5;
const buildingHeights = [2, 3, 1.5]; // Different heights for variety
const buildingColors = [0x156289, 0x2274A5, 0x17BEBB];
const buildings = [];

// Create buildings
for (let i = 0; i < 3; i++) {
  const geometry = new THREE.BoxGeometry(buildingWidth, 0.01, buildingDepth); // Start with minimal height
  const material = new THREE.MeshPhongMaterial({ color: buildingColors[i] });
  const building = new THREE.Mesh(geometry, material);
  building.position.x = (i - 1) * 1.2; // Spread buildings along X
  building.position.y = 0.01 / 2; // Start at bottom line
  scene.add(building);
  buildings.push({ mesh: building, targetHeight: buildingHeights[i] });
}

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
scene.add(ambientLight);
const dirLight = new THREE.DirectionalLight(0xffffff, 0.6);
dirLight.position.set(5, 10, 7.5);
scene.add(dirLight);

camera.position.set(0, 2, 7);
camera.lookAt(0, 1, 0);

// Animation loop
function animate() {
  requestAnimationFrame(animate);

  // Animate buildings growing up
  buildings.forEach(({ mesh, targetHeight }) => {
    if (mesh.scale.y < targetHeight) {
      mesh.scale.y += 0.03;
      if (mesh.scale.y > targetHeight) mesh.scale.y = targetHeight;
      mesh.position.y = (mesh.scale.y * 1) / 2; // Keep base at y=0
    }
  });

  renderer.render(scene, camera);
}

animate();

// Responsive resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});