// Be Favored products. Add salePrice to any product to put it on sale (the values below are examples).
const PRODUCTS = [
  { id: 1, name: "5pc Ceramic & Bamboo Matcha Tea Set", category: "Ceramics", price: 220, image: "images/matcha-set.jpg", featured: true, description: "Complete matcha set in ceramic and bamboo." },
  { id: 2, name: "Ceramic Tea For One", category: "Ceramics", price: 50, salePrice: 45, image: "images/tea-for-one.jpg", featured: false, description: "380ml teapot and 260ml cup with saucer." },
  { id: 3, name: "Gold Mirror Ceramic Mug with Bamboo Lid", category: "Ceramics", price: 35, image: "images/gold-mirror-mug.jpg", featured: false, description: "300ml mug with a bamboo lid and spoon." },
  { id: 4, name: "2pc Matte Cream Soap Dispenser & Tumbler Set", category: "Ceramics", price: 45, image: "images/soap-set.jpg", featured: false, description: "Unglazed dolomite ceramic bathroom set." },
  { id: 5, name: "650ml Ribbed Glass Tumbler with Leather Sleeve", category: "Glassware", price: 22, image: "images/leather-glass.jpg", featured: false, description: "Splash-proof lid and reusable glass straw." },
  { id: 6, name: "Amber Ribbed Can Glass Tumbler", category: "Glassware", price: 16, salePrice: 14, image: "images/amber-can-glass.jpg", featured: false, description: "500ml can-shaped glass with a reusable glass straw." },
  { id: 7, name: "2pc Red Cherry Heart Glass Cup Set", category: "Glassware", price: 48, image: "images/cherry-cups.jpg", featured: true, description: "Two heart-shaped 350ml cups with smoke handles." },
  { id: 8, name: "600ml Vintage Embossed Glass Cup", category: "Glassware", price: 70, image: "images/vintage-glass.jpg", featured: false, description: "Embossed glass with a bamboo lid and glass straw." },
  { id: 9, name: "Black Stainless Steel Vacuum Tumbler 600ml", category: "Stainless Steel", price: 75, image: "images/black-steel-tumbler.jpg", featured: true, description: "Double wall vacuum insulated travel tumbler." },
  { id: 10, name: "50oz Manna Sawyer Steel Bottle", category: "Stainless Steel", price: 200, image: "images/manna-sawyer-bottle.jpg", featured: false, description: "Double wall stainless steel bottle for all-day cold." },
  { id: 11, name: "500ml Titanium Vacuum Tumbler", category: "Stainless Steel", price: 60, image: "images/titanium-tumbler.jpg", featured: false, description: "Double wall tumbler with a coffee-labelled strap." },
  { id: 12, name: "3pc Black & Gold Diary Gift Set", category: "Executive Essentials", price: 280, image: "images/diary-gift-set.jpg", featured: true, description: "Diary, pen and 8GB flash drive in a black gift box." },
  { id: 13, name: "3pc Black Executive Tumbler Gift Set", category: "Executive Essentials", price: 250, salePrice: 230, image: "images/black-tumbler-set.jpg", featured: false, description: "Stemless vacuum tumbler and accessories in a black box." },
  { id: 14, name: "Natural Bamboo 3pc Executive Ink Refill Set", category: "Executive Essentials", price: 160, image: "images/bamboo-ink-set.jpg", featured: false, description: "Bamboo pen set with ink refills in a brown box." },
  // To add a product: copy a line above, give it the next id, and save its photo in the images folder.
];

// price = what the customer pays (the sale price if there is one); regularPrice = the old price shown crossed out.
PRODUCTS.forEach(p => { p.regularPrice = p.price; if (p.salePrice) p.price = p.salePrice; });

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
  return "₵" + n.toFixed(2);
}

function productMedia(p) {
  return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
}

function priceHTML(p) {
  return `<span class="price">${formatPrice(p.price)}</span>` +
    (p.salePrice ? `<span class="was">${formatPrice(p.regularPrice)}</span>` : "");
}

function productCard(p) {
  return `
    <article class="card">
      <a class="card-media" href="product.html?id=${p.id}">${productMedia(p)}${p.salePrice ? '<span class="sale-badge">Sale</span>' : ""}</a>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-title"><a href="product.html?id=${p.id}">${p.name}</a></h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <div>${priceHTML(p)}</div>
          <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>`;
}