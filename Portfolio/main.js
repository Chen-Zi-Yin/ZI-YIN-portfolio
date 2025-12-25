(() => {
  const preview = document.getElementById('hoverPreview');
  const hpImg = document.getElementById('hpImg');
  const hpTag = document.getElementById('hpTag');
  const hpDesc = document.getElementById('hpDesc');

  if (!preview || !hpImg || !hpTag || !hpDesc) return;

  const cards = document.querySelectorAll('.project-card[data-img]');
  if (!cards.length) return;

  let active = null;
  let hideTimer = null;

  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

  const positionByMouse = (evt) => {
    const pad = 14;     // 距離視窗邊界
    const gap = 18;     // 距離滑鼠
    const rect = preview.getBoundingClientRect();

    let x = evt.clientX + gap;
    let y = evt.clientY + gap;

    x = clamp(x, pad, window.innerWidth - rect.width - pad);
    y = clamp(y, pad, window.innerHeight - rect.height - pad);

    preview.style.left = `${x}px`;
    preview.style.top = `${y}px`;
  };

  const show = (card, evt) => {
    const img = card.dataset.img;
    const tag = card.dataset.tag || '';
    const desc = card.dataset.desc || '';

    if (!img) return;

    active = card;

    hpImg.src = img;
    hpTag.textContent = tag;
    hpDesc.innerHTML = desc; // 你喜歡 hr 的話，desc 內也可放 <hr>

    preview.classList.add('is-on');
    preview.setAttribute('aria-hidden', 'false');

    positionByMouse(evt);
  };

  const move = (evt) => {
    if (!active) return;
    positionByMouse(evt);
  };

  const hide = () => {
    active = null;
    preview.classList.remove('is-on');
    preview.setAttribute('aria-hidden', 'true');
  };

  cards.forEach(card => {
    card.addEventListener('mouseenter', (evt) => {
      if (hideTimer) clearTimeout(hideTimer);
      show(card, evt);
    });

    card.addEventListener('mousemove', move);

    card.addEventListener('mouseleave', () => {
      hideTimer = setTimeout(hide, 80);
    });
  });

  window.addEventListener('scroll', () => {
    if (preview.classList.contains('is-on')) hide();
  }, { passive: true });

  window.addEventListener('resize', () => {
    if (preview.classList.contains('is-on')) hide();
  });
})();

(() => {
  const imgEl = document.getElementById("carImg");
  const titleEl = document.getElementById("carTitle");
  const dotsEl = document.getElementById("carDots");
  const prevBtn = document.querySelector(".car-prev");
  const nextBtn = document.querySelector(".car-next");

  // 任一元素不存在就直接退出（避免影響其他功能）
  if (!imgEl || !titleEl || !dotsEl || !prevBtn || !nextBtn) return;

  // 你要輪播的清單（可自行增減）
  const slides = [
    { src: "img/g-1.jpg", title: "特色作品" },
    { src: "img/g-2.jpg", title: "特色作品" },
    { src: "img/g-3.jpg", title: "特色作品" },
    { src: "img/g-4.jpg", title: "特色作品" },
    { src: "img/g-5.jpg", title: "特色作品" },
    { src: "img/g-6.png", title: "特色作品" },
  ].filter(s => s.src); // 保險

  // 如果你其實只有 g-1，也不會壞
  let idx = 0;
  let timer = null;
  const INTERVAL = 3200;

  const renderDots = () => {
    dotsEl.innerHTML = "";
    slides.forEach((_, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "car-dot" + (i === idx ? " is-active" : "");
      b.setAttribute("aria-label", `第 ${i + 1} 張`);
      b.addEventListener("click", () => go(i, true));
      dotsEl.appendChild(b);
    });
  };

  const render = () => {
    imgEl.src = slides[idx].src;
    titleEl.textContent = slides[idx].title || "";
    renderDots();
  };

  const go = (nextIndex, userAction = false) => {
    idx = (nextIndex + slides.length) % slides.length;
    render();

    // 使用者手動操作 → 重新計時，避免「剛點完立刻被自動切走」
    if (userAction) restartAuto();
  };

  const next = (userAction = false) => go(idx + 1, userAction);
  const prev = (userAction = false) => go(idx - 1, userAction);

  const startAuto = () => {
    stopAuto();
    // 少於2張不需要輪播
    if (slides.length < 2) return;
    timer = window.setInterval(() => next(false), INTERVAL);
  };

  const stopAuto = () => {
    if (timer) window.clearInterval(timer);
    timer = null;
  };

  const restartAuto = () => {
    startAuto();
  };

  // 綁定按鈕
  nextBtn.addEventListener("click", () => next(true));
  prevBtn.addEventListener("click", () => prev(true));

  // 滑鼠移上去暫停，移開繼續（更像作品集的「高級感」）
  const carousel = document.querySelector(".carousel");
  if (carousel) {
    carousel.addEventListener("mouseenter", stopAuto);
    carousel.addEventListener("mouseleave", startAuto);
  }

  // 首次啟動
  render();
  startAuto();
})();

// ===== Aerial Rescue page: hotspots + modal + swap main image =====
(() => {
  const hero = document.getElementById("arHero");
  const modal = document.getElementById("arModal");
  const mImg = document.getElementById("arModalImg");
  const mTitle = document.getElementById("arModalTitle");
  const mDesc = document.getElementById("arModalDesc");
  if (!hero || !modal) return; // 不是飛行器頁就不跑

  const openModal = (title, img, text) => {
    mTitle.textContent = title || "";
    mDesc.textContent = text || "";
    mImg.src = img || "";
    mImg.alt = title || "細節圖";
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  hero.addEventListener("click", (e) => {
    const btn = e.target.closest(".hotspot");
    if (!btn) return;
    openModal(btn.dataset.title, btn.dataset.img, btn.dataset.text);
  });

  modal.addEventListener("click", (e) => {
    if (e.target.closest("[data-close='1']")) closeModal();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.getAttribute("aria-hidden") === "false") closeModal();
  });

  // thumbs swap main image
  const mainImg = hero.querySelector(".hero-img");
  document.querySelectorAll(".thumb[data-swap]").forEach((b) => {
    b.addEventListener("click", () => {
      const src = b.getAttribute("data-swap");
      if (!src || !mainImg) return;
      mainImg.src = src;
    });
  });
})();

// ===== Aerial Rescue: hotspot detail switch =====
(() => {
  const heroImg = document.getElementById("heroImg");
  const detailTitle = document.getElementById("detailTitle");
  const detailDesc = document.getElementById("detailDesc");
  const detailImg = document.getElementById("detailImg");
  const detailBullets = document.getElementById("detailBullets");

  if (!heroImg || !detailTitle || !detailDesc || !detailImg || !detailBullets) return;

  const DETAILS = {
    a4: {
      title: "伸縮側翼（a-4）",
      desc:
        "側翼採伸縮式結構，讓產品在「收納/部署」之間快速切換。部署時延伸接觸面，提升穩定性與操作容錯；收納時縮回，降低體積、避免勾掛並提升攜行性。",
      img: "../img/a-4.jpg",
      bullets: [
        "<b>目的：</b>部署時提供更大支撐/操作面，提升穩定性。",
        "<b>為什麼這樣放：</b>伸縮點設在握持結構延伸線上，符合直覺操作路徑。",
        "<b>使用情境：</b>狹窄空間先收納通過，抵達作業點再快速展開。"
      ]
    }
    // 你之後要加 a2/a3/a5/a6，就照 a4 格式新增即可
  };

  const hotspots = document.querySelectorAll(".hotspot[data-key]");
  hotspots.forEach(btn => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.key;
      const d = DETAILS[key];
      if (!d) return;

      detailTitle.textContent = d.title;
      detailDesc.textContent = d.desc;
      detailImg.src = d.img;

      detailBullets.innerHTML = d.bullets.map(x => `<li>${x}</li>`).join("");
    });
  });
})();
