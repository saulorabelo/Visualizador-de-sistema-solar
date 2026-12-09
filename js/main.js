// ===== main.js (Pessoa 1) =====
// Cena, câmera, renderer, loop de animação e integração dos módulos.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import Stats from 'three/addons/libs/stats.module.js';
import { criarSistema } from './planets.js';
import { criarSol, criarEstrelas, criarAtmosfera, criarHaloSol } from './shaders.js';
import { criarUI } from './ui.js';

// Estado compartilhado entre todos os módulos
const estado = {
  velocidade: 1,
  pausado: false,
  mostrarOrbitas: true,
};

// --- Cena e câmera ---
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100000);
camera.position.set(0, 80, 160);

// --- Renderer ---
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

// --- Controles de câmera ---
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

// --- Medidor de FPS (útil para a seção de Resultados do artigo) ---
const stats = new Stats();
document.body.appendChild(stats.dom);

// --- Iluminação ---
// Se os planetas distantes ficarem escuros, aumente a intensidade da luz do Sol.
scene.add(new THREE.AmbientLight(0xffffff, 0.15));
scene.add(new THREE.PointLight(0xffffff, 3000, 0));

// --- Objetos da cena (cada módulo é de uma pessoa) ---
const sol = criarSol();
sol.add(criarHaloSol(10.4));
scene.add(sol);          // shaders.js  (Pessoa 3)
scene.add(criarEstrelas(30000)); // shaders.js  (Pessoa 3)
const sistema = criarSistema(scene); 
const terra = sistema.planetas.find((planeta) => planeta.nome === 'Terra');

if (terra) {
  terra.mesh.add(criarAtmosfera(terra.mesh.userData.raio));
}                                       // planets.js (Pessoa 2)
const ui = criarUI(estado, { scene, camera, controls, renderer, sistema }); // ui.js     (Pessoa 4)

// --- Loop de animação ---
const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const dt = clock.getDelta(); // tempo desde o último frame: animações independem do FPS
if (!estado.pausado) {
  sol.material.uniforms.uTime.value += dt;
}
  if (!estado.pausado) sistema.atualizar(dt, estado.velocidade);
  ui.atualizar?.(dt);

  controls.update();
  renderer.render(scene, camera);
  stats.update();
}
animate();

// --- Redimensionamento da janela ---
addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
