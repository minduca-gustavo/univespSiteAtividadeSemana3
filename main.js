/**
 * main.js — aqui é onde você usa as funções do ui.js pra montar
 * o conteúdo de verdade. Troque os textos, links e ids abaixo
 * pelo material real da sua faculdade.
 */

document.addEventListener("DOMContentLoaded", () => {
  montarData();
  montarNav();
  montarBoasVindas();
  montarSecaoOrientacoes();
  montarDownloadPDF();
  montarVideos();
});

function montarData() {
  const hoje = new Date().toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  document.getElementById("masthead-data").textContent = hoje;
}

function montarNav() {
  const nav = document.getElementById("masthead-nav");
  const links = [
    { texto: "Boas-vindas", href: "#boas-vindas" },
    { texto: "Como se organizar", href: "#orientacoes" },
    { texto: "Baixe o guia em PDF", href: "#download" },
    { texto: "Vídeos", href: "#videos" },
  ];
  links.forEach(({ texto, href }) => {
    const a = document.createElement("a");
    a.href = href;
    a.textContent = texto;
    nav.appendChild(a);
  });
}

function montarBoasVindas() {
  criaTitulo("titulo-boas-vindas", "Bem-vindo(a)!", "conteudo").id = "boas-vindas";
  criaTexto(
    "texto-boas-vindas",
    "Todo mundo se sente um pouco perdido nas primeiras semanas — isso aqui é " +
    "pra te poupar tempo. Reunimos o que a gente gostaria de ter sabido no " +
    "nosso primeiro dia.",
    "conteudo"
  );
}

function montarSecaoOrientacoes() {
  const tituloSecao = criaTitulo("titulo-orientacoes", "Antes da primeira aula", "conteudo");
  tituloSecao.id = "orientacoes";

  criaSecaoDividida(
    3,
    "secao-orientacoes",
    ["coluna-matricula", "coluna-plataformas", "coluna-vida-academica"],
    "conteudo"
  );

  criaTitulo("titulo-matricula", "Matrícula e documentos", "coluna-matricula", 3);
  criaTexto(
    "texto-matricula",
    "O que levar, prazos e onde resolver pendências antes do início das aulas.",
    "coluna-matricula"
  );

  criaTitulo("titulo-plataformas", "Plataformas que você vai usar", "coluna-plataformas", 3);
  criaTexto(
    "texto-plataformas",
    "Portal do aluno, e-mail institucional, sistema de biblioteca — como acessar cada um.",
    "coluna-plataformas"
  );

  criaTitulo("titulo-vida-academica", "Vida acadêmica no dia a dia", "coluna-vida-academica", 3);
  criaTexto(
    "texto-vida-academica",
    "Grade horária, monitorias, grupos de estudo e onde pedir ajuda quando travar.",
    "coluna-vida-academica"
  );
}

function montarDownloadPDF() {
  const tituloDownload = criaTitulo("titulo-download", "Leve o guia com você", "conteudo");
  tituloDownload.id = "download";
  criaTexto(
    "texto-download",
    "Preparamos uma versão em PDF com tudo isso organizado, pra consultar offline.",
    "conteudo"
  );
  // troque a URL abaixo pelo link real do PDF (pode ser um arquivo dentro
  // do próprio repositório, ex: "assets/guia-do-calouro.pdf")
  criaBotao("botao-download-pdf", "Baixar PDF do Guia", "conteudo", "assets/guia-do-calouro.pdf");
}

function montarVideos() {
  const tituloVideos = criaTitulo("titulo-videos", "Vídeos de boas-vindas", "conteudo");
  tituloVideos.id = "videos";
  criaTexto(
    "texto-videos",
    "Um tour rápido pelo campus e um recado de quem já passou pelo primeiro ano.",
    "conteudo"
  );
  // troque SEU_ID_AQUI pelo id do arquivo no Google Drive.
  // formato: https://drive.google.com/file/d/SEU_ID_AQUI/preview
  criaVideo(
    "video-boas-vindas",
    "https://drive.google.com/file/d/SEU_ID_AQUI/preview",
    "conteudo"
  );
}
