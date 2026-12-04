// ===== shaders.js (Pessoa 3) =====
// Sol com shader, atmosfera da Terra (Fresnel) e campo de estrelas.
// Contrato: cada função retorna um objeto 3D pronto para scene.add()
import * as THREE from 'three';

export function criarSol() {
  // TODO (Pessoa 3): trocar por ShaderMaterial com ruído animado (uTime)
  return new THREE.Mesh(
    new THREE.SphereGeometry(10, 64, 64),
    new THREE.MeshBasicMaterial({ color: 0xffcc33 })
  );
}

export function criarAtmosfera(raio) {
  // TODO (Pessoa 3): esfera um pouco maior com brilho Fresnel
  return new THREE.Group();
}

export function criarEstrelas(qtd) {
  // TODO (Pessoa 3): THREE.Points com posições aleatórias
  return new THREE.Group();
}
