const products = [
  {id:1,name:"Apel Merah",category:"Buah",price:28000,unit:"kg",desc:"Manis, renyah, dan menyegarkan.",tag:"Favorit",image:"https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=700&q=80"},
  {id:2,name:"Jeruk Mandarin",category:"Buah",price:24000,unit:"kg",desc:"Rasa manis segar kaya vitamin C.",tag:"Segar",image:"https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=700&q=80"},
  {id:3,name:"Pisang Cavendish",category:"Buah",price:18000,unit:"sisir",desc:"Lembut dan cocok untuk camilan.",tag:"Pilihan",image:"https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=700&q=80"},
  {id:4,name:"Alpukat Mentega",category:"Buah",price:32000,unit:"kg",desc:"Tekstur lembut dan creamy.",tag:"Premium",image:"https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=700&q=80"},
  {id:5,name:"Wortel Organik",category:"Sayuran",price:16000,unit:"kg",desc:"Warna cerah untuk menu sehat.",tag:"Segar",image:"https://images.unsplash.com/photo-1445282768818-728615cc910a?auto=format&fit=crop&w=700&q=80"},
  {id:6,name:"Brokoli Hijau",category:"Sayuran",price:22000,unit:"kg",desc:"Sayuran hijau kaya serat.",tag:"Favorit",image:"https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=700&q=80"},
  {id:7,name:"Tomat Merah",category:"Sayuran",price:14000,unit:"kg",desc:"Segar untuk masakan sehari-hari.",tag:"Pilihan",image:"https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=700&q=80"},
  {id:8,name:"Selada Keriting",category:"Sayuran",price:12000,unit:"ikat",desc:"Renyah untuk salad dan lalapan.",tag:"Segar",image:"https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?auto=format&fit=crop&w=700&q=80"}
];

const rupiah = value => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(value);
let cart = JSON.parse(localStorage.getItem("freshstore-cart") || "[]");
let activeCategory = "Semua";
let toastTimer;

const productGrid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartEmpty = document.getElementById("cartEmpty");
const cartSummary = document.getElementById("cartSummary");

function renderProducts(){
  const keyword = document.getElementById("searchInput").value.trim().toLowerCase();
  const filtered = products.filter(p => (activeCategory === "Semua" || p.category === activeCategory) && (p.name.toLowerCase().includes(keyword) || p.desc.toLowerCase().includes(keyword)));
  productGrid.innerHTML = filtered.map(p => `
    <article class="product-card">
      <div class="product-photo"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span></div>
      <div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><p class="product-desc">${p.desc}</p>
        <div class="product-bottom"><span class="product-price">${rupiah(p.price)} <small>/ ${p.unit}</small></span><button class="add-button" data-add="${p.id}" aria-label="Tambah ${p.name}">+</button></div>
      </div>
    </article>`).join("");
  document.getElementById("emptyState").classList.toggle("hidden", filtered.length !== 0);
}
function saveCart(){localStorage.setItem("freshstore-cart",JSON.stringify(cart));renderCart();}
function addToCart(id){
  const item = cart.find(x=>x.id===id);
  if(item)item.qty++;else cart.push({id,qty:1});
  saveCart();showToast("Produk berhasil ditambahkan ke keranjang!");
}
function changeQty(id,delta){
  const item=cart.find(x=>x.id===id);if(!item)return;
  item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);
  saveCart();
}
function removeItem(id){cart=cart.filter(x=>x.id!==id);saveCart();showToast("Produk dihapus dari keranjang.");}
function getCartDetails(){
  return cart.map(item=>({...products.find(p=>p.id===item.id),qty:item.qty})).filter(item=>item.id);
}
function renderCart(){
  const details=getCartDetails();
  const count=details.reduce((sum,item)=>sum+item.qty,0);
  const total=details.reduce((sum,item)=>sum+item.price*item.qty,0);
  document.getElementById("cartCount").textContent=count;
  cartEmpty.classList.toggle("hidden",details.length>0);
  cartSummary.classList.toggle("hidden",details.length===0);
  cartItems.innerHTML=details.map(item=>`
    <div class="cart-row"><img src="${item.image}" alt="${item.name}">
      <div><h4>${item.name}</h4><p>${rupiah(item.price)} / ${item.unit}</p>
        <div class="qty-control"><button data-qty="${item.id}" data-delta="-1" aria-label="Kurangi">−</button><span>${item.qty}</span><button data-qty="${item.id}" data-delta="1" aria-label="Tambah">+</button></div>
      </div><button class="remove-item" data-remove="${item.id}" aria-label="Hapus ${item.name}">×</button>
    </div>`).join("");
  document.getElementById("cartSubtotal").textContent=rupiah(total);
  document.getElementById("cartTotal").textContent=rupiah(total);
  document.getElementById("checkoutTotal").textContent=rupiah(total);
}
function openCart(){cartDrawer.classList.add("open");overlay.classList.add("show");cartDrawer.setAttribute("aria-hidden","false");}
function closeCart(){cartDrawer.classList.remove("open");overlay.classList.remove("show");cartDrawer.setAttribute("aria-hidden","true");}
function showToast(message){
  const toast=document.getElementById("toast");toast.textContent=message;toast.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2400);
}
document.getElementById("categoryTabs").addEventListener("click",e=>{
  const btn=e.target.closest("[data-category]");if(!btn)return;
  activeCategory=btn.dataset.category;
  document.querySelectorAll(".category-tab").forEach(b=>b.classList.toggle("active",b===btn));
  renderProducts();
});
document.getElementById("searchInput").addEventListener("input",renderProducts);
productGrid.addEventListener("click",e=>{const btn=e.target.closest("[data-add]");if(btn)addToCart(Number(btn.dataset.add));});
cartItems.addEventListener("click",e=>{
  const qty=e.target.closest("[data-qty]"),remove=e.target.closest("[data-remove]");
  if(qty)changeQty(Number(qty.dataset.qty),Number(qty.dataset.delta));
  if(remove)removeItem(Number(remove.dataset.remove));
});
document.getElementById("openCart").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
document.getElementById("startShopping").addEventListener("click",()=>{closeCart();document.getElementById("products").scrollIntoView({behavior:"smooth"});});
overlay.addEventListener("click",closeCart);
document.getElementById("checkoutButton").addEventListener("click",()=>{closeCart();document.getElementById("checkoutModal").classList.add("show");});
document.getElementById("closeCheckout").addEventListener("click",()=>document.getElementById("checkoutModal").classList.remove("show"));
document.getElementById("checkoutModal").addEventListener("click",e=>{if(e.target.id==="checkoutModal")e.currentTarget.classList.remove("show");});
document.getElementById("checkoutForm").addEventListener("submit",e=>{
  e.preventDefault();
  if(cart.length===0){showToast("Keranjang masih kosong.");return;}
  const form=new FormData(e.currentTarget);
  const details=getCartDetails();
  const total=details.reduce((sum,item)=>sum+item.price*item.qty,0);
  const order={orderId:"FS"+Date.now().toString().slice(-7),date:new Date().toLocaleString("id-ID"),customer:{name:form.get("name"),phone:form.get("phone"),address:form.get("address"),note:form.get("note")},items:details,total};
  const orders=JSON.parse(localStorage.getItem("freshstore-orders")||"[]");
  orders.unshift(order);localStorage.setItem("freshstore-orders",JSON.stringify(orders));
  cart=[];saveCart();e.currentTarget.reset();document.getElementById("checkoutModal").classList.remove("show");
  showToast("Pesanan "+order.orderId+" berhasil dibuat! (simulasi)");
  alert("Terima kasih, "+order.customer.name+"!\nPesanan "+order.orderId+" berhasil dibuat.\nTotal: "+rupiah(total)+"\n\nIni adalah simulasi checkout FreshStore.");
});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("show"));
document.querySelectorAll(".main-nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("show")));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();
