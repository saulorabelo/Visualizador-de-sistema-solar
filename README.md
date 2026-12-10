# Visualizador Interativo de Sistema Solar

![Tela inicial](imagens/inicio.png)

Projeto de Computação Gráfica desenvolvido utilizando WebGL, Three.js e JavaScript, com o objetivo de representar o sistema solar em um ambiente tridimensional interativo. 

Permite visualizar o Sol, os oito planetas e a Lua, acompanhando seus movimentos de órbita e explorando os elementos de cena por meio de controles interativos.

## Sobre o projeto 

O Visualizador Interativo de Sistema Solar foi desenvolvido como um projeto acadêmico da disciplina Fundamentos da Computação Gráfica por alunos do curso de Engenharia da Computação, do Instituto Federal de Educação, Ciência e Tecnologia do Maranhão (IFMA). 

Os corpos celestes foram construídos diretamente por programação, utilizando recursos da biblioteca Three.js, como geometrias, materiais, texturas e transformações. Também foram implementados efeitos visuais por meio de shaders, iluminação e animações para tornar a representação tridimensional mais detalhada.

A aplicação não tem como objetivo reproduzir com precisão científica as dimensões, distâncias ou velocidades reais dos corpos celestes, mas oferecer uma representação visual e interativa do Sistema Solar.

## Funcionalidades 

- **Visualização 3D:** representação do Sol, dos oito planetas e da Lua.

- **Movimento orbital:** animação dos planetas ao redor do Sol e da Lua ao redor da Terra.

- **Rotação dos corpos celestes:** simulação visual dos movimentos de rotação.

- **Seleção de planetas:** possibilidade de selecionar corpos celestes e visualizar informações sobre eles.

- **Controles de câmera:** navegação pela cena tridimensional.

- **Controles de animação:** possibilidade de pausar, retomar e ajustar a velocidade dos movimentos.

- **Órbitas visíveis:** opção de exibir ou ocultar as trajetórias orbitais.

- **Efeitos visuais:** utilização de shaders para criar efeitos como atmosfera terrestre, brilho solar e padrões animados na superfície do Sol.

- **Monitoramento de desempenho:** exibição da taxa de quadros por segundo (FPS).

## Tecnologias Utilizadas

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

As bibliotecas externas utilizadas pelo projeto (Three.js, lil-gui e Stats.js) já estão disponibilizadas no diretório \libs, permitindo o funcionamento da aplicação sem conexão com a internet.   
Não é necessário instalar o Node.js nem utilizar ferramentas de compilação.

## Instruções de execução

Baixe o arquivo .zip do projeto e em seguida extraia o diretório. Abra o Prompt de Comando (Windows) ou o terminal (Linux) e execute:
Windows: 
```bash
python -m http.server 8000
```
Linux: 
```bash
python3 -m http.server 8000
```

Em seguida, abra o navegador e digite:
```bash
http://localhost:8000
```
Não é recomendado abrir diretamente o arquivo HTML, tendo em vista que os módulos JavaScript exigem um servidor HTTP para funcionar corretamente. 

## Exemplos de uso

Assim que a janela do projeto inicializar, o usuário poderá interagir com o ambiente das seguintes formas. 

### Exploração do Sistema Solar

**Controles do mouse:**

![Controles](imagens/controles.png)

| Ação | Funcionalidade |
|---|---|
| Botão esquerdo + arrastar | Rotacionar a câmera ao redor do Sistema Solar. |
| Botão direito + arrastar | Movimentar a câmera lateralmente (pan). |
| Roda do mouse | Aproximar ou afastar a câmera (zoom). |
| Clique com o botão esquerdo em um planeta | Selecionar o corpo celeste e visualizar suas informações. |

### Controles de simulação 

Por meio dos controles disponíveis na interface, é possível:

- Pausar ou retomar as animações.

- Modificar a velocidade dos movimentos orbitais.

- Exibir ou ocultar as órbitas dos planetas.

- Ajustar a visualização da cena.

![Demonstração 1](imagens/gif1.gif)


![Demonstração 2](imagens/gif2.gif)


### Visualização dos efeitos gráficos

O usuário poderá observar as diferentes características de cada corpo celeste, como as texturas planetárias, a atmosfera da Terra e os efeitos luminosos do Sol. 

## Descrição dos principais arquivos

- **index.html:** estrutura principal da página.

- **style.css:** estilos e aparência da interface.

- **main.js:** inicialização da cena, câmera, renderizador e animação.

- **planets.js:** criação e configuração dos corpos celestes.

- **shaders.js:** implementação dos shaders e efeitos visuais.

- **ui.js:** configuração dos controles e elementos de interface.

- **\libs:** diretório destinado às bibliotecas utilizadas no projeto.

## Limitações

O visualizador possui finalidade didática e demonstrativa. Portanto, achou-se necessário esclarecer algumas de suas limitações:

- As dimensões e distâncias dos corpos celestes não seguem uma escala astronômica real.

- As velocidades orbitais foram adaptadas para facilitar a visualização dos movimentos.

- As órbitas são representadas de maneira simplificada.

- A aplicação não substitui modelos ou simulações astronômicas de precisão científica.


  ## Equipe do Projeto

- Saulo José Viegas Rabelo
- Marcelo Henrique Rufino Caveiro Xavier
- Janio Luz Costa Filho
- José Wanderson Ferreira Costa

**Curso:** Engenharia da Computação <br>
**Disciplina:** Fundamentos da Computação Gráfica <br>
**Instituição de Ensino:** Instituto Federal de Educação, Ciência e Tecnologia do Maranhão (IFMA)
