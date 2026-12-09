// ===== shaders.js (Pessoa 3) =====
// Sol com shader, atmosfera da Terra (Fresnel) e campo de estrelas.
// Contrato: cada função retorna um objeto 3D pronto para scene.add()
import * as THREE from 'three';
 // TODO (Pessoa 3): trocar por ShaderMaterial com ruído animado (uTime)
export function criarSol() {
  
  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
    },

    vertexShader: `
      varying vec3 vPosicao;

      void main() {
        vPosicao = position;
        gl_Position = projectionMatrix * modelViewMatrix
          * vec4(position, 1.0);
      }
    `,

    fragmentShader: `
  uniform float uTime;
  varying vec3 vPosicao;

  float aleatorio(vec3 p) {
    return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453);
  }

  float ruido(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);

    float a = mix(aleatorio(i), aleatorio(i + vec3(1, 0, 0)), f.x);
    float b = mix(aleatorio(i + vec3(0, 1, 0)),
                  aleatorio(i + vec3(1, 1, 0)), f.x);
    float c = mix(aleatorio(i + vec3(0, 0, 1)),
                  aleatorio(i + vec3(1, 0, 1)), f.x);
    float d = mix(aleatorio(i + vec3(0, 1, 1)),
                  aleatorio(i + vec3(1, 1, 1)), f.x);

    return mix(mix(a, b, f.y), mix(c, d, f.y), f.z);
  }

  void main() {
    vec3 p = normalize(vPosicao);
    vec3 movimento = vec3(uTime * 0.22, uTime * 0.10, 0.0);

    float manchas = ruido(p * 9.0 + movimento);
    float graos = ruido(p * 45.0 - movimento * 1.4);
    float intensidade = smoothstep(0.15, 0.85, manchas * 0.65 + graos * 0.35);

    vec3 laranja = vec3(0.94, 0.34, 0.07);  
    vec3 dourado = vec3(1.0, 0.78, 0.32);
    gl_FragColor = vec4(mix(laranja, dourado, intensidade), 1.0);
  }
`,
  });


  
  return new THREE.Mesh(new THREE.SphereGeometry(10, 96, 96), material);
}

export function criarAtmosfera(raio) {
  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,

    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vPosicao;

      void main() {
        vec4 posicao = modelViewMatrix * vec4(position, 1.0);
        vPosicao = posicao.xyz;
        vNormal = normalMatrix * normal;
        gl_Position = projectionMatrix * posicao;
      }
    `,

    fragmentShader: `
      varying vec3 vNormal;
      varying vec3 vPosicao;

      void main() {
        vec3 direcaoCamera = normalize(-vPosicao);
        float angulo = clamp(dot(normalize(vNormal), direcaoCamera), 0.0, 1.0);
        float fresnel = pow(1.0 - angulo, 3.0);
        float bordaSuave = smoothstep(0.0, 0.28, angulo);

        gl_FragColor = vec4(0.15, 0.48, 1.0, fresnel * bordaSuave * 0.75);
      }
    `,
  });

  const halo = new THREE.Mesh(
    new THREE.SphereGeometry(raio * 1.04, 48, 32),
    material
  );

  halo.name = 'Atmosfera da Terra';
  halo.raycast = () => {}; // O halo não intercepta cliques.
  return halo;
}
// TODO (Pessoa 3): THREE.Points com posições aleatórias
export function criarEstrelas(qtd = 5000) {
  const posicoes = new Float32Array(qtd * 3);
  const raioInterno = 1500;
  const raioExterno = 30000;

  for (let i = 0; i < qtd; i++) {
    const y = Math.random() * 2 - 1;
    const angulo = Math.random() * Math.PI * 2;
    const horizontal = Math.sqrt(1 - y * y);
    const j = i * 3;

    const fator = Math.cbrt(Math.random());
    const raioAtual = raioInterno
      + (raioExterno - raioInterno) * fator;

    posicoes[j] = raioAtual * horizontal * Math.cos(angulo);
    posicoes[j + 1] = raioAtual * y;
    posicoes[j + 2] = raioAtual * horizontal * Math.sin(angulo);
  }

  const geometria = new THREE.BufferGeometry();
  geometria.setAttribute(
    'position',
    new THREE.BufferAttribute(posicoes, 3)
  );

  const material = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 1.5,
    sizeAttenuation: false,
    transparent: true,
    opacity: 0.65,
    depthWrite: false,
  });

  const estrelas = new THREE.Points(geometria, material);
  estrelas.raycast = () => {}; // O fundo não intercepta cliques.
  return estrelas;
}

export function criarHaloSol(raio) {
  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,

    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vPosicao;

      void main() {
        vec4 posicao = modelViewMatrix * vec4(position, 1.0);
        vPosicao = posicao.xyz;
        vNormal = normalMatrix * normal;
        gl_Position = projectionMatrix * posicao;
      }
    `,

    fragmentShader: `
      varying vec3 vNormal;
      varying vec3 vPosicao;

      void main() {
        vec3 direcaoCamera = normalize(-vPosicao);
        float angulo = clamp(dot(normalize(vNormal), direcaoCamera), 0.0, 1.0);
        float fresnel = pow(1.0 - angulo, 2.2);

        vec3 amareloClaro = vec3(1.0, 0.86, 0.42);
        vec3 laranjaForte = vec3(1.0, 0.44, 0.08);
        vec3 cor = mix(amareloClaro, laranjaForte, fresnel);

       float suave = pow(fresnel, 5.0);
        gl_FragColor = vec4(cor, suave * 0.60);
      }
    `,
  });

  const halo = new THREE.Mesh(new THREE.SphereGeometry(raio, 48, 32), material);
  halo.name = 'Halo do Sol';
  halo.raycast = () => {};
  return halo;
}
