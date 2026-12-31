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
        data-dia="${dia.valor}"
        aria-selected="${ativo}"
      >
        <span class="dia-semana">${dia.semana}</span>
        <span class="dia-numero">${dia.numero}</span>
      </button>
    `;
  }).join("");
}

/**
 * Atualiza o texto de status e aplica uma transição suave nos cards visíveis
 * para deixar clara a troca entre dias (mesmo quando a lista é parecida).
 */
function atualizarFeedbackTrocaDia(diaSelecionado, quantidadeVisivel) {
  const textoEl = document.getElementById("texto-dia-ativo");
  const contadorEl = document.getElementById("contador-filmes");

  // Busca os rótulos do dia selecionado na lista de datas 
  const infoDia = DIAS_DEZEMBRO.find((d) => d.valor === diaSelecionado);

  if (textoEl) {
    if (!infoDia || diaSelecionado === "todos") {
      textoEl.innerHTML = "Programação completa de <strong>dezembro</strong>";
    } else {
      textoEl.innerHTML = `Sessões de <strong>${infoDia.semana}, ${infoDia.numero}/12</strong>`;
    }
  }

  if (contadorEl) {
    contadorEl.textContent =
      quantidadeVisivel === 1 ? "1 filme" : `${quantidadeVisivel} filmes`;
  }
}

// Filtra os cartazes de filmes pelo atributo data-dias e reaplica a animação de troca.
function filtrarFilmesPorDia(diaSelecionado) {
  const cards = Array.from(document.querySelectorAll(".card-filme"));
  // Usa o ID do trilho do carrossel 
  const carrossel = document.querySelector(".carrossel-filmes");
  let visiveis = 0;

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
      visiveis += 1;
      // Força reflow para reiniciar a animação mesmo em cliques rápidos
      void card.offsetWidth;
      card.classList.add("animar-troca");
    }
  });

  atualizarFeedbackTrocaDia(diaSelecionado, visiveis);

  // Volta o carrossel para o início ao trocar o filtro de data
  if (carrossel) {
    carrossel.scrollTo({ left: 0, behavior: "smooth" });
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

// Inicializa o seletor, os eventos e o estado padrão assim que o DOM estiver pronto
document.addEventListener("DOMContentLoaded", () => {
  renderizarSeletorDias("todos");
  ativarSelecaoDias();
  filtrarFilmesPorDia("todos");
});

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
    botao.textContent = estaAberta ? "Ocultar sinopse ↑" : "Ver sinopse ↗";
  });
}

// Inicializa o seletor de datas, os filtros, o estado padrão e o toggle de sinopses após o DOM carregar
document.addEventListener("DOMContentLoaded", () => {
  renderizarSeletorDias("todos");
  ativarSelecaoDias();
  filtrarFilmesPorDia("todos");
  ativarToggleSinopse();
});



