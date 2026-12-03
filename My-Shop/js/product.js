document.addEventListener("DOMContentLoaded", () => {
  const box = document.getElementById("product-detail");
  const id = Number(new URLSearchParams(location.search).get("id"));
  const p = PRODUCTS.find(x => x.id === id);

  if (!p) {
    box.innerHTML = `<p class="no-results">Product not found. <a class="link" href="shop.html">Back to the shop</a></p>`;
    return;
  }

  document.title = p.name + " — Be Favored";
  const msg = encodeURIComponent(`Hello Be Favored, I am interested in: ${p.name} - ${formatPrice(p.price)}`);
  let related = PRODUCTS.filter(x => x.category === p.category && x.id !== p.id);
  if (!related.length) related = PRODUCTS.filter(x => x.id !== p.id);

  box.innerHTML = `
    <a class="link" href="shop.html?category=${encodeURIComponent(p.category)}">Back to ${p.category}</a>
    <div class="pd">
      <div class="pd-media">${productMedia(p)}${p.salePrice ? '<span class="sale-badge">Sale</span>' : ""}</div>
      <div class="pd-info">
        <p class="card-cat">${p.category}</p>
        <h1>${p.name}</h1>
        <div class="pd-price">${priceHTML(p)}</div>
        <p class="lead">${p.description}</p>
        <div class="pd-actions">
          <button class="btn" data-add="${p.id}">Add to cart</button>
          <a class="btn btn-ghost" target="_blank" href="https://wa.me/${WHATSAPP_NUMBER}?text=${msg}">Ask on WhatsApp</a>
        </div>
      </div>
    </div>
    <h2 class="pd-more">You may also like</h2>
    <div class="grid">${related.slice(0, 4).map(productCard).join("")}</div>`;
});