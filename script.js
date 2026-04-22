const heroSlides = [
  {
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1600&q=80",
    label: "Royal Chronograph Collection"
  },
  {
    image:
      "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&w=1600&q=80",
    label: "Platinum Elite Heritage"
  },
  {
    image:
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=1600&q=80",
    label: "Modern Sport Precision"
  }
];

const watches = [
  {
    id: "1",
    name: "Aurum Sovereign",
    brand: "Aurum",
    type: "Luxury",
    price: 9800,
    isNew: true,
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "2",
    name: "Vesper Steel Chrono",
    brand: "Vesper",
    type: "Men",
    price: 5600,
    isNew: false,
    image:
      "https://images.unsplash.com/photo-1509048191080-d2e5d70f25de?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "3",
    name: "Lumine Rose Signature",
    brand: "Lumine",
    type: "Women",
    price: 6200,
    isNew: true,
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "4",
    name: "Aurum Deepsea X",
    brand: "Aurum",
    type: "Sports",
    price: 7100,
    isNew: true,
    image:
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "5",
    name: "Neo Smart Luxe",
    brand: "Nexo",
    type: "Smart",
    price: 2900,
    isNew: true,
    image:
      "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "6",
    name: "Vesper Midnight GMT",
    brand: "Vesper",
    type: "Luxury",
    price: 8450,
    isNew: false,
    image:
      "https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "7",
    name: "Lumine Celestial Tourbillon",
    brand: "Lumine",
    type: "Luxury",
    price: 12400,
    isNew: true,
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "8",
    name: "Nexo Aero Smart Pro",
    brand: "Nexo",
    type: "Smart",
    price: 3400,
    isNew: true,
    image:
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "9",
    name: "Vesper Atlantic Diver",
    brand: "Vesper",
    type: "Sports",
    price: 6900,
    isNew: false,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "10",
    name: "Aurum Imperial Skeleton",
    brand: "Aurum",
    type: "Men",
    price: 11300,
    isNew: true,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80"
  }
];

const $ = (selector) => document.querySelector(selector);

function initPageTransitions() {
  document.body.classList.add("page-ready");
  document.querySelectorAll('a[href$=".html"], a[href="/"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      if (link.target === "_blank" || link.href.includes("#")) return;
      event.preventDefault();
      document.body.classList.remove("page-ready");
      setTimeout(() => {
        window.location.href = link.href;
      }, 220);
    });
  });
}

function initReveals() {
  const revealEls = document.querySelectorAll(".reveal");
  if (!revealEls.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  revealEls.forEach((el) => observer.observe(el));
}

function initHeroSlider() {
  const hero = $(".hero-bg");
  const label = $("#heroLabel");
  if (!hero) return;
  let idx = 0;

  const render = () => {
    const item = heroSlides[idx];
    hero.style.opacity = "0.2";
    setTimeout(() => {
      hero.style.backgroundImage = `url(${item.image})`;
      if (label) label.textContent = item.label;
      hero.style.opacity = "1";
    }, 240);
  };

  render();
  setInterval(() => {
    idx = (idx + 1) % heroSlides.length;
    render();
  }, 4200);
}

function watchCardMarkup(watch) {
  return `
    <article class="watch-card reveal">
      <a href="product.html">
        <div class="watch-media">
          <img src="${watch.image}" alt="${watch.name}" loading="lazy">
        </div>
        <div class="watch-info">
          <strong>${watch.name}</strong>
          <p>$${watch.price.toLocaleString()}</p>
        </div>
      </a>
    </article>
  `;
}

function initLatestArrivals() {
  const latestGrid = $("#latestGrid");
  if (!latestGrid) return;
  latestGrid.innerHTML = watches
    .filter((w) => w.isNew)
    .slice(0, 8)
    .map(watchCardMarkup)
    .join("");
  initReveals();
}

function initShop() {
  const shopGrid = $("#shopGrid");
  if (!shopGrid) return;

  const brandSelect = $("#filterBrand");
  const priceSelect = $("#filterPrice");
  const typeSelect = $("#filterType");
  const newSelect = $("#filterNew");

  const render = () => {
    let filtered = [...watches];
    const brand = brandSelect.value;
    const price = priceSelect.value;
    const type = typeSelect.value;
    const isNew = newSelect.value;

    if (brand !== "All") filtered = filtered.filter((w) => w.brand === brand);
    if (type !== "All") filtered = filtered.filter((w) => w.type === type);
    if (isNew === "Yes") filtered = filtered.filter((w) => w.isNew);
    if (price === "0-5000") filtered = filtered.filter((w) => w.price < 5000);
    if (price === "5000-8000")
      filtered = filtered.filter((w) => w.price >= 5000 && w.price <= 8000);
    if (price === "8000+") filtered = filtered.filter((w) => w.price > 8000);

    shopGrid.innerHTML =
      filtered.map(watchCardMarkup).join("") ||
      '<p style="color: var(--muted)">No watches matched your filters.</p>';
    initReveals();
  };

  [brandSelect, priceSelect, typeSelect, newSelect].forEach((el) =>
    el.addEventListener("change", render)
  );
  render();
}

function initProductGallery() {
  const mainImage = $("#mainProductImage");
  const thumbs = document.querySelectorAll(".thumbs button");
  if (!mainImage || !thumbs.length) return;

  thumbs.forEach((btn) => {
    btn.addEventListener("click", () => {
      thumbs.forEach((t) => t.classList.remove("active"));
      btn.classList.add("active");
      mainImage.src = btn.dataset.image;
    });
  });
}

initPageTransitions();
initHeroSlider();
initLatestArrivals();
initShop();
initProductGallery();
initReveals();
