// Optional real payment: paste your Paystack PUBLIC key (starts with pk_test_ or pk_live_).
// Leave it empty and "Pay now" works as a demo that just confirms the order.
// Never put a secret key (sk_...) in this file.
const PAYSTACK_KEY = "";

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("checkout-form");
  const wrap = document.getElementById("checkout-wrap");
  const done = document.getElementById("done");
  const lines = Cart.lines();

  if (!lines.length) {
    wrap.innerHTML = `<p class="no-results">Your cart is empty. <a class="link" href="shop.html">Go to the shop</a></p>`;
    return;
  }

  const total = Cart.total();
  document.getElementById("summary-items").innerHTML = lines.map(({ product: p, qty }) =>
    `<li><span>${qty} x ${p.name}</span><strong>${formatPrice(p.price * qty)}</strong></li>`).join("");
  document.getElementById("summary-total").textContent = formatPrice(total);

  // Only ask for an address when the customer chooses delivery.
  const addressRow = document.getElementById("address-row");
  function toggleAddress() {
    const delivery = form.delivery.value === "delivery";
    addressRow.hidden = !delivery;
    form.address.required = delivery;
  }
  form.addEventListener("change", toggleAddress);
  toggleAddress();

  form.addEventListener("submit", e => {
    e.preventDefault();
    const order = {
      number: "BF" + Date.now().toString().slice(-6),
      date: new Date().toLocaleString(),
      name: form.fullname.value.trim(),
      phone: form.phone.value.trim(),
      email: form.email.value.trim(),
      delivery: form.delivery.value,
      address: form.address.value.trim(),
      notes: form.notes.value.trim(),
      payment: form.payment.value,
      total,
      items: lines.map(({ product: p, qty }) => ({ id: p.id, name: p.name, qty, price: p.price })),
    };
    if (PAYSTACK_KEY && order.payment === "online") pay(order);
    else finish(order);
  });

  function pay(order) {
    const open = () => PaystackPop.setup({
      key: PAYSTACK_KEY,
      email: order.email,
      amount: Math.round(order.total * 100),   // Paystack counts in pesewas
      currency: "GHS",
      ref: order.number + "-" + Date.now(),
      callback: () => finish(order),
      onClose: () => toast("Payment was cancelled"),
    }).openIframe();
    if (window.PaystackPop) return open();
    const s = document.createElement("script");
    s.src = "https://js.paystack.co/v1/inline.js";
    s.onload = open;
    document.head.appendChild(s);
  }

  function finish(order) {
    try {
      const saved = JSON.parse(localStorage.getItem("be-favored-orders")) || [];
      saved.push(order);
      localStorage.setItem("be-favored-orders", JSON.stringify(saved));
    } catch {}
    localStorage.removeItem(CART_KEY);
    renderCart();

    const text = [
      `Hello Be Favored, this is order ${order.number}.`,
      ...order.items.map(i => `${i.qty} x ${i.name} - ${formatPrice(i.price * i.qty)}`),
      `Total: ${formatPrice(order.total)}`,
      `Name: ${order.name}, Phone: ${order.phone}`,
      order.delivery === "delivery" ? `Delivery to: ${order.address}` : "Pickup at the shop",
      order.payment === "online" ? "Payment: paid online" : "Payment: on pickup or delivery",
      order.notes ? `Notes: ${order.notes}` : "",
    ].filter(Boolean).join("\n");

    wrap.hidden = true;
    done.hidden = false;
    done.innerHTML = `
      <h2>Thank you, ${esc(order.name)}!</h2>
      <p>Your order <strong>${order.number}</strong> for ${formatPrice(order.total)} has been received.</p>
      <p>Send it to Be Favored on WhatsApp so they can confirm it with you.</p>
      <a class="btn" target="_blank" href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}">Send order on WhatsApp</a>
      <p><a class="link" href="shop.html">Keep shopping</a></p>`;
  }
});