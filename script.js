
const STORE = {
  whatsapp: "5546999999999" // SUBSTITUIR PELO WHATSAPP OFICIAL
};

const products = [
  {id:1,name:"Camiseta Liberdade Preta",price:89.90,category:"Masculino",size:["P","M","G","GG"],tag:"NOVO",story:"Feita pra quem vive o próprio corre.",image:"assets/produto-01.jpg"},
  {id:2,name:"Camiseta Essencial",price:89.90,category:"Feminino",size:["P","M","G"],tag:"NOVO",story:"Sua identidade em cada detalhe.",image:"assets/produto-02.jpg"},
  {id:3,name:"Boné Estilo Livre",price:69.90,category:"Masculino",size:["P","M","G"],tag:"NOVO",story:"O detalhe que completa seu visual.",image:"assets/produto-03.jpg"},
  {id:4,name:"Bermuda Street",price:119.90,category:"Masculino",size:["P","M","G","GG"],tag:"ÚLTIMAS PEÇAS",story:"Conforto para todos os dias.",image:"assets/produto-04.jpg"},
  {id:5,name:"Camiseta Urban",price:94.90,category:"Feminino",size:["P","M","G"],tag:"NOVO",story:"Atitude urbana sem esforço.",image:"assets/produto-05.jpg"},
  {id:6,name:"Calça Cargo",price:169.90,category:"Masculino",size:["P","M","G","GG"],tag:"DESTAQUE",story:"Funcionalidade e personalidade.",image:"assets/produto-06.jpg"},
  {id:7,name:"Regata Movimento",price:59.90,category:"Feminino",size:["P","M","G"],tag:"NOVO",story:"Leveza para acompanhar seu ritmo.",image:"assets/produto-07.jpg"},
  {id:8,name:"Moletom Livre",price:189.90,category:"Masculino",size:["P","M","G","GG"],tag:"DESTAQUE",story:"Para os dias frios.",image:"assets/produto-08.jpg"},
  {id:9,name:"Camiseta Oversized",price:99.90,category:"Feminino",size:["P","M","G","GG"],tag:"NOVO",story:"Modelagem ampla e identidade.",image:"assets/produto-09.jpg"},
  {id:10,name:"Shoulder Bag",price:79.90,category:"Masculino",size:["P","M"],tag:"NOVO",story:"Leve o essencial com você.",image:"assets/produto-10.jpg"},
  {id:11,name:"Conjunto Street",price:199.90,category:"Feminino",size:["P","M","G"],tag:"DESTAQUE",story:"Uma combinação com presença.",image:"assets/produto-11.jpg"},
  {id:12,name:"Camiseta Grafismo",price:94.90,category:"Masculino",size:["P","M","G","GG"],tag:"ÚLTIMAS PEÇAS",story:"Grafismo para quem tem atitude.",image:"assets/produto-12.jpg"}
];

let cart = [];
let category = "Todos";

const money = value =>
  value.toLocaleString("pt-BR", {
    style:"currency",
    currency:"BRL"
  });

const whatsapp = message =>
  `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(message)}`;

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const size = document.getElementById("sizeFilter").value;
  const max = Number(document.getElementById("priceFilter").value) || Infinity;
  const term = document.getElementById("searchInput").value.toLowerCase();

  const filtered = products.filter(p =>
    (category === "Todos" || p.category === category) &&
    (!size || p.size.includes(size)) &&
    p.price <= max &&
    (!term || p.name.toLowerCase().includes(term))
  );

  grid.innerHTML = filtered.map(p => `
    <article class="product-card">
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <span class="tag">${p.tag}</span>
      </div>
      <h3>${p.name}</h3>
      <p>${p.story}</p>
      <strong>${money(p.price)}</strong>
      <button data-add="${p.id}">ADICIONAR À SACOLA</button>
    </article>
  `).join("") || "<p>Nenhum produto encontrado.</p>";
}

function updateCart() {
  document.getElementById("count").textContent =
    cart.reduce((sum, item) => sum + item.qty, 0);

  document.getElementById("total").textContent =
    money(cart.reduce((sum, item) => sum + item.price * item.qty, 0));

  document.getElementById("cartItems").innerHTML =
    cart.map(item => `
      <div class="cart-item">
        <strong>${item.name}</strong>
        <p>Tamanho: ${item.size} · Quantidade: ${item.qty}</p>
        <p>${money(item.price * item.qty)}</p>
        <button data-remove="${item.id}">REMOVER</button>
      </div>
    `).join("") || "<p>Sua sacola está vazia.</p>";
}

document.getElementById("productGrid").addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (!button) return;

  const product = products.find(p => p.id === Number(button.dataset.add));

  const size = prompt(
    `Escolha o tamanho: ${product.size.join(", ")}`
  );

  if (!size) return;

  if (!product.size.includes(size.toUpperCase())) {
    alert("Tamanho inválido.");
    return;
  }

  const existing = cart.find(
    item => item.id === product.id && item.size === size.toUpperCase()
  );

  if (existing) {
    existing.qty++;
  } else {
    cart.push({...product, size:size.toUpperCase(), qty:1});
  }

  updateCart();
});

document.getElementById("cartItems").addEventListener("click", event => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;

  cart = cart.filter(item => item.id !== Number(button.dataset.remove));
  updateCart();
});

document.getElementById("cartBtn").onclick = () => {
  document.getElementById("cart").classList.add("open");
  document.getElementById("cartOverlay").classList.add("open");
};

function closeCart() {
  document.getElementById("cart").classList.remove("open");
  document.getElementById("cartOverlay").classList.remove("open");
}

document.getElementById("closeCart").onclick = closeCart;
document.getElementById("cartOverlay").onclick = closeCart;

document.getElementById("checkout").onclick = () => {
  if (!cart.length) {
    alert("Sua sacola está vazia.");
    return;
  }

  const items = cart.map(item =>
    `${item.name} | Tamanho ${item.size} | ${item.qty}x`
  ).join("\n");

  const total = cart.reduce(
    (sum,item) => sum + item.price * item.qty, 0
  );

  window.open(whatsapp(
    `Olá! Quero finalizar meu pedido:\n${items}\nSubtotal: ${money(total)}\nPodem confirmar disponibilidade e frete?`
  ), "_blank");
};

document.querySelectorAll(".filter").forEach(button => {
  button.onclick = () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    category = button.dataset.category;
    renderProducts();
  };
});

document.getElementById("sizeFilter").onchange = renderProducts;
document.getElementById("priceFilter").onchange = renderProducts;
document.getElementById("searchInput").oninput = renderProducts;

document.querySelectorAll("[data-filter]").forEach(link => {
  link.onclick = () => {
    category = link.dataset.filter;
    renderProducts();
  };
});

document.querySelectorAll("[data-kit]").forEach(button => {
  button.onclick = () => {
    window.open(whatsapp(
      `Olá! Tenho interesse no ${button.dataset.kit}. Pode me passar os tamanhos e disponibilidade?`
    ), "_blank");
  };
});

document.getElementById("searchBtn").onclick = () =>
  document.getElementById("searchPanel").classList.toggle("open");

document.getElementById("closeSearch").onclick = () =>
  document.getElementById("searchPanel").classList.remove("open");

document.getElementById("menuBtn").onclick = () =>
  document.getElementById("nav").classList.toggle("open");

document.getElementById("whatsappHeader").href =
  whatsapp("Olá! Vim pelo site da Estilo Livre Store.");

document.getElementById("whatsappFooter").href =
  whatsapp("Olá! Vim pelo site da Estilo Livre Store.");

window.addEventListener("load", () => {
  const progress = document.getElementById("progress");

  requestAnimationFrame(() => progress.style.width = "100%");

  setTimeout(() => {
    document.getElementById("loader").classList.add("done");
  }, 1850);

  setTimeout(() => {
    document.getElementById("loader").remove();
  }, 2700);
});

renderProducts();
updateCart();
