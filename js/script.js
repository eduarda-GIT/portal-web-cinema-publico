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


