function getCart(){
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart){
  localStorage.setItem("cart", JSON.stringify(cart));
}
/* ===== Scroll fade animation ===== */

const sections = document.querySelectorAll(".fade-section");

const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }
  });
},{threshold:0.2});

sections.forEach(sec=>observer.observe(sec));
const cartCountEl = document.getElementById("cartCount");

if(cartCountEl){
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cartCountEl.innerText = cart.reduce((sum, item) => sum + item.qty, 0);
}
//let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount(){
  if(!cartCountEl) return;
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cartCountEl.innerText = cart.reduce((sum, item) => sum + item.qty, 0);
}

updateCartCount();
window.addEventListener("scroll", () => {
  const nav = document.querySelector(".top-nav");
  if(!nav) return;

  if(window.scrollY > 80){
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});
function openBestseller(id){
  const products = JSON.parse(localStorage.getItem("allProducts"));
  const product = products.find(p => p.id === id);

  if(product){
    localStorage.setItem("currentProduct", JSON.stringify(product));
    window.location.href = "product.html";
  }
}
