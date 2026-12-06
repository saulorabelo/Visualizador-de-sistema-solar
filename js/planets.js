// ===== planets.js (Pessoa 2) =====
// Planetas com texturas 2K, órbitas, Lua, anel de Saturno com mapeamento UV radial e dados astronômicos.
// Contrato: criarSistema(scene) retorna { planetas, orbitas, setMostrarOrbitas(visivel), atualizar(dt, velocidade) }

import * as THREE from 'three';

const textureLoader = new THREE.TextureLoader();

/**
 * Carrega uma textura da pasta textures/ com fallback seguro caso o arquivo não exista
 */
function carregarTextura(caminho, aoCarregar, aoFalhar) {
  textureLoader.load(
    caminho,
    (textura) => {
      textura.colorSpace = THREE.SRGBColorSpace;
      aoCarregar(textura);
    },
    undefined,
    () => {
      if (aoFalhar) aoFalhar();
    }
  );
}

// Dados dos 8 planetas mapeados para os arquivos em textures/
const DADOS_PLANETAS = [
  {
    nome: 'Mercúrio',
    raio: 1.2,
    distancia: 20,
    velOrbital: 1.60,
    velRotacao: 0.40,
    inclinacaoAxial: 0.03,
    corFallback: 0xb5b5b5,
    textura: 'textures/2k_mercury.jpg',
    rugosidade: 0.9,
    info: {
      tipo: 'Planeta Rochoso',
      diametro: '4.879 km',
      distanciaSol: '57,9 milhões km',
      periodoOrbital: '88 dias terrestres',
      descricao: 'Menor planeta do Sistema Solar e o mais próximo do Sol, com superfície repleta de crateras.'
    }
  },
  {
    nome: 'Vênus',
    raio: 2.1,
    distancia: 28,
    velOrbital: 1.18,
    velRotacao: -0.25, // Rotação retrógrada
    inclinacaoAxial: 177.3,
    corFallback: 0xe6c27a,
    textura: 'textures/2k_venus_atmosphere.jpg',
    rugosidade: 0.7,
    info: {
      tipo: 'Planeta Rochoso',
      diametro: '12.104 km',
      distanciaSol: '108,2 milhões km',
      periodoOrbital: '225 dias terrestres',
      descricao: 'Possui atmosfera densa de dióxido de carbono que gera um intenso efeito estufa.'
    }
  },
  {
    nome: 'Terra',
    raio: 2.3,
    distancia: 38,
    velOrbital: 1.00,
    velRotacao: 1.50,
    inclinacaoAxial: 23.4,
    corFallback: 0x2f6fed,
    textura: 'textures/2k_earth_daymap.jpg',
    rugosidade: 0.55,
    temLua: true,
    info: {
      tipo: 'Planeta Rochoso',
      diametro: '12.742 km',
      distanciaSol: '149,6 milhões km',
      periodoOrbital: '365,25 dias',
      descricao: 'Nosso planeta, único mundo conhecido com água líquida estável na superfície e vida.'
    }
  },
  {
    nome: 'Marte',
    raio: 1.6,
    distancia: 48,
    velOrbital: 0.80,
    velRotacao: 1.45,
    inclinacaoAxial: 25.2,
    corFallback: 0xd14b28,
    textura: 'textures/2k_mars.jpg',
    rugosidade: 0.85,
    info: {
      tipo: 'Planeta Rochoso',
      diametro: '6.779 km',
      distanciaSol: '227,9 milhões km',
      periodoOrbital: '687 dias terrestres',
      descricao: 'Conhecido como Planeta Vermelho devido ao óxido de ferro em seu solo; abriga o Monte Olimpo.'
    }
  },
  {
    nome: 'Júpiter',
    raio: 5.5,
    distancia: 68,
    velOrbital: 0.44,
    velRotacao: 3.20,
    inclinacaoAxial: 3.1,
    corFallback: 0xd8a36e,
    textura: 'textures/2k_jupiter.jpg',
    rugosidade: 0.6,
    info: {
      tipo: 'Gigante Gasoso',
      diametro: '139.820 km',
      distanciaSol: '778,5 milhões km',
      periodoOrbital: '11,86 anos terrestres',
      descricao: 'Maior planeta do Sistema Solar, famoso pela Grande Mancha Vermelha e dezenas de luas.'
    }
  },
  {
    nome: 'Saturno',
    raio: 4.6,
    distancia: 92,
    velOrbital: 0.32,
    velRotacao: 2.90,
    inclinacaoAxial: 26.7,
    corFallback: 0xe3cf8e,
    textura: 'textures/2k_saturn.jpg',
    rugosidade: 0.65,
    temAneis: true,
    info: {
      tipo: 'Gigante Gasoso',
      diametro: '116.460 km',
      distanciaSol: '1,43 bilhão km',
      periodoOrbital: '29,45 anos terrestres',
      descricao: 'Destaca-se pelo seu complexo e brilhante sistema de anéis compostos de gelo e rocha.'
    }
  },
  {
    nome: 'Urano',
    raio: 3.2,
    distancia: 114,
    velOrbital: 0.23,
    velRotacao: -2.00, // Rotação retrógrada e eixo muito inclinado
    inclinacaoAxial: 97.8,
    corFallback: 0x7de3f4,
    textura: 'textures/2k_uranus.jpg',
    rugosidade: 0.5,
    info: {
      tipo: 'Gigante de Gelo',
      diametro: '50.724 km',
      distanciaSol: '2,87 bilhões km',
      periodoOrbital: '84 anos terrestres',
      descricao: 'Gira praticamente deitado em relação ao plano de sua órbita, com coloração azul-ciano por metano.'
    }
  },
  {
    nome: 'Netuno',
    raio: 3.1,
    distancia: 134,
    velOrbital: 0.18,
    velRotacao: 2.10,
    inclinacaoAxial: 28.3,
    corFallback: 0x3b5bdb,
    textura: 'textures/2k_neptune.jpg',
    rugosidade: 0.5,
    info: {
      tipo: 'Gigante de Gelo',
      diametro: '49.244 km',
      distanciaSol: '4,50 bilhões km',
      periodoOrbital: '164,8 anos terrestres',
      descricao: 'O planeta mais distante do Sol, conhecido pelos ventos supersônicos mais rápidos do Sistema Solar.'
    }
  }
];

function criarLinhaOrbita(distancia, segmentos = 128, opacidade = 0.22) {
  const pontos = [];
  for (let i = 0; i <= segmentos; i++) {
    const theta = (i / segmentos) * Math.PI * 2;
    pontos.push(new THREE.Vector3(
      Math.cos(theta) * distancia,
      0,
      Math.sin(theta) * distancia
    ));
  }
  const geometria = new THREE.BufferGeometry().setFromPoints(pontos);
  const material = new THREE.LineBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: opacidade
  });
  return new THREE.LineLoop(geometria, material);
}

function criarAneisSaturno(raioPlaneta) {
  const raioInterno = raioPlaneta * 1.25;
  const raioExterno = raioPlaneta * 2.35;
  const geometria = new THREE.RingGeometry(raioInterno, raioExterno, 128);

  const pos = geometria.attributes.position;
  const uv = geometria.attributes.uv;
  const v3 = new THREE.Vector3();

  // Mapeia o raio (interno -> externo) de 0 a 1 nos dois eixos UV
  for (let i = 0; i < pos.count; i++) {
    v3.fromBufferAttribute(pos, i);
    const dist = v3.length();
    const t = (dist - raioInterno) / (raioExterno - raioInterno);
    uv.setXY(i, t, t);
  }

  const material = new THREE.MeshStandardMaterial({
    color: 0xe6d5a7,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.9,
    roughness: 0.8
  });

  carregarTextura('textures/2k_saturn_ring_alpha.png', (texturaAnel) => {
    material.map = texturaAnel;
    material.alphaMap = null; // Usa diretamente a transparência nativa do PNG
    material.alphaTest = 0.05; // Evita artefatos de ordenação transparente
    material.color.setHex(0xffffff);
    material.opacity = 1.0;
    material.needsUpdate = true;
  });

  const malhaAnel = new THREE.Mesh(geometria, material);
  malhaAnel.rotation.x = Math.PI / 2;
  return malhaAnel;
}

function criarLua(raioTerra) {
  const distanciaLua = raioTerra * 2.2;
  const pivoLua = new THREE.Group();

  const geoLua = new THREE.SphereGeometry(raioTerra * 0.27, 32, 32);
  const matLua = new THREE.MeshStandardMaterial({
    color: 0xd0d0d0,
    roughness: 0.95
  });

  carregarTextura('textures/2k_moon.jpg', (texturaLua) => {
    matLua.map = texturaLua;
    matLua.color.setHex(0xffffff);
    matLua.needsUpdate = true;
  });

  const meshLua = new THREE.Mesh(geoLua, matLua);
  meshLua.name = 'Lua';
  meshLua.position.set(distanciaLua, 0, 0);
  pivoLua.add(meshLua);

  const orbitaLua = criarLinhaOrbita(distanciaLua, 64, 0.14);

  return { pivoLua, meshLua, orbitaLua };
}

export function criarSistema(scene) {
  const planetas = [];
  const orbitas = [];
  let pivoLuaTerra = null;
  let meshLuaTerra = null;

  DADOS_PLANETAS.forEach((dados, indice) => {
    const linhaOrbita = criarLinhaOrbita(dados.distancia);
    scene.add(linhaOrbita);
    orbitas.push(linhaOrbita);

    const pivoOrbita = new THREE.Group();
    pivoOrbita.rotation.y = (indice * Math.PI) / 3.5;
    scene.add(pivoOrbita);

    const grupoPlaneta = new THREE.Group();
    grupoPlaneta.position.set(dados.distancia, 0, 0);
    pivoOrbita.add(grupoPlaneta);

    const geometria = new THREE.SphereGeometry(dados.raio, 64, 64);
    const material = new THREE.MeshStandardMaterial({
      color: dados.corFallback,
      roughness: dados.rugosidade,
      metalness: 0.05
    });

    carregarTextura(dados.textura, (texturaPlaneta) => {
      material.map = texturaPlaneta;
      material.color.setHex(0xffffff);
      material.needsUpdate = true;
    });

    const mesh = new THREE.Mesh(geometria, material);
    mesh.name = dados.nome;
    mesh.rotation.z = THREE.MathUtils.degToRad(dados.inclinacaoAxial);
    mesh.userData = {
      nome: dados.nome,
      raio: dados.raio,
      info: dados.info
    };
    grupoPlaneta.add(mesh);

    if (dados.temLua) {
      const luaObj = criarLua(dados.raio);
      grupoPlaneta.add(luaObj.pivoLua);
      grupoPlaneta.add(luaObj.orbitaLua);
      orbitas.push(luaObj.orbitaLua);

      pivoLuaTerra = luaObj.pivoLua;
      meshLuaTerra = luaObj.meshLua;

      meshLuaTerra.userData = {
        nome: 'Lua',
        raio: dados.raio * 0.27,
        info: {
          tipo: 'Satélite Natural',
          diametro: '3.474 km',
          distanciaSol: '384.400 km da Terra',
          periodoOrbital: '27,3 dias',
          descricao: 'Único satélite natural da Terra e o quinto maior do Sistema Solar.'
        }
      };
    }

    if (dados.temAneis) {
      const aneis = criarAneisSaturno(dados.raio);
      aneis.rotation.z = THREE.MathUtils.degToRad(dados.inclinacaoAxial);
      grupoPlaneta.add(aneis);
    }

    planetas.push({
      nome: dados.nome,
      mesh,
      grupoPlaneta,
      pivoOrbita,
      linhaOrbita,
      velOrbital: dados.velOrbital,
      velRotacao: dados.velRotacao,
      info: dados.info
    });
  });

  if (meshLuaTerra) {
    planetas.push({
      nome: 'Lua',
      mesh: meshLuaTerra,
      grupoPlaneta: pivoLuaTerra,
      pivoOrbita: null,
      linhaOrbita: null,
      velOrbital: 0,
      velRotacao: 0.5,
      info: meshLuaTerra.userData.info
    });
  }

  function setMostrarOrbitas(visivel) {
    orbitas.forEach((orbita) => {
      orbita.visible = visivel;
    });
  }

  function atualizar(dt, velocidade = 1) {
    const fator = dt * velocidade;

    planetas.forEach((p) => {
      if (p.pivoOrbita) {
        p.pivoOrbita.rotation.y += p.velOrbital * 0.35 * fator;
      }
      p.mesh.rotation.y += p.velRotacao * fator;
    });

    if (pivoLuaTerra) {
      pivoLuaTerra.rotation.y += 3.2 * fator;
    }
  }

  return {
    planetas,
    orbitas,
    setMostrarOrbitas,
    atualizar
  };
}