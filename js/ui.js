// ===== ui.js (Pessoa 4) =====
// Painel lil-gui, clique nos planetas (raycasting), foco da câmera.
// Contrato: criarUI(estado, contexto) retorna { atualizar(dt)? }
//   estado:   { velocidade, pausado, mostrarOrbitas }
//   contexto: { scene, camera, controls, renderer, sistema }
import GUI from 'https://cdn.jsdelivr.net/npm/lil-gui@0.19/+esm';
// Para funcionar offline (depois de rodar `node baixar-libs.mjs`), troque a linha
// acima por esta:
//   import GUI from '../libs/three/examples/jsm/libs/lil-gui.module.min.js';

export function criarUI(estado, contexto) {
  const gui = new GUI({ title: 'Controles' });
  gui.add(estado, 'velocidade', 0, 10, 0.1).name('Velocidade');
  gui.add(estado, 'pausado').name('Pausar');
  gui.add(estado, 'mostrarOrbitas').name('Mostrar órbitas');

  // TODO (Pessoa 4): raycasting (clique no planeta) + painel #info + foco da câmera

  return {
    atualizar(dt) {},
  };
}
