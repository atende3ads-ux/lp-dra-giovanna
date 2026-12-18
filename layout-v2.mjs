// Layout v2: diagramação de LP no padrão 3ADS (container de 1180px, cabeçalhos de seção
// centralizados com rótulo, cards com ícone, botão com seta). Mesmo modelo das LPs da Elementar.
// O conteúdo de cada página fica em build.mjs; aqui ficam só os modelos das seções.

const I = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',
  card: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',
  percent: '<path d="M6 18 18 6"/><circle cx="7.5" cy="7.500" r="2.500"/><circle cx="16.5" cy="16.500" r="2.500"/>',
  tag: '<path d="M4 4h7l9 9-7 7-9-9z"/><circle cx="8.5" cy="8.500" r="1.300"/>',
  split: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M9.300 5v14M14.700 5v14"/>',
  users: '<circle cx="9" cy="8" r="3.500"/><path d="M3 20a6 6 0 0 1 12 0M16 5a3.500 3.500 0 0 1 0 7M21 20a6 6 0 0 0-4-5.600"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.500-4.500"/>',
  face: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path d="M9 10v1M15 10v1M12 10v3h-1M9.500 15.500a3.500 3.500 0 0 0 5 0"/>',
  gauge: '<path d="M4 18a8 8 0 1 1 16 0"/><path d="M12 18l4-6"/><circle cx="12" cy="18" r="1"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01"/>',
  receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
  forward: '<path d="M4 6l7 6-7 6zM13 6l7 6-7 6z"/>',
  phone: '<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>',
  mobile: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  whatsapp: '<path fill="currentColor" stroke="none" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.23-.65.08-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.69.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35M12 21.8c-1.77 0-3.51-.48-5.02-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.77 9.77 0 0 1-1.5-5.21C2.16 6.55 6.57 2.14 12 2.14a9.83 9.83 0 0 1 0 19.66M12 0C5.4 0 .03 5.37.03 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.19-1.62A11.97 11.97 0 1 0 12 0"/>',
  scale: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.500 9a5 5 0 0 1 7 0M12 9.500l1.500-2"/>',
  leaf: '<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14"/><path d="M5 19c3-5 6-8 10-10"/>',
  heart: '<path d="M12 20s-7-4.500-7-10a4 4 0 0 1 7-2.500A4 4 0 0 1 19 10c0 5.500-7 10-7 10z"/>',
  bolt: '<path d="M13 3 5 13h6l-1 8 8-10h-6z"/>',
  clipboard: '<rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 5V3h6v2M9 11h6M9 15h4"/>',
  refresh: '<path d="M20 11a8 8 0 0 0-14-4.500L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4.500L20 15M20 20v-5h-5"/>',
  shield: '<path d="M12 3l8 3v6c0 4.500-3.200 8-8 9-4.800-1-8-4.500-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  quote: '<path d="M10 7H6v6h4v-2a4 4 0 0 1-4 5M18 7h-4v6h4v-2a4 4 0 0 1-4 5"/>',
  pin: '<path d="M12 21s7-6.200 7-11a7 7 0 0 0-14 0c0 4.800 7 11 7 11z"/><circle cx="12" cy="10" r="2.500"/>',
  android: '<path d="M6 10h12v7a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2zM7 10a5 5 0 0 1 10 0M8 4l1.500 2.500M16 4l-1.500 2.500M3.500 11v5M20.500 11v5"/>',
  apple: '<path d="M16 3c0 2-1.500 3.500-3.500 3.500C12.500 4.500 14 3 16 3zM18.500 16.500c-1 2.500-2.300 4.500-4 4.500-1 0-1.500-.6-2.700-.6s-1.800.6-2.700.6c-2 0-4.600-4-4.600-7.500 0-3 1.900-4.800 4-4.800 1.200 0 2.200.8 3 .8s2-.9 3.500-.9c1.300 0 2.500.7 3.200 1.800-2.700 1.600-2.300 5.100.3 6.100z"/>',
};

export function pageV2(p, { esc }) {
  const svg = (name) => `<svg viewBox="0 0 24 24">${I[name]}</svg>`;
  const ico = (name, cls = "ico") => `<span class="${cls}" aria-hidden="true">${svg(name)}</span>`;
  const img = ({ src, alt = "", w, h, eager = false }) =>
    `<img src="../assets/img/${src}" alt="${esc(alt)}" width="${w}" height="${h}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`;
  // Botão principal: sempre o mesmo desenho. `pick` pré-seleciona uma opção do formulário.
  // O botão aceita um texto ou { label, href, external }.
  const cta = (c) => (typeof c === "string" ? btn(c) : btn(c.label, c));
  const btn = (label, { href = "#form-final", cls = "", pick = "", external = false } = {}) =>
    `<a class="btn${cls ? " " + cls : ""}" href="${esc(href)}"${pick ? ` data-pick="${esc(pick)}"` : ""}${external ? ' target="_blank" rel="noopener"' : ""}><span>${esc(label)}</span><i aria-hidden="true">${svg("arrow")}</i></a>`;
  const pill = (t, icon) => `<p class="pill">${icon ? ico(icon, "pill-ico") : ""}${esc(t)}</p>`;
  const todo = (t) => (t ? `<span class="todo">A confirmar: ${esc(t)}</span>` : "");
  const head = (s, { center = true } = {}) => `
      <header class="head${center ? " head-center" : ""}">
        ${pill(s.label)}
        <h2 class="rv">${esc(s.h2)}</h2>
        <span class="rule" aria-hidden="true"></span>
        ${s.text ? `<p class="lede rv" style="--d:1">${esc(s.text)}</p>` : ""}
      </header>`;

  const form = (id, { title = true } = {}) => {
    const f = p.form;
    const auto = { nome: "name", whatsapp: "tel", email: "email", cidade: "address-level2" };
    return `<div class="form card tab rv" id="${id}">
        ${title && f.title ? `<h2 class="form-title">${esc(f.title)}</h2>` : ""}
        <form ${f.wa ? `data-wa="${esc(f.wa)}"` : "data-ok"} aria-label="${esc(f.aria)}" novalidate>
          ${f.fields
            .map(
              ([name, label, type]) =>
                `<div><label for="${id}-${name}">${esc(label)}</label><input id="${id}-${name}" name="${name}" type="${type}" autocomplete="${auto[name]}"${type === "tel" ? ' inputmode="tel"' : ""} required></div>`
            )
            .join("\n          ")}
          ${
            f.group
              ? `<fieldset>
            <legend>${esc(f.group[0])}</legend>
            <div class="chips">
              ${f.group[1].map((o) => `<label class="chip"><input type="radio" name="interesse" value="${esc(o)}" required><span>${esc(o)}</span></label>`).join("\n              ")}
            </div>
          </fieldset>`
              : ""
          }
          ${(f.checks || [])
            .map(
              (c) =>
                `<label class="check full"><input type="checkbox" name="${c.name}"${c.required ? " required" : ""}><span>${esc(c.label)}${c.required ? "" : " <em>(opcional)</em>"}</span></label>${c.todo ? `<p class="full">${todo(c.todo)}</p>` : ""}`
            )
            .join("\n          ")}
          <button class="btn full" type="submit"><span>${esc(f.submit)}</span><i aria-hidden="true">${svg("arrow")}</i></button>
          <p class="form-ok" role="status" hidden>${esc(f.ok || "Abrimos o WhatsApp em uma nova aba para você continuar o atendimento.")}</p>
          ${f.note ? `<p class="form-note full">${esc(f.note)}</p>` : ""}
        </form>
      </div>`;
  };

  const S = {
    // Grade de cards com ícone; cada card pode ter botão próprio.
    cards: (s, cls) => `
  <section class="${cls}" id="${s.id}">
    <div class="wrap">${head(s)}
      <ul class="grid${s.cols}">
        ${s.items
          .map(
            (it, i) =>
              `<li class="card tab rv" style="--d:${i % s.cols}">${ico(it.icon)}<h3>${esc(it.t)}</h3><p>${esc(it.d)}</p>${todo(it.todo)}${it.cta ? btn(it.cta, { pick: it.pick }) : ""}</li>`
          )
          .join("\n        ")}
      </ul>
      ${s.cta ? `<div class="cta-row rv">${cta(s.cta)}</div>` : ""}
    </div>
  </section>`,

    // Imagem à esquerda e lista de itens em linhas.
    rows: (s, cls) => `
  <section class="${cls} sec-round" id="${s.id}">
    <div class="wrap">${head(s)}
      <div class="services">
        <div class="services-photo ${s.photo.cls || ""} rv">${img(s.photo)}</div>
        <ul class="rows">
          ${s.items.map((it, i) => `<li class="card side rv" style="--d:${i % 3}"><div><h3>${esc(it.t)}</h3>${ico(it.icon, "ico ico-sm")}</div><p>${esc(it.d)}</p></li>`).join("\n          ")}
        </ul>
      </div>
    </div>
  </section>`,

    // Foto do profissional, texto e diferenciais.
    about: (s, cls) => `
  <section class="${cls} sec-round" id="${s.id}">
    <div class="wrap about">
      <div class="about-photo rv">${img(s.photo)}</div>
      <div class="about-text">${head(s, { center: false })}
        ${s.items.length ? `<ul class="points">
          ${s.items.map((it, i) => `<li class="rv" style="--d:${i}">${ico(it.icon, "ico ico-sm")}<div><h3>${esc(it.t)}</h3><p>${esc(it.d)}</p></div></li>`).join("\n          ")}
        </ul>` : ""}
        <div class="rv" style="--d:3">${cta(s.cta)}</div>
      </div>
    </div>
  </section>`,

    results: (s, cls) => {
      const arrows = `<div class="results-arrows">
        <button type="button" data-step="-1" aria-label="Caso anterior">${svg("arrow")}</button>
        <button type="button" data-step="1" aria-label="Próximo caso">${svg("arrow")}</button>
      </div>`;
      return `
  <section class="${cls}" id="resultados" aria-label="Resultados">
    <div class="wrap results">
      ${head(s).trimStart()}
      <div class="results-gallery" role="group" aria-label="Comparativos de antes e depois">
        <div class="results-track">
        ${s.items.map((item, i) => `<figure>
          <figcaption><span>Antes</span><span>Depois</span></figcaption>
          <img src="../assets/img/resultados/caso-${i + 1}.jpg" alt="Caso ${i + 1}, comparação de ${esc(item.view)} em dois momentos" width="${item.w}" height="${item.h}" loading="lazy">
          <button type="button" class="results-open" aria-label="Ampliar caso ${i + 1}" aria-haspopup="dialog"></button>
        </figure>`).join("")}
        </div>
      </div>
      ${arrows}
      <dialog class="results-view" aria-label="Comparativo ampliado">
        <button type="button" class="results-close" aria-label="Fechar" autofocus>×</button>
        <figure aria-live="polite">
          <figcaption><span>Antes</span><span>Depois</span></figcaption>
          <img alt="">
        </figure>
        ${arrows}
      </dialog>
      <p class="results-note">As fotos mostram casos individuais. O resultado pode variar, e as mudanças podem ser menores que o esperado ou não se manter. Converse com a médica sobre os benefícios, os riscos e as alternativas para o seu caso.</p>
    </div>
  </section>`;
    },

    // Depoimentos (aguardando os textos autorizados).
    quotes: (s, cls) => `
  <section class="${cls}" id="${s.id}">
    <div class="wrap">${head(s)}
      <ul class="grid3">
        ${s.items
          .map(
            (it, i) =>
              `<li class="card tab quote rv" style="--d:${i}">${ico("quote")}<p class="quote-text">${esc(it.quote)}</p>${it.name ? `<p class="quote-name">${esc(it.name)}</p>` : ""}${todo(it.todo)}</li>`
          )
          .join("\n        ")}
      </ul>
    </div>
  </section>`,

    // Bloco do formulário (repetição do formulário da primeira dobra).
    formsec: (s, cls) => `
  <section class="${cls} formsec${s.dark ? " formsec-dark" : ""}" id="${s.id}">
    <div class="wrap">
      <div class="card final-card">
        <div class="final-text">${head(s, { center: false })}
          ${s.photo ? `<div class="final-photo ${s.photo.cls || ""} rv" style="--d:2">${img(s.photo)}</div>` : ""}
          ${
            s.alt
              ? `<p class="alt rv" style="--d:2"><span>${esc(s.alt.label)}</span><a href="${esc(s.alt.href)}" target="_blank" rel="noopener">${ico("whatsapp", "ico ico-sm")}${esc(s.alt.number)}</a>${todo(s.alt.todo)}</p>`
              : ""
          }
        </div>
        ${form("form-final", { title: false })}
      </div>
    </div>
  </section>`,

    faq: (s, cls) => `
  <section class="${cls}" id="${s.id}">
    <div class="wrap wrap-narrow">${head(s)}
      <div class="faq">
        ${s.items.map(([q, a], i) => `<details class="card rv"${i < 2 ? " open" : ""}><summary><h3>${esc(q)}</h3><i aria-hidden="true"></i></summary><p>${esc(a)}</p></details>`).join("\n        ")}
      </div>
    </div>
  </section>`,

    // Aplicativo: texto, lojas e imagem do app.
    app: (s, cls) => `
  <section class="${cls}" id="${s.id}">
    <div class="wrap">
      <div class="card app">
        <div class="app-text">${head(s, { center: false })}
          <p class="app-avail rv" style="--d:2">${esc(s.avail)}</p>
          <div class="stores rv" style="--d:2">
            ${s.stores.map((st) => `<a class="store" href="${esc(st.href)}" target="_blank" rel="noopener">${ico(st.icon, "store-ico")}<span>${esc(st.label)}</span></a>`).join("\n            ")}
          </div>
          <p class="form-note rv" style="--d:3">${esc(s.note)}</p>
        </div>
        <div class="app-photo rv" style="--d:1">${img(s.photo)}</div>
      </div>
    </div>
  </section>`,
  };

  // Fundo alternado claro / tonalizado.
  // Divisória em onda: os cantos de baixo de cada seção já vêm na cor da seção seguinte.
  const tone = (s, i) => (s.dark ? "deep" : i % 2 ? "tone" : "bg");
  const wave = (next) => {
    const shape = '<svg viewBox="0 0 539 74" preserveAspectRatio="none"><path d="M539 0H260.619C221.871 0 183.694 9.29933 149.312 27.1333L111.308 46.8667C76.9256 64.7007 38.7481 74 0 74H539V0Z"/></svg>';
    return `<div class="wave" style="--next:var(--${next})" aria-hidden="true">${shape}${shape}</div>`;
  };
  const sections = p.sections
    .map((s, i) => {
      const html = S[s.type](s, `sec${i % 2 ? " sec-tone" : ""}`);
      if (!p.waves) return html;
      const nxt = p.sections[i + 1];
      const next = nxt ? tone(nxt, i + 1) : "deep";
      if (next === tone(s, i)) return html;
      return html.replace('<section class="', '<section class="has-wave ').replace(/<\/section>\s*$/, `  ${wave(next)}\n  </section>`);
    })
    .join("\n");

  const h = p.hero;
  const f = p.footer;
  return `<!doctype html>
<html lang="pt-BR" data-lp="${p.slug}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="../assets/img/${p.favicon}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${p.fonts}" rel="stylesheet">
<link rel="stylesheet" href="../assets/v2.css?v=${p.cssVersion}">
</head>
<body data-wa-number="${p.waNumber}">
<header class="top">
  <div class="wrap">
    <a class="top-logo" href="#" aria-label="${esc(p.brand)}">${img({ ...p.logo, alt: p.brand, eager: true })}</a>
    <nav class="top-nav" aria-label="Seções">
      ${p.nav.map(([href, t]) => `<a href="${href}">${esc(t)}</a>`).join("\n      ")}
    </nav>
    <a class="top-tel" href="${esc(p.contact.href)}" target="_blank" rel="noopener">${ico("whatsapp", "top-ico")}<span>${esc(p.contact.label)}</span></a>
  </div>
</header>

<main>
  <section class="hero${h.bg ? " hero-bg has-wave" : ""}">
    ${h.bg
      ? `<div class="hero-art" role="img" aria-label="${esc(h.bg.alt)}"></div>`
      : `<div class="hero-photo" aria-hidden="true">${img({ ...h.photo, alt: "", eager: true })}</div>`}
    <div class="wrap hero-grid">
      <div class="hero-copy">
        ${pill(h.label, h.icon)}
        ${h.kicker ? `<p class="kicker">${esc(h.kicker)}</p>` : ""}
        <h1>${esc(h.h1)}</h1>
        <span class="rule" aria-hidden="true"></span>
        <p class="lede">${esc(h.sub)}</p>
        <div class="hero-cta">
          ${btn(h.cta.label, { href: h.cta.href, external: !!h.cta.external })}
          ${h.note ? `<small>${esc(h.note)}</small>` : ""}
        </div>
      </div>
      ${h.bg ? "" : `<div class="hero-photo-m">${img({ ...h.photo, eager: true })}</div>`}
      ${p.heroForm === false ? "" : form("form-hero")}
    </div>
    ${h.bullets ? `<ul class="hero-bullets">${h.bullets.map(([icon, t]) => `<li>${ico(icon, "ico ico-sm")}<span>${esc(t)}</span></li>`).join("")}</ul>` : ""}
    ${h.bg && p.waves ? wave("bg") : ""}
  </section>
${sections}
</main>

<footer class="foot">
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-brand">${img({ ...p.logo, alt: p.brand })}${f.brand.map((l, i) => (i ? esc(l) : `<strong>${esc(l)}</strong>`)).join("<br>")}</div>
      ${f.cols
        .map(
          (c) =>
            `<div>${c
              .map(
                (b) =>
                  `<p><strong>${esc(b.title)}</strong>${b.lines.map((l) => (typeof l === "string" ? esc(l) : `<a href="${esc(l[1])}">${esc(l[0])}</a>`)).join("<br>")}</p>`
              )
              .join("")}</div>`
        )
        .join("\n      ")}
    </div>
    ${f.notice ? `<p class="foot-notice"><strong>${esc(f.notice[0])}</strong>${esc(f.notice[1])}</p>` : ""}
    <div class="foot-credits">
      <span>${esc(f.credit)}</span>
      <a class="foot-developer" href="https://3ads.com.br/">Desenvolvido por 3ADS</a>
    </div>
  </div>
</footer>
<script src="../assets/main.js?v=5" defer></script>
</body>
</html>
`;
}
