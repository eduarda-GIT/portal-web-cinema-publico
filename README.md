
## 🎬 Espaço Cinema Passeio — Portal de Programação

<p align="left">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Status-Em%20Desenvolvimento-yellow?style=for-the-badge" alt="Status" />
  <img src="https://img.shields.io/badge/Licen%C3%A7a-MIT-blue?style=for-the-badge" alt="Licença MIT" />
  <img src="https://img.shields.io/badge/Projeto-Extens%C3%A3o%20Universit%C3%A1ria-003366?style=for-the-badge" />
</p>

Portal web informativo desenvolvido com a finalidade de centralizar e facilitar o acesso à programação, datas, horários e informações do **Espaço Cinema Passeio**, cinema público localizado em **João Pessoa - PB**.


## 💡 Motivação e Propósito

Atualmente, muitas informações sobre exibições e sessões de cinemas públicos acabam dispersas em redes sociais; no caso do Espaço Cinema Passeio, a programação é divulgada pelo perfil do Instagram `@funjopeoficial`, o que dificulta a consulta rápida por parte da comunidade. Este projeto nasceu como uma **Atividade Extensionista** com o objetivo de democratizar o acesso à cultura local, oferecendo uma interface simples, responsiva e acessível para que moradores e visitantes encontrem as sessões em poucos cliques.


## 🛠️ Tecnologias Utilizadas

- **HTML5** (estrutura semântica e atributos de acessibilidade ARIA)
- **CSS3** (tema escuro, tipografia com *Outfit* e *Inter*, animações, `scroll-snap` e responsividade)
- **JavaScript** (filtro dinâmico de datas, controle do carrossel, painel expansível de sinopses e *lightbox* da galeria)
- **Google Maps & Google Forms** (incorporação do mapa de localização e do formulário de avaliação dos visitantes)


## ✨ Funcionalidades

O portal conta com as seguintes funcionalidades implementadas:

- **Programação com Seleção de Datas:** Barra horizontal interativa com os dias de dezembro (e opção de exibir o mês inteiro) para filtrar dinamicamente os filmes em cartaz, com animação na troca de dia e retorno automático ao início do carrossel.
- **Carrossel de Cartazes:** Navegação horizontal por setas laterais e rolagem por toque/mouse com travamento suave (*scroll-snap*).
- **Sinopse Expansível e Acessível:** Botão **Ver sinopse ↓ / Ocultar sinopse ↑** em cada cartaz para abrir ou recolher a sinopse completa diretamente no card, com suporte a leitores de tela (`aria-expanded`, `aria-hidden` e `inert`).
- **Identificação de Áudio e Origem:** Etiquetas visuais (*badges*) para diferenciar sessões **Legendadas** e **Nacionais** (além de estilo preparado para **Dubladas**), junto à classificação indicativa e ao aviso de entrada gratuita.
- **Conheça o Espaço com Lightbox:** Galeria com 6 fotos do cinema; ao clicar em qualquer imagem, ela abre ampliada em tela cheia com navegação por botões, setas do teclado (`←` / `→`) e fechamento por `Esc`, `x` ou clique fora da foto.
- **Localização e Mapa Incorporado:** Endereço completo acompanhado de mapa interativo do Google Maps diretamente na página.
- **Avaliação dos Visitantes:** Formulário do Google Forms incorporado à página (com link alternativo para abertura em nova aba) para coleta de feedback e sugestões da comunidade.
- **Design Responsivo e Acessível:** Layout adaptado para desktop, tablet e celular, com foco visível para navegação por teclado e respeito à preferência de redução de movimento (`prefers-reduced-motion`).

## 🖼️ Demonstração

🔗 **Acesse o site online:** [Link do GitHub Pages]

## 📂 Estrutura de Pastas


```text
├── index.html                           # Página principal do portal
├── css/
│   └── style.css                        # Estilos globais, tema escuro, lightbox e responsividade
├── js/
│   └── script.js                        # Filtro de datas, carrossel, sinopses e lightbox
├── assets/                              # Imagens, logo e cartazes utilizados no portal
│   ├── Pipoca_em_destaque_no_cinema.png
│   ├── logo.png
│   ├── ilustre_desconhecida.jpg
│   ├── minha_vida_de_sereia.jpg
│   ├── uma_menina_de_ouro.jpg
│   ├── pulmao_de_pedra.jpg
│   ├── lazaro.webp
│   ├── campana.jpg
│   ├── peixonauta.jpg
│   ├── refavela_40.jpg
│   ├── eu_queria_ser_um_mostro.jpg
│   ├── garoto_barba.webp
│   ├── virando_gente.png
│   ├── capitao_astucia.jpg
│   ├── cinema_passeio_1.webp
│   ├── cinema_passeio_2.webp
│   ├── cinema_passeio_3.webp
│   ├── cinema_passeio_4.webp
│   ├── cinema_passeio_5.webp
│   └── cinema_passeio_6.webp
└── README.md                            # Documentação do projeto