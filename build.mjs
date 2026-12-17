// Gera a LP da Dra. Giovanna Passerini a partir da copy aprovada (copy/dra-giovanna.txt).
// Uso: node build.mjs   →   dra-giovanna/index.html e index.html
// A copy é intocável: os textos abaixo são transcrição literal do documento.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { pageV2 } from "./layout-v2.mjs";

const ROOT = dirname(fileURLToPath(import.meta.url));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const FONTS = "https://fonts.googleapis.com/css2?family=Gilda+Display&family=Open+Sans:wght@400;500;600&display=swap";
// WhatsApp: não veio na copy; é o número do link na bio do Instagram dela, com o nono dígito.
const WA_NUMBER = "5562991327640";
// A copy não traz mensagem pronta: a conversa abre em branco.
const WA_LINK = `https://wa.me/${WA_NUMBER}`;
const INSTAGRAM = "https://www.instagram.com/dragiovannapasserini/";
const CTA = { label: "Agendar consulta pelo WhatsApp", href: WA_LINK, external: true };

const PAGES = [
  {
    slug: "dra-giovanna",
    brand: "Dra. Giovanna Passerini",
    title: "Dra. Giovanna Passerini · Médica · CRM-GO 31453",
    desc: "Na consulta, a Dra. Giovanna avalia o que mudou e orienta os próximos passos para o tratamento da obesidade ou dos sintomas da menopausa.",
    favicon: "favicon.png",
    fonts: FONTS,
    cssVersion: 5,
    waves: true,
    // A copy só prevê formulário no bloco final.
    heroForm: false,
    logo: { src: "logo-branca.png", w: 960, h: 165 },
    waNumber: WA_NUMBER,
    contact: { label: "+55 62 99132-7640", href: WA_LINK },
    nav: [
      ["#areas", "Áreas de atendimento"],
      ["#primeira-consulta", "Primeira consulta"],
      ["#quem-sou-eu", "Quem sou eu"],
      ["#depoimentos", "Depoimentos"],
    ],
    hero: {
      label: "Dra. Giovanna Passerini · Médica · CRM-GO 31453",
      // Faixa de destaques: só repete termos que já estão na copy (títulos da seção 02 e rodapé).
      bullets: [["scale", "Tratamento da obesidade"], ["leaf", "Sintomas da menopausa"], ["calendar", "Consultas particulares"]],
      h1: "Por onde começar quando o peso ou a menopausa preocupam?",
      sub: "Na consulta, a Dra. Giovanna avalia o que mudou e orienta os próximos passos para o tratamento da obesidade ou dos sintomas da menopausa.",
      cta: CTA,
      bg: { alt: "Dra. Giovanna Passerini de blazer preto no consultório" },
    },
    form: {
      aria: "Solicitar contato",
      fields: [
        ["nome", "Nome completo", "text"],
        ["whatsapp", "WhatsApp com DDD", "tel"],
      ],
      submit: "Solicitar contato",
      // Sem destino no protótipo: só mostra a mensagem da copy.
      ok: "Recebemos sua solicitação. O retorno será pelo WhatsApp que você informou.",
    },
    sections: [
      {
        type: "cards",
        id: "areas",
        cols: 2,
        label: "Áreas de atendimento",
        h2: "Quando buscar acompanhamento médico",
        text: "Da primeira avaliação à escolha do tratamento, a Dra. Giovanna considera seu histórico de saúde, o que você já tentou e o que mais interfere na sua rotina.",
        items: [
          { icon: "scale", t: "Tratamento da obesidade", d: "Se você perdeu peso e voltou a ganhar, vale contar o que funcionou na época e em que momento ficou difícil manter as mudanças. Essas informações ajudam a definir com a Dra. Giovanna por onde começar e quais objetivos são viáveis para emagrecer com saúde." },
          { icon: "leaf", t: "Sintomas da menopausa", d: "O calor começou a acordar você à noite? A menstruação passou a vir em intervalos diferentes? Na consulta, a Dra. Giovanna avalia quando essas mudanças começaram, se elas podem estar ligadas à transição para a menopausa e quais opções de cuidado fazem sentido para os sintomas que mais incomodam." },
        ],
        cta: CTA,
      },
      {
        type: "cards",
        id: "primeira-consulta",
        cols: 3,
        label: "Primeira consulta",
        h2: "O que esperar da avaliação",
        text: "Na primeira consulta, você conversa com a Dra. Giovanna sobre suas queixas e entende quais opções podem ser consideradas para o seu caso.",
        items: [
          { icon: "clipboard", t: "Seu histórico", d: "Conte quando a dificuldade começou e o que você já tentou." },
          { icon: "list", t: "Opções de tratamento", d: "A Dra. Giovanna considera sua saúde e sua rotina ao conversar com você sobre as possibilidades de cuidado." },
          { icon: "check", t: "Orientações para começar", d: "Antes de sair, você pode esclarecer por que uma conduta foi indicada e o que ela envolve no dia a dia." },
        ],
        cta: CTA,
      },
      {
        type: "about",
        id: "quem-sou-eu",
        label: "Quem sou eu",
        h2: "Sou a Dra. Giovanna Passerini",
        text: "Atendo mulheres que buscam acompanhamento para o tratamento da obesidade, o emagrecimento saudável ou os sintomas da menopausa. No meu trabalho, valorizo que você participe das decisões sobre o seu tratamento. Isso inclui ter espaço para dizer o que consegue colocar em prática e esclarecer suas dúvidas antes de seguir com uma orientação.",
        photo: { src: "giovanna-consultorio.webp", alt: "Dra. Giovanna Passerini de blazer preto, sentada à mesa do consultório", w: 720, h: 900 },
        items: [],
        cta: CTA,
      },
      {
        type: "quotes",
        id: "depoimentos",
        label: "Depoimentos",
        h2: "Como foi a consulta para outras pacientes",
        items: [1, 2, 3].map(() => ({
          quote: "[Espaço reservado no layout para relatos reais]",
          name: "",
          todo: "relato real autorizado pela paciente",
        })),
      },
      {
        type: "formsec",
        id: "agendamento",
        dark: true,
        label: "Agendamento",
        h2: "Prefere que a equipe entre em contato?",
        text: "Deixe seu nome e WhatsApp para consultar os horários disponíveis e receber informações sobre o agendamento da consulta com a Dra. Giovanna.",
      },
    ],
    footer: {
      brand: ["Dra. Giovanna Passerini · Médica · CRM-GO 31453", "Consultas particulares", "CNPJ 55.155.635/0001-50"],
      cols: [[{ title: "Instagram", lines: [["@dragiovannapasserini", INSTAGRAM]] }]],
      credit: "Protótipo para aprovação. Fotos provisórias.",
    },
  },
];

// Prévia restrita: as fotos ficam na pasta local ignorada pelo Git.
if (process.argv.includes("--preview-resultados")) {
  const page = PAGES[0];
  page.sections.splice(3, 0, {
    type: "results", id: "resultados", label: "Resultados",
    h2: "Como acompanhar a evolução do tratamento?",
    text: "O peso é apenas uma parte da avaliação. Na consulta, você pode conversar sobre mudanças nas medidas, na disposição e na rotina.",
    items: [[9, "frente e perfil"], [1, "frente e costas"], [13, "costas e perfil"], [10, "costas e perfil"]].map(([id, view]) => ({
      view, src: "data:image/jpeg;base64," + readFileSync(join(ROOT, "copy/resultados", id + ".jpg")).toString("base64")
    }))
  });
  writeFileSync(join(ROOT, "copy/resultados.html"), pageV2(page, { esc }));
  console.log("Prévia local em copy/resultados.html");
  process.exit(0);
}

for (const p of PAGES) {
  mkdirSync(join(ROOT, p.slug), { recursive: true });
  writeFileSync(join(ROOT, p.slug, "index.html"), pageV2(p, { esc }));
  console.log("ok", p.slug);
}

// Página-índice com o link do protótipo.
writeFileSync(
  join(ROOT, "index.html"),
  `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Protótipo de LP | Dra. Giovanna Passerini</title>
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="assets/img/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${FONTS}" rel="stylesheet">
<link rel="stylesheet" href="assets/v2.css?v=1">
<style>
.hub{min-height:100svh;display:flex;flex-direction:column;justify-content:center;background:var(--deep);color:#fff}
.hub img{height:auto;width:min(320px,80vw)}
.hub h1{color:#fff;max-width:18em}
.hub .card{display:flex;flex-direction:column;align-items:flex-start;gap:14px;max-width:560px;color:var(--ink)}
</style>
</head>
<body>
<main class="hub">
  <div class="wrap" style="display:grid;gap:32px">
    <img src="assets/img/logo-branca.png" alt="Dra. Giovanna Passerini" width="960" height="165">
    <h1>Protótipo da landing page da Dra. Giovanna Passerini</h1>
    <div class="card tab">
      <h3>Dra. Giovanna Passerini · Médica · CRM-GO 31453</h3>
      <p class="lede">Por onde começar quando o peso ou a menopausa preocupam?</p>
      <a class="btn" href="dra-giovanna/"><span>Abrir o protótipo</span><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></i></a>
    </div>
  </div>
</main>
</body>
</html>
`
);
console.log("ok index");
