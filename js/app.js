const PRODUCTS = {
  sushi: [
    {
      id: "philadelphia",
      name: "ФИЛАДЕЛЬФИЯ",
      price: 2500,
      desc: "Лосось, кілегейлі ірімшік",
      image: "https://images.unsplash.com/photo-1617196034183-421ce19293b2?w=600&q=80",
    },
    {
      id: "california",
      name: "КАЛИФОРНИЯ",
      price: 2200,
      desc: "Краб, авокадо, күріш",
      image: "https://images.unsplash.com/photo-1611140624818-6a1dd0f5e0e9?w=600&q=80",
    },
  ],
  pizza: [
    {
      id: "pepperoni",
      name: "ПЕППЕРОНИ",
      price: 2200,
      desc: "Моцарелла, пепперони",
      image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&q=80",
    },
    {
      id: "margherita",
      name: "МАРГАРИТА",
      price: 1900,
      desc: "Томат, моцарелла, базилик",
      image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80",
    },
  ],
  sets: [
    {
      id: "set-classic",
      name: "КЛАССИК СЕТ",
      price: 5900,
      desc: "24 дана суши, соус",
      image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=600&q=80",
    },
    {
      id: "set-family",
      name: "ОТБАСЫ СЕТ",
      price: 8500,
      desc: "Суши + пицца, 2 адамға",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
    },
  ],
};

const cart = new Map();
let activeCategory = "sushi";

const productList = document.getElementById("productList");
const tabs = document.querySelectorAll(".tab");
const menuBtn = document.getElementById("menuBtn");
const mobileNav = document.getElementById("mobileNav");
const backTop = document.getElementById("backTop");
const stickyBar = document.getElementById("stickyBar");
const toast = document.getElementById("toast");

let toastTimer;

function formatPrice(amount) {
  return amount.toLocaleString("kk-KZ") + " ₸";
}

function renderProducts(category) {
  const items = PRODUCTS[category] || [];
  productList.innerHTML = items
    .map(
      (item) => `
    <article class="product-card" data-id="${item.id}">
      <img src="${item.image}" alt="${item.name}" loading="lazy" width="600" height="375">
      <div class="product-body">
        <div class="product-header">
          <h3>${item.name}</h3>
          <span class="product-price">${formatPrice(item.price)}</span>
        </div>
        <p class="product-desc">${item.desc}</p>
        <button type="button" class="btn-cart" data-id="${item.id}" data-name="${item.name}">
          + СЕБЕТКЕ
        </button>
      </div>
    </article>
  `
    )
    .join("");

  productList.querySelectorAll(".btn-cart").forEach((btn) => {
    btn.addEventListener("click", () => addToCart(btn));
  });
}

function addToCart(btn) {
  const id = btn.dataset.id;
  const name = btn.dataset.name;
  const count = (cart.get(id) || 0) + 1;
  cart.set(id, count);

  btn.textContent = "✓ СЕБЕТТЕ";
  btn.classList.add("added");
  setTimeout(() => {
    btn.textContent = "+ СЕБЕТКЕ";
    btn.classList.remove("added");
  }, 1200);

  showToast(`${name} себетке қосылды (${count})`);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

function setActiveTab(category) {
  activeCategory = category;
  tabs.forEach((tab) => {
    const isActive = tab.dataset.category === category;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", isActive);
  });
  renderProducts(category);
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => setActiveTab(tab.dataset.category));
});

menuBtn.addEventListener("click", () => {
  const open = menuBtn.classList.toggle("is-open");
  mobileNav.classList.toggle("is-open", open);
  menuBtn.setAttribute("aria-expanded", open);
  mobileNav.setAttribute("aria-hidden", !open);
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuBtn.classList.remove("is-open");
    mobileNav.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
    mobileNav.setAttribute("aria-hidden", "true");
  });
});

backTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

stickyBar.addEventListener("click", () => {
  document.getElementById("order").scrollIntoView({ behavior: "smooth" });
});

renderProducts(activeCategory);
