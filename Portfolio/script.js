// ===== Featured Carousel (特色作品輪播) =====
(() => {
  const items = [
    { src: "img/g-1.jpg", title: "特色作品｜作品精選", note: "點擊可前往 Featured Works" },
    { src: "img/g-2.jpg", title: "特色作品｜作品精選", note: "點擊可前往 Featured Works" },
    { src: "img/g-3.jpg", title: "特色作品｜作品精選", note: "點擊可前往 Featured Works" },
    { src: "img/g-4.jpg", title: "特色作品｜作品精選", note: "點擊可前往 Featured Works" },
    { src: "img/g-5.jpg", title: "特色作品｜作品精選", note: "點擊可前往 Featured Works" },
  ];

  const imgEl = document.getElementById("carImg");
  const titleEl = document.getElementById("carTitle");
  const noteEl = document.getElementById("carNote");
  const dotsEl = document.getElementById("carDots");
  const prevBtn = document.querySelector(".car-prev");
  const nextBtn = document.querySelector(".car-next");

  if (!imgEl || !dotsEl || !prevBtn || !nextBtn) return; // 不在頁面就不跑

  let idx = 0;
  let timer = null;
  const intervalMs = 3500;

  function renderDots() {
    dotsEl.innerHTML = items
      .map((_, i) => `<button class="car-dot ${i === idx ? "is-active" : ""}" data-i="${i}" aria-label="切到第 ${i + 1} 張"></button>`)
      .join("");
  }

  function show(i) {
    idx = (i + items.length) % items.length;
    const it = items[idx];
    imgEl.src = it.src;
    imgEl.alt = it.title || "特色作品預覽";
    titleEl.textContent = it.title || "特色作品";
    noteEl.textContent = it.note || "";
    renderDots();
  }

  function next() { show(idx + 1); }
  function prev() { show(idx - 1); }

  function start() {
    stop();
    timer = setInterval(next, intervalMs);
  }

  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  // controls
  nextBtn.addEventListener("click", () => { next(); start(); });
  prevBtn.addEventListener("click", () => { prev(); start(); });

  dotsEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".car-dot");
    if (!btn) return;
    const i = Number(btn.dataset.i);
    if (Number.isFinite(i)) { show(i); start(); }
  });

  // hover pause (桌機友好)
  const car = document.querySelector(".carousel");
  car.addEventListener("mouseenter", stop);
  car.addEventListener("mouseleave", start);

  show(0);
  start();
})();
