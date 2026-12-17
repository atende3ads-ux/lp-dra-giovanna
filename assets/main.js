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
  const track = section.querySelector(".results-gallery");
  const slides = [...track.querySelectorAll("figure")];
  const counter = section.querySelector("[aria-live]");
  const controls = section.querySelector(".results-controls");
  const update = () => {
    const bounds = track.getBoundingClientRect();
    const visible = slides.filter((slide) => {
      const rect = slide.getBoundingClientRect();
      return rect.left >= bounds.left - 1 && rect.right <= bounds.right + 1;
    });
    controls.hidden = track.scrollWidth <= track.clientWidth;
    if (!visible.length) return;
    const first = slides.indexOf(visible[0]) + 1;
    const last = first + visible.length - 1;
    const label = (first === last ? "Caso " + first : "Casos " + first + " a " + last) + " de " + slides.length;
    if (counter.textContent !== label) counter.textContent = label;
  };
  const move = (step) => {
    const max = track.scrollWidth - track.clientWidth;
    const stride = slides[1].offsetLeft - slides[0].offsetLeft;
    const stops = slides.map((_, i) => Math.min(i * stride, max));
    const left = step > 0
      ? stops.find(x => x > track.scrollLeft + 1) ?? 0
      : stops.reverse().find(x => x < track.scrollLeft - 1) ?? max;
    track.scrollTo({ left, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };
  if (slides.length < 2) { controls.remove(); return; }
  controls.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => move(Number(button.dataset.step)));
  });
  track.addEventListener("keydown", (event) => {
    if (!["ArrowRight", "ArrowLeft"].includes(event.key)) return;
    event.preventDefault();
    move(event.key === "ArrowRight" ? 1 : -1);
  });
  track.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(track);
  update();
});
