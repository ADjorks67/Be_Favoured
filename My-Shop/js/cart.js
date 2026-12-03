// Shared cart logic: stored in localStorage so it persists across pages.
const CART_KEY = "be-favored-cart";
const WHATSAPP_NUMBER = "233557630061";   // Be Favored's WhatsApp number
const FREE_DELIVERY_FROM = 300;           // change this to the amount Be Favored chooses

const Cart = {
  items() {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || {}; }
    catch { return {}; }
  },
  save(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    renderCart();
  },
  add(id) {
    const items = this.items();
    items[id] = (items[id] || 0) + 1;
    this.save(items);
  },
  setQty(id, qty) {
    const items = this.items();
    if (qty <= 0) delete items[id];
    else items[id] = qty;
    this.save(items);
  },
  count() {
    return Object.values(this.items()).reduce((a, b) => a + b, 0);
  },
  lines() {
    return Object.entries(this.items())
      .map(([id, qty]) => ({ product: PRODUCTS.find(p => p.id === Number(id)), qty }))
      .filter(e => e.product);
  },
  total() {
    return this.lines().reduce((sum, e) => sum + e.product.price * e.qty, 0);
  },
};

function renderCart() {
  document.querySelectorAll("[data-cart-count]").forEach(el => { el.textContent = Cart.count(); });

  const list = document.getElementById("cart-items");
  if (!list) return;
  const lines = Cart.lines();
  const total = Cart.total();

  list.innerHTML = lines.length ? lines.map(({ product: p, qty }) => `
    <li class="cart-item">
      <div class="cart-thumb">${productMedia(p)}</div>
      <div class="cart-info">
        <strong>${p.name}</strong>
        <span>${formatPrice(p.price)}</span>
      </div>
      <div class="qty">
        <button aria-label="Decrease" data-qty="${p.id}" data-delta="-1">−</button>
        <span>${qty}</span>
        <button aria-label="Increase" data-qty="${p.id}" data-delta="1">+</button>
      </div>
    </li>`).join("") : `<p class="cart-empty">Your cart is empty. Add something you like.</p>`;

  document.getElementById("cart-total").textContent = formatPrice(total);

  // Free-delivery message and progress bar
  const text = document.getElementById("ship-text");
  const fill = document.getElementById("ship-fill");
  if (text) {
    const left = FREE_DELIVERY_FROM - total;
    text.textContent = !lines.length
      ? `Free delivery on orders over ${formatPrice(FREE_DELIVERY_FROM)}`
      : left > 0 ? `You are ${formatPrice(left)} away from free delivery` : "You have free delivery!";
    fill.style.width = Math.min(100, (total / FREE_DELIVERY_FROM) * 100) + "%";
  }
}

function toast(message) {
  let el = document.querySelector(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    el.setAttribute("role", "status");
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), 1800);
}

function openCart(open) {
  document.body.classList.toggle("cart-open", open);
  document.getElementById("cart").setAttribute("aria-hidden", String(!open));
}

document.addEventListener("click", e => {
  const add = e.target.closest("[data-add]");
  if (add) {
    const p = PRODUCTS.find(p => p.id === Number(add.dataset.add));
    Cart.add(p.id);
    toast(`${p.name} added to cart`);
    return;
  }

  const qtyBtn = e.target.closest("[data-qty]");
  if (qtyBtn) {
    const id = Number(qtyBtn.dataset.qty);
    Cart.setQty(id, (Cart.items()[id] || 0) + Number(qtyBtn.dataset.delta));
    return;
  }

  if (e.target.closest("[data-cart-open]")) openCart(true);
  if (e.target.closest("[data-cart-close]")) openCart(false);

  if (e.target.closest("[data-checkout]")) {
    if (Cart.count() === 0) return toast("Your cart is empty");
    location.href = "checkout.html";
  }

  if (e.target.closest(".nav-toggle")) {
    document.querySelector(".nav-links").classList.toggle("open");
  }
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") openCart(false);
});

window.addEventListener("storage", e => { if (e.key === CART_KEY) renderCart(); });

document.addEventListener("DOMContentLoaded", () => {
  const foot = document.querySelector(".cart-foot");
  if (foot && !document.getElementById("ship")) {
    foot.insertAdjacentHTML("beforebegin",
      `<div class="ship" id="ship"><p id="ship-text"></p><div class="ship-track"><div id="ship-fill"></div></div></div>`);
  }
  renderCart();
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});