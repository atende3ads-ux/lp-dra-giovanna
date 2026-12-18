// Protótipo: entradas de seção, máscara de telefone e envio para o WhatsApp.
// Nesta fase o formulário não grava nada; o envio só abre o WhatsApp com a mensagem da LP.
(() => {
  const root = document.documentElement;
  root.classList.add("js");

  // PROTÓTIPO: número de WhatsApp da bio do Instagram; confirmar com o cliente antes de publicar.
  const WHATSAPP = document.body.dataset.waNumber;

  // Entrada das partes de cada seção, em cascata, uma única vez.
  const items = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("in"));
  }

  // Botões que levam a um formulário: rola, marca a opção indicada e põe o foco no primeiro campo.
  document.querySelectorAll('a[href^="#form-"]').forEach((a) => {
    a.addEventListener("click", () => {
      const box = document.getElementById(a.getAttribute("href").slice(1));
      if (!box) return;
      if (a.dataset.pick) {
        const radio = [...box.querySelectorAll('input[type="radio"]')].find((r) => r.value === a.dataset.pick);
        if (radio) radio.checked = true;
      }
      const input = box.querySelector("input");
      if (input) setTimeout(() => input.focus({ preventScroll: true }), 650);
    });
  });

  // Máscara simples de telefone brasileiro.
  document.querySelectorAll('input[type="tel"]').forEach((input) => {
    input.addEventListener("input", () => {
      const d = input.value.replace(/\D/g, "").slice(0, 11);
      let out = d;
      if (d.length > 2) out = `(${d.slice(0, 2)}) ${d.slice(2)}`;
      if (d.length > 6) out = `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
      input.value = out;
    });
  });

  // Envio: os dados não são gravados; a pessoa segue para o WhatsApp.
  document.querySelectorAll("form[data-wa]").forEach((form) => {
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      if (!form.reportValidity()) return;
      const ok = form.querySelector(".form-ok");
      if (ok) ok.hidden = false;
      const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(form.dataset.wa)}`;
      window.open(url, "_blank", "noopener");
    });
  });

  // Formulário sem WhatsApp: no protótipo só mostra a mensagem de confirmação da copy (nada é gravado nem enviado).
  document.querySelectorAll("form[data-ok]").forEach((form) => {
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      if (!form.reportValidity()) return;
      form.querySelector(".form-ok").hidden = false;
      form.reset();
    });
  });
})();

document.querySelectorAll(".results").forEach((section) => {
  const gallery = section.querySelector(".results-gallery");
  const track = gallery.querySelector(".results-track");
  const slides = [...track.children];
  const dialog = section.querySelector("dialog");
  const image = dialog.querySelector("img");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const count = slides.length;
  let position = 0, current = 0, movement, frame, last, visible = false;
  const wrap = n => ((n % count) + count) % count;
  const paint = () => {
    track.style.transform = 'translateX(' + (-50 * wrap(position) / count) + '%)';
  };
  const paused = () => reduced.matches || gallery.matches(":active") ||
    gallery.querySelector(":focus-visible");
  function tick(now) {
    frame = null;
    if (!visible || dialog.open) return;
    if (movement) {
      const t = Math.min(1, (now - movement.start) / 450);
      position = movement.from + (movement.to - movement.from) * (1 - (1 - t) ** 3);
      if (t === 1) movement = null;
    } else if (!paused()) {
      position = wrap(position + Math.min(now - last, 80) / 16000);
    }
    last = now;
    paint();
    if (movement || !paused()) frame = requestAnimationFrame(tick);
  }
  function resume() {
    if (frame == null && visible && !dialog.open) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  function show(index) {
    current = wrap(index);
    const source = slides[current].querySelector("img");
    image.alt = source.alt;
    image.src = source.src;
  }
  slides.forEach((slide, index) => {
    const copy = slide.cloneNode(true);
    copy.setAttribute("aria-hidden", "true");
    copy.querySelector("button").tabIndex = -1;
    track.append(copy);
    for (const card of [slide, copy]) {
      card.querySelector("button").addEventListener("click", () => {
        movement = null;
        show(index);
        dialog.showModal();
      });
    }
    slide.querySelector("button").addEventListener("focus", (event) => {
      if (event.target.matches(":focus-visible")) {
        movement = null;
        position = index;
        paint();
      }
    });
  });
  gallery.classList.add("looping");
  function step(direction) {
    if (dialog.open) return show(current + direction);
    const target = Math.round(movement?.to ?? position) + direction;
    if (reduced.matches) {
      position = target;
      paint();
    } else {
      movement = { start: performance.now(), from: position, to: target };
      resume();
    }
  }
  section.querySelectorAll("[data-step]").forEach(button => {
    button.addEventListener("click", () => step(Number(button.dataset.step)));
  });
  section.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      const direction = event.key === "ArrowLeft" ? -1 : 1;
      if (!dialog.open) {
        section.querySelector('[data-step="' + direction + '"]').focus({ preventScroll: true });
      }
      step(direction);
    }
  });
  dialog.querySelector(".results-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", resume);
  gallery.addEventListener("focusout", resume);
  window.addEventListener("pointerup", resume);
  window.addEventListener("pointercancel", resume);
  reduced.addEventListener("change", resume);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    resume();
  }).observe(gallery);
});
