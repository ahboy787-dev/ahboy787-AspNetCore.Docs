const products = [
  { name: "អាវ Casual", category: "fashion", icon: "👕", price: 18, oldPrice: 24, tag: "ថ្មី" },
  { name: "កាបូប", category: "fashion", icon: "🛍️", price: 14, oldPrice: 20, tag: "-30%" },
  { name: "កាសឆ្លើយតប", category: "electronics", icon: "🎧", price: 35, oldPrice: 45, tag: "ពេញនិយម" },
  { name: "នាឡិកាឆ្លាតវៃ", category: "electronics", icon: "⌚", price: 52, oldPrice: 65, tag: "ថ្មី" },
  { name: "តុបតែងមុខ", category: "beauty", icon: "💄", price: 16, oldPrice: 22, tag: "-25%" },
  { name: "ទឹកអប់ផ្កា", category: "beauty", icon: "🧴", price: 28, oldPrice: null, tag: "ថ្មី" },
  { name: "ស្បែកជើងកីឡា", category: "fashion", icon: "👟", price: 42, oldPrice: 58, tag: "-20%" },
  { name: "អាដាប់ទ័រ", category: "electronics", icon: "🔌", price: 12, oldPrice: null, tag: "ថ្មី" }
];

const grid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const toast = document.getElementById("toast");
let cartItems = 0;

function renderProducts(filter = "all") {
  const visible = filter === "all" ? products : products.filter((product) => product.category === filter);
  grid.innerHTML = visible.map((product) => `
    <article class="product-card" data-category="${product.category}">
      <div class="product-image">
        <span class="product-tag">${product.tag}</span>
        <span>${product.icon}</span>
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <div class="product-meta">
          <div>
            <span class="price">$${product.price}</span>
            ${product.oldPrice ? `<span class="old-price">$${product.oldPrice}</span>` : ""}
          </div>
          <button class="add-cart" type="button" aria-label="បន្ថែម ${product.name} ទៅកន្ត្រក" data-name="${product.name}">+</button>
        </div>
      </div>
    </article>
  `).join("");
}

renderProducts();

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderProducts(button.dataset.filter);
  });
});

document.querySelectorAll(".category-card").forEach((card) => {
  card.addEventListener("click", () => {
    const category = card.dataset.category;
    document.querySelectorAll(".filter").forEach((item) => {
      item.classList.toggle("active", item.dataset.filter === category);
    });
    const matchingFilter = Array.from(document.querySelectorAll(".filter"))
      .find((item) => item.dataset.filter === category);
    renderProducts(category);
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  });
});

grid.addEventListener("click", (event) => {
  const button = event.target.closest(".add-cart");
  if (!button) return;
  cartItems += 1;
  cartCount.textContent = cartItems;
  toast.textContent = `បានបន្ថែម ${button.dataset.name} ទៅកន្ត្រក`;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 1800);
});

const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
