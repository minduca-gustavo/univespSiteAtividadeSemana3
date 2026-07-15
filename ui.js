/**
 * ui.js — biblioteca de componentes do Guia do Calouro.
 *
 * Padrão: toda função cria um elemento, aplica id/conteúdo,
 * anexa a um "ancestral" (elemento ou id de elemento) e
 * retorna o elemento criado — pra permitir encadear chamadas
 * ou guardar a referência se precisar mexer nele depois.
 */

// aceita tanto um id (string) quanto o próprio elemento
function obterElemento(alvo) {
  if (typeof alvo === "string") {
    const elemento = document.getElementById(alvo);
    if (!elemento) {
      console.warn(`obterElemento: nenhum elemento encontrado com id "${alvo}"`);
    }
    return elemento;
  }
  return alvo;
}

/**
 * Cria uma seção com N colunas dentro dela.
 * @param {number} quantasSecoes - número de colunas
 * @param {string} idSecaoPrincipal - id do container das colunas
 * @param {string[]} idSecoes - ids de cada coluna, na ordem
 * @param {string|HTMLElement} ancestral - onde anexar (padrão: body)
 */
function criaSecaoDividida(quantasSecoes, idSecaoPrincipal, idSecoes, ancestral = document.body) {
  if (idSecoes.length !== quantasSecoes) {
    console.warn(
      `criaSecaoDividida: pediu ${quantasSecoes} seções mas passou ${idSecoes.length} ids`
    );
  }

  const secaoPrincipal = document.createElement("div");
  secaoPrincipal.id = idSecaoPrincipal;
  secaoPrincipal.className = "secao-dividida";
  secaoPrincipal.style.setProperty("--colunas", quantasSecoes);

  idSecoes.forEach((id) => {
    const coluna = document.createElement("div");
    coluna.id = id;
    coluna.className = "secao-coluna";
    secaoPrincipal.appendChild(coluna);
  });

  obterElemento(ancestral).appendChild(secaoPrincipal);
  return secaoPrincipal;
}

/**
 * Cria um título (h2 por padrão).
 * @param {number} [nivel] - opcional, 1 a 6. Padrão 2.
 */
function criaTitulo(id, texto, ancestral, nivel = 2) {
  const titulo = document.createElement(`h${nivel}`);
  titulo.id = id;
  titulo.textContent = texto;
  titulo.className = "titulo";
  obterElemento(ancestral).appendChild(titulo);
  return titulo;
}

/**
 * Cria um parágrafo de texto corrido.
 */
function criaTexto(id, texto, ancestral) {
  const paragrafo = document.createElement("p");
  paragrafo.id = id;
  paragrafo.textContent = texto;
  paragrafo.className = "texto";
  obterElemento(ancestral).appendChild(paragrafo);
  return paragrafo;
}

/**
 * Cria um botão.
 * @param {Function|string} acao - função de callback OU uma URL (nesse
 *   caso o botão simplesmente abre a URL numa nova aba — útil pro
 *   download do PDF, por exemplo).
 */
function criaBotao(id, texto, ancestral, acao) {
  const botao = document.createElement("button");
  botao.id = id;
  botao.textContent = texto;
  botao.className = "botao";

  if (typeof acao === "function") {
    botao.addEventListener("click", acao);
  } else if (typeof acao === "string") {
    botao.addEventListener("click", () => window.open(acao, "_blank"));
  }

  obterElemento(ancestral).appendChild(botao);
  return botao;
}

/**
 * Cria um vídeo embedado (pensado pro player de preview do Google Drive:
 * https://drive.google.com/file/d/SEU_ID_AQUI/preview).
 */
function criaVideo(id, urlVideo, ancestral) {
  const wrapper = document.createElement("div");
  wrapper.className = "video-wrapper";

  const iframe = document.createElement("iframe");
  iframe.id = id;
  iframe.src = urlVideo;
  iframe.setAttribute("allow", "autoplay");
  iframe.setAttribute("allowfullscreen", "");
  iframe.loading = "lazy";

  wrapper.appendChild(iframe);
  obterElemento(ancestral).appendChild(wrapper);
  return wrapper;
}
