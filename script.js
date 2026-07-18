/* script.js
  Shared for all pages
  - products data (free images)
  - render carousel, categories, products
  - cart/wishlist/localStorage
  - login/signup (localStorage)
  - order/checkout
*/

/* -------------------------
   Sample data (free images)
   ------------------------- */
const PRODUCTS = [
  {id:1,name:"Floral Midi Dress",price:1199,mrp:1499,discount:20,category:"Dresses",img:"https://images.pexels.com/photos/373965/pexels-photo-373965.jpeg"},
  {id:2,name:"Pink Ruffle Top",price:699,mrp:899,discount:22,category:"Tops",img:"https://images.pexels.com/photos/206445/pexels-photo-206445.jpeg"},
  {id:3,name:"Casual Tee",price:399,mrp:499,discount:20,category:"Tops",img:"https://images.pexels.com/photos/428338/pexels-photo-428338.jpeg"},
  {id:4,name:"High Waist Jeans",price:1499,mrp:1999,discount:25,category:"Bottoms",img:"https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg"},
  {id:5,name:"Evening Gown",price:2999,mrp:4999,discount:40,category:"Dresses",img:"https://images.pexels.com/photos/1030916/pexels-photo-1030916.jpeg"},
  {id:6,name:"A-line Skirt",price:899,mrp:1099,discount:18,category:"Bottoms",img:"https://images.pexels.com/photos/3686771/pexels-photo-3686771.jpeg"},
  {id:7,name:"Canvas Handbag",price:1299,mrp:1799,discount:28,category:"Accessories",img:"https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg"},
  {id:8,name:"Stylish Sunglasses",price:599,mrp:799,discount:25,category:"Accessories",img:"https://images.pexels.com/photos/46710/pexels-photo-46710.jpeg"},
  {id:9,name:"Summer Shorts",price:499,mrp:699,discount:29,category:"Bottoms",img:"https://images.pexels.com/photos/4778636/pexels-photo-4778636.jpeg"}
];

const CATEGORIES = [
  {id:"Dresses",title:"Dresses",img:"https://images.pexels.com/photos/1030916/pexels-photo-1030916.jpeg"},
  {id:"Tops",title:"Tops & Shirts",img:"https://images.pexels.com/photos/206445/pexels-photo-206445.jpeg"},
  {id:"Bottoms",title:"Bottoms",img:"https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg"},
  {id:"Accessories",title:"Accessories",img:"https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg"}
];

const CAROUSEL_SLIDES = [
  {img:"https://images.pexels.com/photos/3806766/pexels-photo-3806766.jpeg",title:"Summer Sale",sub:"Up to 50% off"},
  {img:"https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg",title:"New Arrivals",sub:"Trending now"},
  {img:"https://images.pexels.com/photos/6311393/pexels-photo-6311393.jpeg",title:"Festive Collection",sub:"Style & sparkle"}
];

/* -------------------------
   UTIL: localStorage helpers
   ------------------------- */
function getLocal(key,def){ try{ return JSON.parse(localStorage.getItem(key)) ?? def; } catch(e){ return def; } }
function setLocal(key,val){ localStorage.setItem(key, JSON.stringify(val)); }

/* cart & wishlist */
function getCart(){ return getLocal('fh_cart',[]); }
function setCart(c){ setLocal('fh_cart',c); }
function getWishlist(){ return getLocal('fh_wishlist',[]); }
function setWishlist(w){ setLocal('fh_wishlist',w); }

/* auth */
function getUsers(){ return getLocal('fh_users',[]); }
function setUsers(u){ setLocal('fh_users',u); }
function getCurrentUser(){ return localStorage.getItem('fh_currentUser') || null; }
function setCurrentUser(email){ if(email) localStorage.setItem('fh_currentUser',email); else localStorage.removeItem('fh_currentUser'); }

/* -------------------------
   NAVBAR: updates + hamburger
   ------------------------- */
function updateNavbarUI(){
  const loginLink = document.getElementById('nav-login');
  const logoutLink = document.getElementById('nav-logout');
  if(!loginLink || !logoutLink) return;
  if(getCurrentUser()){
    loginLink.style.display = 'none';
    logoutLink.style.display = 'inline-block';
    logoutLink.onclick = () => { setCurrentUser(null); updateNavbarUI(); window.location = 'index.html'; }
  } else {
    loginLink.style.display = 'inline-block';
    logoutLink.style.display = 'none';
  }
}
document.addEventListener('click', (e)=>{
  // close mobile nav if clicked outside
  const nav = document.getElementById('nav-links');
  if(!nav) return;
  if(e.target && e.target.id==='hamburger'){ nav.style.display = (nav.style.display==='flex'?'none':'flex'); }
});

/* initialize nav on DOM ready */
document.addEventListener('DOMContentLoaded',()=> updateNavbarUI() );

/* -------------------------
   CAROUSEL (home)
   ------------------------- */
function renderCarousel(){
  const el = document.getElementById('carousel');
  if(!el) return;
  el.innerHTML = '';
  CAROUSEL_SLIDES.forEach((s,idx)=>{
    const slide = document.createElement('div');
    slide.className = 'slide';
    slide.dataset.index = idx;
    slide.innerHTML = `<img src="${s.img}" alt="${s.title}" /><div class="slide-caption" style="position:absolute; left:24px; bottom:24px; color:white; text-shadow:0 4px 10px rgba(0,0,0,0.4);">
      <h2 style="margin:0">${s.title}</h2><p style="margin:6px 0 0">${s.sub}</p>
    </div>`;
    el.appendChild(slide);
  });
  // simple slider: translateX
  let current=0;
  function show(i){
    const slides = el.querySelectorAll('.slide');
    slides.forEach((s,idx)=> s.style.transform = `translateX(${100*(idx-i)}%)`);
  }
  show(0);
  const next = document.getElementById('next-slide');
  const prev = document.getElementById('prev-slide');
  if(next) next.onclick = ()=> { current = (current+1)%CAROUSEL_SLIDES.length; show(current); };
  if(prev) prev.onclick = ()=> { current = (current-1+CAROUSEL_SLIDES.length)%CAROUSEL_SLIDES.length; show(current); };
  // auto-advance
  setInterval(()=>{ current=(current+1)%CAROUSEL_SLIDES.length; show(current); }, 5000);
}

/* -------------------------
   CATEGORIES
   ------------------------- */
function renderCategoriesGrid(){
  const el = document.getElementById('category-grid');
  if(!el) return;
  el.innerHTML='';
  CATEGORIES.forEach(cat=>{
    const card = document.createElement('div');
    card.className='category-card';
    card.innerHTML = `<img src="${cat.img}" alt="${cat.title}" /><h3>${cat.title}</h3>`;
    card.onclick = ()=> { window.location='categories.html'; localStorage.setItem('fh_selectedCategory', cat.id); };
    el.appendChild(card);
  });
}
function renderCategoriesLarge(){
  const el = document.getElementById('category-grid-large');
  if(!el) return;
  el.innerHTML='';
  CATEGORIES.forEach(cat=>{
    const node = document.createElement('div');
    node.className='category-card';
    node.style.display='flex';
    node.innerHTML = `<img src="${cat.img}" alt="${cat.title}" style="height:200px" /><div style="padding:12px"><h3>${cat.title}</h3><p class="muted">Explore ${cat.title.toLowerCase()}</p><button class="button-link" onclick="filterByCategory('${cat.id}')">Shop</button></div>`;
    el.appendChild(node);
  });
}
function filterByCategory(catId){
  localStorage.setItem('fh_selectedCategory', catId);
  window.location = 'categories.html';
}

/* -------------------------
   PRODUCTS rendering
   ------------------------- */
function renderProductsGrid(containerId, list){
  const cont = document.getElementById(containerId);
  if(!cont) return;
  cont.innerHTML = '';
  list.forEach(p=>{
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      ${p.discount? `<div class="discount-badge">${p.discount}% OFF</div>` : ''}
      <img src="${p.img}" alt="${p.name}" />
      <h4>${p.name}</h4>
      <p class="price">₹${p.price}</p>
      ${p.mrp? `<p class="mrp">₹${p.mrp}</p>` : ''}
      <div class="quick-actions">
        <button class="btn-small" onclick="addToCart(${p.id})">Add</button>
        <button class="btn-small secondary" onclick="addToWishlist(${p.id})">♡</button>
      </div>
    `;
    cont.appendChild(card);
  });
}

/* -------------------------
   Offer page
   ------------------------- */
function renderOffers(){
  const el = document.getElementById('offers-grid');
  if(!el) return;
  const offers = PRODUCTS.filter(p=>p.discount && p.discount>=20).sort((a,b)=>b.discount-a.discount);
  renderProductsGrid('offers-grid', offers);
}

/* -------------------------
   Categories page products
   ------------------------- */
function renderCategoryProducts(){
  const el = document.getElementById('category-products');
  if(!el) return;
  const sel = localStorage.getItem('fh_selectedCategory') || 'Dresses';
  const list = PRODUCTS.filter(p=>p.category===sel);
  renderProductsGrid('category-products', list);
}

/* -------------------------
   Home product list + filters
   ------------------------- */
function renderHomeProducts(maxPrice){
  let list = PRODUCTS.slice();
  if(maxPrice) list = list.filter(p=>p.price <= Number(maxPrice));
  renderProductsGrid('product-grid', list);
}

/* -------------------------
   Cart & Wishlist functions
   ------------------------- */
function addToCart(id){
  const cart = getCart();
  if(!cart.includes(id)) cart.push(id);
  setCart(cart);
  alert('Added to cart');
}
function removeFromCart(id){
  setCart(getCart().filter(i=>i!==id));
  renderCartItems();
}
function addToWishlist(id){
  const w = getWishlist();
  if(!w.includes(id)) w.push(id);
  setWishlist(w);
  alert('Added to wishlist');
}
function removeFromWishlist(id){
  setWishlist(getWishlist().filter(i=>i!==id));
  renderWishlist();
}

/* render cart items */
function renderCartItems(){
  const container = document.getElementById('cart-items');
  if(!container) return;
  container.innerHTML = '';
  const cart = getCart();
  if(cart.length===0){ container.innerHTML = '<p class="muted">Your cart is empty.</p>'; document.getElementById('cart-summary') && (document.getElementById('cart-summary').innerText=''); return; }
  let total = 0;
  cart.forEach(id=>{
    const p = PRODUCTS.find(x=>x.id===id);
    if(!p) return;
    total += p.price;
    const row = document.createElement('div');
    row.className = 'cart-row';
    row.innerHTML = `<img src="${p.img}" alt="${p.name}" />
      <div class="meta"><h4>${p.name}</h4><p class="muted">₹${p.price}</p></div>
      <div><button class="btn-small secondary" onclick="removeFromCart(${p.id})">Remove</button></div>`;
    container.appendChild(row);
  });
  const summary = document.getElementById('cart-summary');
  if(summary) summary.innerText = `Total: ₹${total}`;
  /* checkout button behaviour */
  const checkout = document.getElementById('checkout-btn');
  if(checkout){
    checkout.onclick = ()=> {
      if(cart.length===0) { alert('Cart is empty'); return; }
      window.location = 'order.html';
    };
  }
}

/* render wishlist */
function renderWishlist(){
  const container = document.getElementById('wishlist-items');
  if(!container) return;
  container.innerHTML = '';
  const w = getWishlist();
  if(w.length===0) { container.innerHTML = '<p class="muted">No items in wishlist.</p>'; return; }
  const list = w.map(id=>PRODUCTS.find(p=>p.id===id)).filter(Boolean);
  renderProductsGrid('wishlist-items', list);
}

/* -------------------------
   Auth: login/signup (localStorage)
   ------------------------- */
function initAuthForm(){
  const form = document.getElementById('auth-form');
  if(!form) return;
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const email = document.getElementById('auth-email').value.trim();
    const password = document.getElementById('auth-password').value.trim();
    if(!email || !password) { showAuthMsg('Enter email & password'); return; }
    const users = getUsers();
    const existing = users.find(u=>u.email===email);
    if(existing){
      if(existing.password === password){
        setCurrentUser(email);
        showAuthMsg('Login successful — redirecting...');
        updateNavbarUI();
        setTimeout(()=> window.location = 'index.html', 900);
      } else { showAuthMsg('Incorrect password'); }
    } else {
      users.push({email,password});
      setUsers(users);
      setCurrentUser(email);
      showAuthMsg('Signup successful — redirecting...');
      updateNavbarUI();
      setTimeout(()=> window.location = 'index.html', 900);
    }
  });
}
function showAuthMsg(t){ const el = document.getElementById('auth-msg'); if(el) el.innerText = t; }

/* -------------------------
   Delivery form
   ------------------------- */
function initDeliveryForm(){
  const f = document.getElementById('delivery-form');
  if(!f) return;
  f.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = document.getElementById('del-name').value.trim();
    const phone = document.getElementById('del-phone').value.trim();
    const address = document.getElementById('del-address').value.trim();
    if(!name||!phone||!address) { document.getElementById('order-msg').innerText = 'Please fill all fields'; return; }
    // simulate order placed
    setCart([]); // clear cart
    document.getElementById('order-msg').innerText = 'Order placed successfully! Thank you.';
    setTimeout(()=> window.location = 'index.html', 1800);
  });
}

/* -------------------------
   Page init on load
   ------------------------- */
document.addEventListener('DOMContentLoaded', ()=>{
  // common actions
  updateNavbarUI();

  // home page elements
  renderCarousel();
  renderCategoriesGrid();
  renderCategoriesLarge();
  renderHomeProducts();
  // home filter controls
  const homeApply = document.getElementById('home-apply-filter');
  if(homeApply) homeApply.onclick = ()=> {
    const v = document.getElementById('home-max-price').value;
    renderHomeProducts(v);
  };

  // categories page
  renderCategoryProducts();

  // offers page
  renderOffers();

  // cart / wishlist page
  renderCartItems();
  renderWishlist();

  // auth page
  initAuthForm();

  // delivery page
  initDeliveryForm();
});

/* Expose functions to global scope for onclick handlers in HTML */
window.addToCart = addToCart;
window.addToWishlist = addToWishlist;
window.removeFromCart = removeFromCart;
window.removeFromWishlist = removeFromWishlist;
window.filterByCategory = filterByCategory;
// ---------- API helper ----------
const API_BASE = '/php'; // change if your php folder is different, e.g. '/api'

async function apiFetch(path, opts = {}) {
  const url = '$ {API_BASE}/${path}';
  const defaultOpts = {
    credentials: 'include',                // important for PHP sessions
    headers: { 'Content-Type': 'application/json' },
    ...opts
  };
  if (opts.body && typeof opts.body === 'object' && !(opts.body instanceof FormData)) {
    defaultOpts.body = JSON.stringify(opts.body);
  }
  try {
    const res = await fetch(url, defaultOpts);
    // try JSON, fallback to text
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      return await res.json();
    } else {
      return await res.text();
    }
  } catch (err) {
    console.error('apiFetch error', err);
    throw err;
 }
}


// ---------- AUTH ----------
async function apiLogin(email, password) {
  return await apiFetch('auth.php?action=login', {
    method: 'POST',
    body: { email, password }
  });
}

async function apiSignup(name, email, password) {
  return await apiFetch('auth.php?action=signup', {
    method: 'POST',
    body: { name, email, password }
  });
}

// get current session user (GET request)
async function apiGetCurrentUser() {
  return await apiFetch('auth.php', { method: 'GET' });
}

// logout (server-side) - if you implemented logout endpoint.
// If not, clear session server-side by calling e.g. auth.php?action=logout
async function apiLogout() {
  // if you have a logout endpoint:
  try {
    await apiFetch('auth.php?action=logout', { method: 'POST' });
  } catch(e){
    console.warn('logout endpoint missing or failed, client-side only');
  }
  // client-side redirect
  window.location = 'index.html';
}

// Hook login form (if you have <form id="auth-form">)
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('auth-form');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('auth-email').value.trim();
      const password = document.getElementById('auth-password').value.trim();
      // if you have a "name" input for signup, check or use separate signup form
      const res = await apiLogin(email, password);
      if (res.ok) {
        alert(res.message || 'Logged in');
        updateNavbarUI(); // update navbar to show profile/logout
        window.location = 'index.html';
      } else {
        alert(res.message || 'Login failed');
      }
    });
  }
});


// ---------- AUTH ----------
async function apiLogin(email, password) {
  return await apiFetch('auth.php?action=login', {
    method: 'POST',
    body: { email, password }
  });
}

async function apiSignup(name, email, password) {
  return await apiFetch('auth.php?action=signup', {
    method: 'POST',
    body: { name, email, password }
  });
}

// get current session user (GET request)
async function apiGetCurrentUser() {
  return await apiFetch('auth.php', { method: 'GET' });
}

// logout (server-side) - if you implemented logout endpoint.
// If not, clear session server-side by calling e.g. auth.php?action=logout
async function apiLogout() {
  // if you have a logout endpoint:
  try {
    await apiFetch('auth.php?action=logout', { method: 'POST' });
  } catch(e){
    console.warn('logout endpoint missing or failed, client-side only');
  }
  // client-side redirect
  window.location = 'index.html';
}

// Hook login form (if you have <form id="auth-form">)
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('auth-form');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('auth-email').value.trim();
      const password = document.getElementById('auth-password').value.trim();
      // if you have a "name" input for signup, check or use separate signup form
      const res = await apiLogin(email, password);
      if (res.ok) {
        alert(res.message || 'Logged in');
        updateNavbarUI(); // update navbar to show profile/logout
        window.location = 'index.html';
      } else {
        alert(res.message || 'Login failed');
      }
    });
  }
});


// ---------- CART ----------
async function apiAddToCart(productId, qty = 1) {
  return await apiFetch('cart.php', {
    method: 'POST',
    body: { product_id: productId, qty }
  });
}
async function apiGetCart() {
  return await apiFetch('cart.php', { method: 'GET' }); // { ok:true, items: [...] }
}
async function apiRemoveFromCart(productId) {
  // our PHP used DELETE JSON body earlier — fetch supports body for DELETE in modern browsers
  return await apiFetch('cart.php', { method: 'DELETE', body: { product_id: productId } });
}

// wrapper handlers used in markup
window.handleAddToCart = async function(productId){
  try {
    const res = await apiAddToCart(productId, 1);
    if (res.ok) {
      alert('Added to cart');
      // optionally refresh cart UI
      renderCartItemsFromServer();
    } else {
      if (res.error === 'auth_required') {
        alert('Please login first');
        window.location = 'login.html';
      } else {
        alert(res.message || 'Could not add to cart');
      }
    }
  } catch (err) {
    console.error(err);
    alert('Network error');
  }
};

async function renderCartItemsFromServer() {
  const res = await apiGetCart();
  const container = document.getElementById('cart-items');
  if (!container) return;
  container.innerHTML = '';
  if (!res.ok || !res.items || res.items.length === 0) {
    container.innerHTML = '<p class="muted">Your cart is empty.</p>';
    document.getElementById('cart-summary') && (document.getElementById('cart-summary').innerText = '');
    return;
  }
  let total = 0;
  res.items.forEach(item => {
    total += parseFloat(item.price) * (item.quantity || 1);
    const row = document.createElement('div');
    row.className = 'cart-row';
    row.innerHTML = `
      <img src="${item.image || item.image_url}" alt="${item.name}" />
      <div class="meta">
        <h4>${item.name}</h4>
        <p class="muted">₹${item.price} × ${item.quantity || 1}</p>
      </div>
      <div><button class="btn-small secondary" onclick="handleRemoveFromCart(${item.product_id})">Remove</button></div>
    `;
    container.appendChild(row);
  });
  document.getElementById('cart-summary') && (document.getElementById('cart-summary').innerText = 'Total: ₹${total}');
}

window.handleRemoveFromCart = async function(productId){
  await apiRemoveFromCart(productId);
  await renderCartItemsFromServer();
};


// ---------- WISHLIST ----------
async function apiAddToWishlist(productId) {
  return await apiFetch('wishlist.php', { method: 'POST', body: { product_id: productId } });
}
async function apiGetWishlist() { return await apiFetch('wishlist.php', { method: 'GET' }); }
async function apiRemoveFromWishlist(productId) { return await apiFetch('wishlist.php', { method: 'DELETE', body: { product_id: productId } }); }

window.handleAddToWishlist = async function(productId){
  const res = await apiAddToWishlist(productId);
  if (res.ok) { alert('Added to wishlist'); renderWishlistFromServer(); }
  else alert(res.message || 'Could not add to wishlist');
};

async function renderWishlistFromServer() {
  const res = await apiGetWishlist();
  const container = document.getElementById('wishlist-items');
  if (!container) return;
  container.innerHTML = '';
  if (!res.ok || !res.items || res.items.length === 0) {
    container.innerHTML = '<p class="muted">No items in wishlist.</p>';
    return;
  }
  // reuse product rendering card format
  res.items.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${p.image || p.image_url}" alt="${p.name}" />
      <h4>${p.name}</h4>
      <p class="price">₹${p.price}</p>
      <div class="quick-actions">
        <button class="btn-small" onclick="handleAddToCart(${p.product_id})">Add</button>
        <button class="btn-small secondary" onclick="handleRemoveFromWishlist(${p.product_id})">Remove</button>
      </div>
    `;
    container.appendChild(card);
  });
}

window.handleRemoveFromWishlist = async function(productId){
  await apiRemoveFromWishlist(productId);
  await renderWishlistFromServer();
};
// ---------- ORDER ----------
async function apiPlaceOrder({ name, phone, address }) {
  return await apiFetch('order.php', { method: 'POST', body: { name, phone, address } });
}

// Example hookup: if your delivery form has id="delivery-form"
document.addEventListener('DOMContentLoaded', () => {
  const f = document.getElementById('delivery-form');
  if (f) {
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('del-name').value.trim();
      const phone = document.getElementById('del-phone').value.trim();
      const address = document.getElementById('del-address').value.trim();
      const res = await apiPlaceOrder({ name, phone, address });
      if (res.ok) {
        alert('Order placed! Order ID: ' + (res.order_id || '—'));
        window.location = 'index.html';
      } else {
        alert(res.message || 'Order failed');
      }
    });
  }
});
