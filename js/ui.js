// ===== ui.js (Pessoa 4) =====
// Painel lil-gui, clique nos planetas (raycasting), foco/acompanhamento da câmera e painel #info.
// Contrato: criarUI(estado, contexto) retorna { atualizar(dt) }
import * as THREE from 'three';
import GUI from 'https://cdn.jsdelivr.net/npm/lil-gui@0.19/+esm';
// Caso rode 100% offline com libs locais baixadas, use:
// import { GUI } from 'three/addons/libs/lil-gui.module.min.js';

const POSICAO_CAMERA_INICIAL = new THREE.Vector3(0, 80, 160);
const ALVO_CAMERA_INICIAL = new THREE.Vector3(0, 0, 0);

const INFO_SOL = {
  nome: 'Sol',
  raio: 10,
  info: {
    tipo: 'Estrela (Anã Amarela - G2V)',
    diametro: '1.392.700 km',
    distanciaSol: '0 km (Centro do Sistema)',
    periodoOrbital: '~230 milhões de anos (Galáxia)',
    descricao: 'Estrela central do Sistema Solar; concentra 99,86% de toda a massa do sistema.'
  }
};

export function criarUI(estado, contexto) {
  const { scene, camera, controls, renderer, sistema } = contexto;
  const painelInfo = document.getElementById('info');

  // Localiza a malha do Sol na cena sem precisar alterar main.js ou shaders.js
  const meshSol = scene.children.find(
    (obj) => obj.isMesh && obj.geometry?.parameters?.radius === 10
  );
  if (meshSol) {
    meshSol.name = 'Sol';
    meshSol.userData = { ...INFO_SOL };
  }

  // Lista de malhas clicáveis (Sol + 8 planetas + Lua)
  const astros = [];
  if (meshSol) {
    astros.push({ nome: 'Sol', mesh: meshSol, raio: INFO_SOL.raio, info: INFO_SOL.info });
  }
  sistema.planetas.forEach((p) => {
    astros.push({
      nome: p.nome,
      mesh: p.mesh,
      raio: p.mesh.userData?.raio || 2,
      info: p.info || p.mesh.userData?.info
    });
  });

  const malhasClicaveis = astros.map((a) => a.mesh);

  // Estado interno da seleção e câmera
  let astroSelecionado = null;
  let ultimaPosicaoAstro = new THREE.Vector3();
  let animandoFoco = false;
  let resetandoCamera = false;

  // --- 1. Painel de Controles (lil-gui) ---
  const gui = new GUI({ title: 'Controles do Sistema' });

  gui.add(estado, 'velocidade', 0, 10, 0.1).name('Velocidade');
  gui.add(estado, 'pausado').name('Pausar');
  gui
    .add(estado, 'mostrarOrbitas')
    .name('Mostrar órbitas')
    .onChange((visivel) => {
      sistema.setMostrarOrbitas(visivel);
    });

  const opcoesFoco = {
    astro: 'Visão Geral',
    resetar: () => limparSelecao(true)
  };

  const nomesAstros = ['Visão Geral', ...astros.map((a) => a.nome)];
  const controladorFoco = gui
    .add(opcoesFoco, 'astro', nomesAstros)
    .name('Focar astro')
    .onChange((nomeEscolhido) => {
      if (nomeEscolhido === 'Visão Geral') {
        limparSelecao(true);
        return;
      }
      const encontrado = astros.find((a) => a.nome === nomeEscolhido);
      if (encontrado) selecionarAstro(encontrado);
    });

  gui.add(opcoesFoco, 'resetar').name('Resetar câmera');

  // --- 2. Painel de Informações (#info) ---
  function renderizarPainelInfo(astro) {
    if (!painelInfo || !astro?.info) return;

    const { tipo, diametro, distanciaSol, periodoOrbital, descricao } = astro.info;

    painelInfo.innerHTML = `
      <div class="info-header">
        <div>
          <span class="info-badge">${tipo}</span>
          <h2>${astro.nome}</h2>
        </div>
        <button id="btn-fechar-info" type="button" title="Fechar (Esc)" aria-label="Fechar painel">&times;</button>
      </div>
      <p class="info-descricao">${descricao}</p>
      <ul class="info-lista">
        <li><span>Diâmetro</span><strong>${diametro}</strong></li>
        <li><span>Distância</span><strong>${distanciaSol}</strong></li>
        <li><span>Período orbital</span><strong>${periodoOrbital}</strong></li>
      </ul>
      <div class="info-footer">
        <button id="btn-visao-geral" type="button">Voltar à visão geral</button>
      </div>
    `;

    painelInfo.classList.remove('hidden');

    document.getElementById('btn-fechar-info')?.addEventListener('click', () => {
      limparSelecao(false);
    });

    document.getElementById('btn-visao-geral')?.addEventListener('click', () => {
      limparSelecao(true);
    });
  }

  function selecionarAstro(astro) {
    astroSelecionado = astro;
    resetandoCamera = false;
    animandoFoco = true;

    astro.mesh.getWorldPosition(ultimaPosicaoAstro);

    if (opcoesFoco.astro !== astro.nome) {
      opcoesFoco.astro = astro.nome;
      controladorFoco.updateDisplay();
    }

    renderizarPainelInfo(astro);
  }

  function limparSelecao(voltarCamera = false) {
    astroSelecionado = null;
    animandoFoco = false;
    resetandoCamera = voltarCamera;

    if (opcoesFoco.astro !== 'Visão Geral') {
      opcoesFoco.astro = 'Visão Geral';
      controladorFoco.updateDisplay();
    }

    if (painelInfo) {
      painelInfo.classList.add('hidden');
    }
  }

  // --- 3. Raycasting (Clique e Hover) ---
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();
  let ponteiroInicio = { x: 0, y: 0 };

  function atualizarCoordenadasMouse(evento) {
    const rect = renderer.domElement.getBoundingClientRect();
    mouse.x = ((evento.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((evento.clientY - rect.top) / rect.height) * 2 + 1;
  }

  renderer.domElement.addEventListener('pointerdown', (evento) => {
    ponteiroInicio = { x: evento.clientX, y: evento.clientY };
  });

  renderer.domElement.addEventListener('pointermove', (evento) => {
    atualizarCoordenadasMouse(evento);
    raycaster.setFromCamera(mouse, camera);
    const intersecoes = raycaster.intersectObjects(malhasClicaveis, false);
    renderer.domElement.style.cursor = intersecoes.length > 0 ? 'pointer' : 'grab';
  });

  renderer.domElement.addEventListener('pointerup', (evento) => {
    const distanciaArraste = Math.hypot(
      evento.clientX - ponteiroInicio.x,
      evento.clientY - ponteiroInicio.y
    );

    // Ignora se o usuário estava apenas rotacionando a câmera
    if (distanciaArraste > 5) return;

    atualizarCoordenadasMouse(evento);
    raycaster.setFromCamera(mouse, camera);
    const intersecoes = raycaster.intersectObjects(malhasClicaveis, false);

    if (intersecoes.length > 0) {
      const malhaClicada = intersecoes[0].object;
      const astro = astros.find((a) => a.mesh === malhaClicada);
      if (astro) selecionarAstro(astro);
    }
  });

  window.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && astroSelecionado) {
      limparSelecao(false);
    }
  });

  // --- 4. Atualização por frame (Foco e acompanhamento orbital) ---
  const posAtual = new THREE.Vector3();
  const deltaMovimento = new THREE.Vector3();
  const direcaoCamera = new THREE.Vector3();
  const posDesejada = new THREE.Vector3();

  function atualizar(dt) {
    const fatorSuavizacao = Math.min(1, dt * 6);

    if (astroSelecionado) {
      astroSelecionado.mesh.getWorldPosition(posAtual);

      // Move a câmera junto com a translação do planeta
      deltaMovimento.subVectors(posAtual, ultimaPosicaoAstro);
      camera.position.add(deltaMovimento);
      controls.target.add(deltaMovimento);
      ultimaPosicaoAstro.copy(posAtual);

      // Centraliza suavemente o alvo no astro
      controls.target.lerp(posAtual, fatorSuavizacao);

      // Aproxima a câmera na seleção inicial mantendo o ângulo atual
      if (animandoFoco) {
        const distanciaIdeal = Math.max(astroSelecionado.raio * 4.5 + 4, 8);
        direcaoCamera.subVectors(camera.position, posAtual);

        if (direcaoCamera.lengthSq() < 0.001) {
          direcaoCamera.set(0, 0.4, 1);
        }
        direcaoCamera.normalize();

        posDesejada.copy(posAtual).addScaledVector(direcaoCamera, distanciaIdeal);
        camera.position.lerp(posDesejada, fatorSuavizacao);

        if (camera.position.distanceTo(posDesejada) < 0.25) {
          animandoFoco = false;
        }
      }
    } else if (resetandoCamera) {
      controls.target.lerp(ALVO_CAMERA_INICIAL, fatorSuavizacao);
      camera.position.lerp(POSICAO_CAMERA_INICIAL, fatorSuavizacao);

      if (
        camera.position.distanceTo(POSICAO_CAMERA_INICIAL) < 0.5 &&
        controls.target.distanceTo(ALVO_CAMERA_INICIAL) < 0.2
      ) {
        camera.position.copy(POSICAO_CAMERA_INICIAL);
        controls.target.copy(ALVO_CAMERA_INICIAL);
        resetandoCamera = false;
      }
    }
  }

  return {
    atualizar
  };
}