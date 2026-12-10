# Visualizador Interativo de Sistema Solar
Projeto de Computação Gráfica desenvolvido utilizando WebGL, Three.js e Javascript, com o objetivo de representar o sistema solar em um ambiente tridimensional interativo. 

Permite visualizar o Sol, os oito planetas e a Lua, acompanhando seus movimentos de órbita e explorando os elementos de cena por meio de controles interativos.

## Sobre o projeto 

O Visualizador Interativo de Sistema Solar foi desenvolvido como um projeto acadêmico da disciplina Fundamentos da Computação Gráfica por alunos do curso de Engenharia da Computação, do Instituto Federal de Educação, Ciência e Tecnologia do Maranhão (IFMA). 

Os corpos celestes foram construídos diretamente por programação, utilizando recursos da biblioteca Three.js, como geometrias, materiais, texturas e transformações. Também foram implementados efeitos visuais por meio de shaders, iluminação e animações para tornar a representação tridimensional mais detalhada.

A aplicação não tem como objetivo reproduzir com precisão científica as dimensões, distâncias ou velocidades reais dos corpos celestes, mas oferecer uma representação visual e interativa do Sistema Solar.

## Funcionalidades 

- Visualização 3D: representação do Sol, dos oito planetas e da Lua.

- Movimento orbital: animação dos planetas ao redor do Sol e da Lua ao redor da Terra.

- Rotação dos corpos celestes: simulação visual dos movimentos de rotação.

- Seleção de planetas: possibilidade de selecionar corpos celestes e visualizar informações sobre eles.

- Controles de câmera: navegação pela cena tridimensional.

- Controles de animação: possibilidade de pausar, retomar e ajustar a velocidade dos movimentos.

- Órbitas visíveis: opção de exibir ou ocultar as trajetórias orbitais.

- Efeitos visuais: utilização de shaders para criar efeitos como atmosfera terrestre, brilho solar e padrões animados na superfície do Sol.

- Monitoramento de desempenho: exibição da taxa de quadros por segundo (FPS).

## Tecnologias Utiizadas

| Tecnologia | Finalidade |
|---|---|
| JavaScript | Lógica, animações e interatividade |
| Three.js | Construção e renderização da cena 3D |
| WebGL | Renderização gráfica no navegador |
| HTML5 | Estrutura da aplicação |
| CSS3 | Estilização da interface |
| GLSL | Desenvolvimento de shaders |

## Dependências

- Navegador com suporte a WebGL
- Python 3 ou outro servidor local instalado (como a extensão Live Server do Visual Studio Code)

Será necessária conexão com a internet para carregar as bibliotecas disponibilizadas por CDN. As bibliotecas externas utilizadas pelo projeto (Three.js, lil-gui e Stats.js) já estão disponibilizadas no diretório \libs.   

## Descrição dos arquivos

- index.html: estrutura principal da página.

- style.css: estilos e aparência da interface.

- main.js: inicialização da cena, câmera, renderizador e animação.

- planets.js: criação e configuração dos corpos celestes.

- shaders.js: implementação dos shaders e efeitos visuais.

- ui.js: configuração dos controles e elementos de interface.

- \libs: diretório destinado às bibliotecas utilizadas no projeto.

