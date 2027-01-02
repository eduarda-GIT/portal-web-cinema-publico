/**
 * Desloca o carrossel de filmes horizontalmente de acordo com a largura
 * do primeiro card e o espaçamento (gap) calculado no CSS.
 *
 * @param {number} direcao - -1 para voltar ou 1 para avançar.
 */
function moverCarrossel(direcao) {
  const carrossel = document.getElementById("carrossel-filmes");
  // Interrompe com segurança se o contêiner ou os cards ainda não existirem no DOM
  if (!carrossel) return;

  const primeiroCard = carrossel.querySelector(".card-filme");
  if (!primeiroCard) return;

  // Lê o gap real aplicado pelo layout (evita desalinhamento entre breakpoints)
  const estilos = getComputedStyle(carrossel);
  const gap = parseFloat(estilos.columnGap || estilos.gap) || 24;
  // Soma largura do card e gap para avançar exatamente um "passo" do trilho
  const distancia = primeiroCard.offsetWidth + gap;

  carrossel.scrollBy({
    left: direcao * distancia,
    behavior: "smooth"
  });
}

// Lista fixa das datas com programação disponível no mês (valor ISO para filtro e rótulos para exibição)
const DIAS_DEZEMBRO = [
  { valor: "todos", semana: "MÊS", numero: "Dezembro" },
  { valor: "2026-12-04", semana: "SEX", numero: "04" },
  { valor: "2026-12-05", semana: "SÁB", numero: "05" },
  { valor: "2026-12-06", semana: "DOM", numero: "06" },
  { valor: "2026-12-11", semana: "SEX", numero: "11" },
  { valor: "2026-12-12", semana: "SÁB", numero: "12" },
  { valor: "2026-12-13", semana: "DOM", numero: "13" },
  { valor: "2026-12-18", semana: "SEX", numero: "18" },
  { valor: "2026-12-19", semana: "SÁB", numero: "19" },
  { valor: "2026-12-20", semana: "DOM", numero: "20" },
  { valor: "2026-12-26", semana: "SÁB", numero: "26" },
  { valor: "2026-12-27", semana: "DOM", numero: "27" }
];

function renderizarSeletorDias(diaAtivo = "todos") {
  const container = document.getElementById("seletor-dias");

  // Evita erro caso a página não tenha o elemento do seletor
  if (!container) return;

  // Converte o array em HTML de botões e junta em uma string única para reduzir repaints
  container.innerHTML = DIAS_DEZEMBRO.map((dia) => {
    const ativo = dia.valor === diaAtivo;
    return `
      <button
        class="dia-btn ${ativo ? "ativo" : ""}"
        type="button"
        role="tab"
        data-dia="${dia.valor}"
        aria-selected="${ativo}"
      >
        <span class="dia-semana">${dia.semana}</span>
        <span class="dia-numero">${dia.numero}</span>
      </button>
    `;
  }).join("");
}


// Filtra os cartazes de filmes pelo atributo data-dias e reaplica a animação de troca.
function filtrarFilmesPorDia(diaSelecionado) {
  const cards = Array.from(document.querySelectorAll(".card-filme"));
  // Usa o ID do trilho do carrossel 
  const carrossel = document.getElementById("carrossel-filmes");

  cards.forEach((card) => {
    // Lê as datas separadas por vírgula configuradas no HTML (data-dias="...")
    const diasDoFilme = (card.dataset.dias || "")
      .split(",")
      .map((data) => data.trim());

    const passaNesseDia =
      diaSelecionado === "todos" || diasDoFilme.includes(diaSelecionado);

    card.style.display = passaNesseDia ? "" : "none";
    card.classList.remove("animar-troca");

    if (passaNesseDia) {
      // Força reflow para reiniciar a animação mesmo em cliques rápidos
      void card.offsetWidth;
      card.classList.add("animar-troca");
    }
  });
  // Volta o carrossel para o início sem disputar com scroll-snap/scroll-behavior
  if (carrossel) {
    carrossel.classList.add("reset-scroll");
    carrossel.scrollLeft = 0;

    requestAnimationFrame(() => {
      carrossel.classList.remove("reset-scroll");
    });
  }
}

/**
 * Conecta o clique nos botões de data para:
 * 1) Atualizar o destaque visual (.ativo) e o aria-selected
 * 2) Chamar o filtro dos filmes no carrossel
 */
function ativarSelecaoDias() {
  const container = document.getElementById("seletor-dias");
  if (!container) return;

  // Remove o destaque de todos os botões antes de marcar o atual
  container.addEventListener("click", (evento) => {
    const botao = evento.target.closest(".dia-btn");
    if (!botao) return;

    // Remove o destaque de todos os botões
    container.querySelectorAll(".dia-btn").forEach((btn) => {
      btn.classList.remove("ativo");
      btn.setAttribute("aria-selected", "false");
    });

    // Ativa o botão clicado para acessibilidade e estilo
    botao.classList.add("ativo");
    botao.setAttribute("aria-selected", "true");

    // Filtra os filmes usando o data-dia do botão (ex: "2026-12-04")
    const diaSelecionado = botao.dataset.dia;
    filtrarFilmesPorDia(diaSelecionado);
  });
}

/**
 * Registra um único ouvinte no carrossel (delegação de eventos) para abrir ou
 * fechar a sinopse apenas do cartaz clicado, mantendo os demais intactos.
 */
function ativarToggleSinopse() {
  const carrossel = document.getElementById("carrossel-filmes");
  // Interrompe com segurança se o contêiner de cartazes não existir na página
  if (!carrossel) return;

  carrossel.addEventListener("click", (evento) => {
    // Garante que o clique veio do botão de sinopse (mesmo se houver ícone/texto interno)
    const botao = evento.target.closest(".link-sinopse");
    if (!botao) return;

    const card = botao.closest(".card-filme");
    const box = card?.querySelector(".sinopse-box");
    if (!card || !box) return;

    // Alterna o estado visual apenas no card alvo para o CSS expandir a sinopse
    const estaAberta = card.classList.toggle("sinopse-aberta");

    // Sincroniza atributos ARIA para leitores de tela e atualiza o rótulo do botão
    botao.setAttribute("aria-expanded", estaAberta);
    box.setAttribute("aria-hidden", !estaAberta);
    box.inert = !estaAberta;
    botao.textContent = estaAberta ? "Ocultar sinopse ↑" : "Ver sinopse ↓";
    
  });
}

/**
 * Abre as fotos de .galeria-espaco em tela cheia com navegação
 * por botões, teclado (setas/Esc) e clique fora da imagem.
 */
function ativarLightboxGaleria() {
  const fotos = Array.from(document.querySelectorAll(".galeria-espaco img"));
  const modal = document.getElementById("lightbox-galeria");
  if (!fotos.length || !modal) return;

  const imgAmpliada = modal.querySelector(".lightbox-imagem");
  const legenda = modal.querySelector(".lightbox-legenda");
  const btnFechar = modal.querySelector(".lightbox-fechar");
  const btnAnterior = modal.querySelector(".lightbox-nav.anterior");
  const btnProximo = modal.querySelector(".lightbox-nav.proximo");

  let indiceAtual = 0;
  let ultimoFoco = null;

  function atualizarFoto(indice) {
    // Faz o ciclo circular (da última volta para a primeira e vice-versa)
    indiceAtual = (indice + fotos.length) % fotos.length;
    const foto = fotos[indiceAtual];

    imgAmpliada.src = foto.currentSrc || foto.src;
    imgAmpliada.alt = foto.alt;
    legenda.textContent = `${foto.alt} (${indiceAtual + 1} / ${fotos.length})`;
  }

  function abrir(indice) {
    ultimoFoco = document.activeElement;
    atualizarFoto(indice);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    btnFechar?.focus();
  }

  function fechar() {
    modal.hidden = true;
    imgAmpliada.src = "";
    document.body.style.overflow = "";
    ultimoFoco?.focus();
  }

  fotos.forEach((foto, indice) => {
    foto.addEventListener("click", () => abrir(indice));
  });

  btnFechar?.addEventListener("click", fechar);
  btnAnterior?.addEventListener("click", () => atualizarFoto(indiceAtual - 1));
  btnProximo?.addEventListener("click", () => atualizarFoto(indiceAtual + 1));

  // Fecha ao clicar no fundo escuro fora do conteúdo
  modal.addEventListener("click", (evento) => {
    if (evento.target === modal) fechar();
  });

  document.addEventListener("keydown", (evento) => {
    if (modal.hidden) return;
    if (evento.key === "Escape") fechar();
    if (evento.key === "ArrowLeft") atualizarFoto(indiceAtual - 1);
    if (evento.key === "ArrowRight") atualizarFoto(indiceAtual + 1);
  });
}

// Inicializa o seletor de datas, os filtros, o estado padrão e o toggle de sinopses após o DOM carregar
document.addEventListener("DOMContentLoaded", () => {
  renderizarSeletorDias("todos");
  ativarSelecaoDias();
  filtrarFilmesPorDia("todos");
  ativarToggleSinopse();
  ativarLightboxGaleria();
});



