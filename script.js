const menu = [
  { name: "Espresso", price: 120 },
  { name: "Cappuccino", price: 180 },
  { name: "Latte", price: 200 },
  { name: "Mocha", price: 220 }
];

let cart = [];

const menuItems = document.getElementById("menuItems");
const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");
const cartCount = document.getElementById("cartCount");

function scrollToMenu() {
  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
}

function loadMenu() {
  menuItems.innerHTML = "";
  menu.forEach((item, index) => {
    menuItems.innerHTML += `
      <div class="card">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <button onclick="addToCart(${index})">Add to Cart</button>
      </div>
    `;
  });
}

function addToCart(index) {
  cart.push(menu[index]);
  updateCart();
}

function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, i) => {
    total += item.price;
    cartItems.innerHTML += `
      <div class="cart-item">
        ${item.name} - ₹${item.price}
        <button onclick="removeItem(${i})">X</button>
      </div>
    `;
  });

  totalPrice.textContent = `Total: ₹${total}`;
  cartCount.textContent = cart.length;
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

function checkout() {
  if (!cart.length) return;
  alert("Order placed! (Demo)");
  cart = [];
  updateCart();
}

loadMenu();
