const PHONE = "918669391416", PRICE = 59;
// To add or rename a design, edit this list. Image files sit beside index.html.
const products = [
  {name:"Golden Sun Peaks", img:"golden-sun.jpg", cat:"Mountain", text:"Layered peaks and a gold sun reflected in still water."},
  {name:"Golden Moon Night", img:"golden-moon.jpg", cat:"Mountain", text:"A gold moon over dark blue mountains and a starry sky."},
  {name:"Boho Coast", img:"boho-coast.jpg", cat:"Boho", text:"A warm coastal view framed by leaves and soft shapes."},
  {name:"Boho Palm", img:"boho-palm.jpg", cat:"Boho", text:"Palm leaves, a terracotta sun and flowing shapes."},
  {name:"Forest Valley", img:"forest-valley.jpg", cat:"Forest", text:"Pine forest, a lake and a winding golden path."}
];
const $ = id => document.getElementById(id);
let cat = "All";
const cart = new Set();
try { JSON.parse(localStorage.getItem("cart") || "[]").forEach(i => products[i] && cart.add(i)); } catch (e) {}

// WhatsApp can't attach a picture from a link, so the message carries the image address.
function orderLink(ids) {
  const lines = ids.map(i => `${products[i].name} - ₹${PRICE}\n${new URL(products[i].img, location.href).href}`);
  const msg = `Hello Signature Studio, I want to order:\n\n${lines.join("\n\n")}\n\nTotal: ₹${ids.length * PRICE}`;
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
}
const orderButton = (ids, label) => `<a class="btn" target="_blank" rel="noopener" href="${orderLink(ids)}">${label}</a>`;
const addButton = i => `<button data-add="${i}">${cart.has(i) ? "Added to cart" : "Add to cart"}</button>`;

function renderGrid() {
  const q = $("search").value.trim().toLowerCase();
  const shown = products.map((p, i) => [p, i]).filter(([p]) =>
    (cat === "All" || p.cat === cat) && `${p.name} ${p.cat} ${p.text}`.toLowerCase().includes(q));
  $("grid").innerHTML = shown.map(([p, i]) => `<article>
    <img src="${p.img}" alt="${p.name}" data-view="${i}">
    <h3>${p.name}</h3><p>₹${PRICE}</p>
    <div class="actions">${orderButton([i], "Order on WhatsApp")}${addButton(i)}<button data-view="${i}">View details</button></div>
  </article>`).join("");
  $("empty").hidden = shown.length > 0;
  $("filters").innerHTML = ["All", "Mountain", "Boho", "Forest"].map(c =>
    `<button data-cat="${c}" class="${c === cat ? "on" : ""}">${c}</button>`).join("");
}
function renderCart() {
  const ids = [...cart];
  $("count").textContent = ids.length;
  $("cart").innerHTML = `<h2>Your cart</h2>` + (ids.length
    ? ids.map(i => `<div class="row"><span>${products[i].name} - ₹${PRICE}</span><button data-remove="${i}">Remove</button></div>`).join("")
      + `<p>Total: ₹${ids.length * PRICE}</p>${orderButton(ids, "Order on WhatsApp")} `
    : `<p>Your cart is empty. Add a design to order.</p>`) + `<button data-close>Close</button>`;
}
function update() {
  try { localStorage.setItem("cart", JSON.stringify([...cart])); } catch (e) {}
  renderGrid(); renderCart();
}
document.addEventListener("click", e => {
  const el = e.target.closest("button, img[data-view]");
  if (!el) return;
  const d = el.dataset;
  if (d.cat) { cat = d.cat; renderGrid(); }
  if (d.add) { cart.add(+d.add); update(); el.textContent = "Added to cart"; }
  if (d.remove) { cart.delete(+d.remove); update(); }
  if (d.view) {
    const i = +d.view, p = products[i];
    $("detail").innerHTML = `<img src="${p.img}" alt="${p.name}"><h2>${p.name}</h2><p>${p.text}</p><p>Digital file, ₹${PRICE}</p>
      <div class="actions">${orderButton([i], "Order on WhatsApp")}${addButton(i)}<button data-close>Close</button></div>`;
    $("detail").showModal();
  }
  if (el.id === "cartBtn") $("cart").showModal();
  if ("close" in d) el.closest("dialog").close();
});
$("search").addEventListener("input", renderGrid);
update();
