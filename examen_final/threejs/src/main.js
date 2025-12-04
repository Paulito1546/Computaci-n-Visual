import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// 1. Escena Básica
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x202020);

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true; // Habilitar sombras
document.body.appendChild(renderer.domElement);

// 2. Cámaras (Perspectiva 1 y Perspectiva 2)
let currentCamera;
const camera1 = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera1.position.set(0, 5, 10); // Vista superior/frontal

const camera2 = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera2.position.set(10, 2, 0); // Vista lateral
camera2.lookAt(0, 0, 0);

currentCamera = camera1; // Cámara activa inicial

// Controles (OrbitControls)
const controls = new OrbitControls(camera1, renderer.domElement);
controls.enableDamping = true;

// 3. Texturas e Iluminación
const textureLoader = new THREE.TextureLoader();
// Ajustamos ruta relativa: subimos un nivel (..) y entramos a textures
const woodTexture = textureLoader.load('../textures/wood.jpeg');
const stoneTexture = textureLoader.load('../textures/stone.jpg');

// Luces (2)
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(5, 10, 7);
dirLight.castShadow = true;
scene.add(dirLight);

// 4. Formas Geométricas (Composición)
const geometryCube = new THREE.BoxGeometry(2, 2, 2);
const materialCube = new THREE.MeshStandardMaterial({ map: woodTexture });
const cube = new THREE.Mesh(geometryCube, materialCube);
cube.position.set(-3, 2, 0);
cube.castShadow = true;
scene.add(cube);

const geometrySphere = new THREE.SphereGeometry(1.5, 32, 32);
const materialSphere = new THREE.MeshStandardMaterial({ map: stoneTexture, roughness: 0.2 });
const sphere = new THREE.Mesh(geometrySphere, materialSphere);
sphere.position.set(2, 1.5, 0);
sphere.castShadow = true;
scene.add(sphere);

const geometryTorus = new THREE.TorusKnotGeometry(0.8, 0.3, 100, 16);
const materialTorus = new THREE.MeshStandardMaterial({ color: 0x00ff00, wireframe: true });
const torus = new THREE.Mesh(geometryTorus, materialTorus);
torus.position.set(0, 3, -3);
scene.add(torus);

// Piso
const planeGeometry = new THREE.PlaneGeometry(20, 20);
const planeMaterial = new THREE.MeshStandardMaterial({ color: 0x555555, side: THREE.DoubleSide });
const plane = new THREE.Mesh(planeGeometry, planeMaterial);
plane.rotation.x = -Math.PI / 2;
plane.receiveShadow = true;
scene.add(plane);

// 5. Lógica de Cambio de Cámara
window.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'c') {
        if (currentCamera === camera1) {
            currentCamera = camera2;
            controls.object = camera2; // Actualizar controles para la nueva cámara
        } else {
            currentCamera = camera1;
            controls.object = camera1;
        }
        console.log("Cámara cambiada");
    }
});

// 6. Animación (Loop)
function animate() {
    requestAnimationFrame(animate);

    // Animación continua de formas
    cube.rotation.y += 0.01;
    cube.rotation.x += 0.005;
    
    torus.rotation.z -= 0.02;
    torus.position.y = 3 + Math.sin(Date.now() * 0.002); // Levitar

    controls.update(); // Necesario para damping
    renderer.render(scene, currentCamera);
}

// Resize handler
window.addEventListener('resize', () => {
    camera1.aspect = window.innerWidth / window.innerHeight;
    camera1.updateProjectionMatrix();
    camera2.aspect = window.innerWidth / window.innerHeight;
    camera2.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();
