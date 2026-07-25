

function updateCartCount(){
  const el = document.getElementById("cartCount");
  if(!el) return;

  const cart = getCart();
  el.innerText = cart.reduce((sum,item)=>sum+item.qty,0);
}

// URL CATEGORY
const params = new URLSearchParams(window.location.search);
const category = params.get("category");

// PRODUCTS
const products = [

  // POTTERY
  {id:1,name:"Terracotta Tulsi Vrindavan", price:899, category:"pottery", img:"images/pottery/tulsi.jpg"},
  {id:2,name:"Clay Pot(Set of 3)", price:1299, category:"pottery", img:"images/pottery/vase2.jpg"},
  {id:3,name:"Handpainted Madhubani Pots(Set of 3)", price:1499, category:"pottery", img:"images/pottery/handpainted.jpg"},
  {id:4,name:"Classic Bowl", price:699, category:"pottery", img:"images/pottery/bowl.jpg"},
  {id:5,name:"Decorative Ceramic Pots(Set of 5)", price:1099, category:"pottery", img:"images/pottery/ceramic.jpg"},
  {id:6,name:"Rustic Vase(Set of 2)", price:1199, category:"pottery", img:"images/pottery/yellow_vase.jpg"},

  // TEXTILES
  {id:7,name:"Handwoven Rug(Beige)", price:599, category:"textiles", img:"images/textile/rug.jpg"},
  {id:8,name:"Handwoven Pillow", price:799, category:"textiles", img:"images/textile/lotus_cover.jpg"},
  {id:9,name:"Handwover Rug(Red-Blue)", price:899, category:"textiles", img:"images/textile/rug2.jpg"},
  {id:10,name:"Floral Cushion Set", price:1299, category:"textiles", img:"images/textile/floral.jpg"},
  {id:11,name:"Block Print Cushion(Set of 6)", price:999, category:"textiles", img:"images/textile/cushion.jpg"},
  {id:12,name:"Embroderied Table Cloth", price:1399, category:"textiles", img:"images/textile/dining.jpg"},

  // LAMPS
  {id:13,name:"Brass Lamp", price:1499, category:"lamps", img:"images/lamps/lamp.jpg"},
  {id:14,name:"Vintage Lantern", price:1699, category:"lamps", img:"images/lamps/lamp2.jpg"},
  {id:15,name:"Antique Wall Lamp", price:1899, category:"lamps", img:"images/lamps/lamp3.jpg"},
  {id:16,name:"Hanging Oil Lamp", price:1299, category:"lamps", img:"images/lamps/candle.jpg"},
  {id:17,name:"Golden Table Lamp", price:1799, category:"lamps", img:"images/lamps/diya.jpg"},
  {id:18,name:"Traditional Diya Lamp", price:899, category:"lamps", img:"images/lamps/lamp2.jpg"},

  // WALL ART
  {id:19,name:"Wall Hanging", price:1199, category:"wallart", img:"images/wall/wall.jpg"},
  {id:20,name:"Carved Panel", price:1899, category:"wallart", img:"images/wall/wall2.jpg"},
  {id:21,name:"Heritage Frame Art", price:1599, category:"wallart", img:"images/wall/wall_flower.jpg"},
  {id:22,name:"Traditional Motif Set", price:1999, category:"wallart", img:"images/wall/wall_plate.jpg"},
  {id:23,name:"Mughal Floral Frame", price:1499, category:"wallart", img:"images/wall/wall_tabla.jpg"},
  {id:24,name:"Royal Arch Artwork", price:1699, category:"wallart", img:"images/wall/wallart.jpg"},
   {id:25,name:"Royal Arch Artwork", price:1699, category:"wallart", img:"images/wall/walldecor.jpg"},
    {id:26,name:"Royal Arch Artwork", price:1699, category:"wallart", img:"images/wall/watch.jpg"},
     {id:27,name:"Royal Arch Artwork", price:1699, category:"wallart", img:"images/wall/wooden.jpg"},
      {id:28,name:"Royal Arch Artwork", price:1699, category:"wallart", img:"images/wall/ganesha.jpg"},
];

localStorage.setItem("allProducts", JSON.stringify(products));


// FILTER BY CATEGORY
const categoryItems = category 
  ? products.filter(p => p.category === category)
  : products;


const grid = document.getElementById("shopGrid") || null;


// RENDER PRODUCTS
function render(list){
  grid.innerHTML = "";
  list.forEach((p,i)=>{
    grid.innerHTML += `
      <div class="product-card">
  <div class="product-img" onclick="openProduct(${i})">
    <img src="${p.img}">
  </div>
  <h3>${p.name}</h3>
  <p>₹${p.price}</p>
  <button onclick="addToCart(${i})">Add to Cart</button>
</div>
    `;
  });
}

render(categoryItems);

// ADD TO CART
function addToCart(index){
   let cart = getCart();
  const product = categoryItems[index];

  const existing = cart.find(item => item.id === product.id);

  if(existing){
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      img: product.img,
      qty: 1
    });
  }

  saveCart(cart);
  updateCartCount();
  renderCart();   // important if you're on cart page

   // 🌿 Elegant toast notification
  const toast = document.createElement("div");
  toast.textContent = `${product.name} added to cart 🛒`;

  toast.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    background: #8b5a3c;
    color: white;
    padding: 14px 26px;
    border-radius: 40px;
    font-size: 15px;
    box-shadow: 0 12px 30px rgba(0,0,0,.25);
    z-index: 9999;
    opacity: 0;
    transform: translateY(20px);
    transition: .4s ease;
  `;

  document.body.appendChild(toast);
    requestAnimationFrame(()=>{
    toast.style.opacity = 1;
    toast.style.transform = "translateY(0)";
  });

  setTimeout(()=>{
    toast.style.opacity = 0;
    toast.style.transform = "translateY(20px)";
    setTimeout(()=>toast.remove(),400);
  },2000);
}


// PRODUCT PAGE
function openProduct(index){
  localStorage.setItem("currentProduct", JSON.stringify(categoryItems[index]));
  window.location.href = "product.html";
}

// PRICE FILTER
document.getElementById("priceFilter").addEventListener("change", e=>{
  let value = e.target.value;
  let filtered = categoryItems;

  if(value==="low") filtered = categoryItems.filter(p=>p.price<800);
  if(value==="mid") filtered = categoryItems.filter(p=>p.price>=800 && p.price<=1500);
  if(value==="high") filtered = categoryItems.filter(p=>p.price>1500);

  render(filtered);
});

// SEARCH
document.getElementById("searchBox").addEventListener("input", e=>{
  const term = e.target.value.toLowerCase();
  const filtered = categoryItems.filter(p =>
    p.name.toLowerCase().includes(term)
  );
  render(filtered);
});

updateCartCount();


