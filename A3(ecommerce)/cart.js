const container = document.getElementById("cartItems");
const totalEl = document.getElementById("cartTotal");
const emptyEl = document.getElementById("emptyCart");

function renderCart(){
  const cart = getCart();
  const summary = document.querySelector(".cart-summary");

  if(cart.length === 0){
    container.style.display = "none";
    summary.style.display = "none";
    document.querySelector(".cart-actions").style.display = "none";
    emptyEl.style.display = "flex";
    return;
  }

  emptyEl.style.display = "none";
  container.style.display = "grid";
  summary.style.display = "block";

  container.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    const subtotal = item.price * item.qty;
    total += subtotal;

    container.innerHTML += `
      <div class="cart-item">
        <img src="${item.img}">
        <div>
          <h3>${item.name}</h3>
          <p>₹${item.price}</p>

          <div class="qty-box">
            <button onclick="changeQty(${item.id}, -1)">−</button>
            <span>${item.qty}</span>
            <button onclick="changeQty(${item.id}, 1)">+</button>
          </div>

          <p class="subtotal">Subtotal: ₹${subtotal}</p>
          <button onclick="removeItem(${item.id})">Remove</button>
        </div>
      </div>
    `;
  });

  totalEl.innerText = "Total: ₹" + total;
}

function changeQty(id, delta){
  let cart = getCart();

  const item = cart.find(p => p.id === id);
  if(!item) return;

  item.qty += delta;

  if(item.qty <= 0){
    cart = cart.filter(p => p.id !== id);
  }

  saveCart(cart);
  renderCart();
  updateCartCount();
}
function removeItem(id){
  let cart = getCart();
  cart = cart.filter(item => item.id !== id);
  saveCart(cart);
  renderCart();
  updateCartCount();
}
function clearCart(){
  saveCart([]);
  renderCart();
  updateCartCount();
}

renderCart();