const grid=document.querySelector("#product-grid"),searchInput=document.querySelector("#search"),categorySelect=document.querySelector("#category"),sortSelect=document.querySelector("#sort");
const resultsCount=document.querySelector("#results-count"),emptyMessage=document.querySelector("#empty-message"),cartItems=document.querySelector("#cart-items");
const cartCount=document.querySelector("#cart-count"),headerCount=document.querySelector("#header-count"),cartTotal=document.querySelector("#cart-total");
let products=[],cart=JSON.parse(localStorage.getItem("miniShopCart")||"[]");
const money=value=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(value);

async function loadProducts(){
 try{
  const response=await fetch("./products.json");if(!response.ok)throw new Error("Could not load products.json");
  products=await response.json();
  [...new Set(products.map(p=>p.category))].sort().forEach(category=>{const option=document.createElement("option");option.value=category;option.textContent=category;categorySelect.append(option)});
  renderProducts();renderCart();
 }catch(error){resultsCount.textContent="Products could not be loaded. Please run the project using VS Code Live Server.";console.error(error)}
}
function getVisibleProducts(){
 const term=searchInput.value.trim().toLowerCase(),category=categorySelect.value,sort=sortSelect.value;
 const visible=products.filter(p=>p.name.toLowerCase().includes(term)&&(category==="all"||p.category===category));
 if(sort==="price-asc")visible.sort((a,b)=>a.price-b.price);
 if(sort==="price-desc")visible.sort((a,b)=>b.price-a.price);
 if(sort==="rating")visible.sort((a,b)=>b.rating-a.rating);
 return visible;
}
function renderProducts(){
 const visible=getVisibleProducts();grid.innerHTML="";resultsCount.textContent=`${visible.length} product${visible.length===1?"":"s"} found`;emptyMessage.hidden=visible.length!==0;
 visible.forEach(product=>{
  const card=document.createElement("article");card.className="product-card";
  const img=document.createElement("img");img.src=product.image;img.alt=product.name;img.loading="lazy";img.width=600;img.height=450;
  const info=document.createElement("div");info.className="product-info";
  info.innerHTML=`<span class="category-tag">${product.category}</span><h3></h3><span class="rating">★ ${product.rating.toFixed(1)} / 5</span><div class="price-row"><span class="price">${money(product.price)}</span><button type="button">Add to cart</button></div>`;
  info.querySelector("h3").textContent=product.name;info.querySelector("button").addEventListener("click",()=>addToCart(product.id));card.append(img,info);grid.append(card);
 });
}
function saveCart(){localStorage.setItem("miniShopCart",JSON.stringify(cart))}
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.quantity++;else cart.push({id,quantity:1});saveCart();renderCart()}
function updateQuantity(id,change){const item=cart.find(x=>x.id===id);if(!item)return;item.quantity+=change;if(item.quantity<=0)cart=cart.filter(x=>x.id!==id);saveCart();renderCart()}
function removeFromCart(id){cart=cart.filter(x=>x.id!==id);saveCart();renderCart()}
function renderCart(){
 cart=cart.filter(item=>products.some(p=>p.id===item.id));cartItems.innerHTML="";let count=0,total=0;
 if(!cart.length)cartItems.innerHTML='<p class="muted">Your cart is empty. Add a product to get started.</p>';
 cart.forEach(item=>{
  const product=products.find(p=>p.id===item.id),row=document.createElement("div");row.className="cart-row";
  const name=document.createElement("span");name.className="cart-product-name";name.textContent=product.name;
  const price=document.createElement("span");price.textContent=money(product.price*item.quantity);
  const controls=document.createElement("div");controls.className="cart-controls";
  const minus=document.createElement("button");minus.type="button";minus.textContent="−";minus.setAttribute("aria-label",`Decrease ${product.name} quantity`);minus.addEventListener("click",()=>updateQuantity(product.id,-1));
  const quantity=document.createElement("span");quantity.textContent=item.quantity;
  const plus=document.createElement("button");plus.type="button";plus.textContent="+";plus.setAttribute("aria-label",`Increase ${product.name} quantity`);plus.addEventListener("click",()=>updateQuantity(product.id,1));
  controls.append(minus,quantity,plus);const remove=document.createElement("button");remove.type="button";remove.className="remove-btn";remove.textContent="Remove";remove.addEventListener("click",()=>removeFromCart(product.id));
  row.append(name,price,controls,remove);cartItems.append(row);count+=item.quantity;total+=product.price*item.quantity;
 });
 cartCount.textContent=count;headerCount.textContent=count;cartTotal.textContent=money(total);saveCart();
}
searchInput.addEventListener("input",renderProducts);categorySelect.addEventListener("change",renderProducts);sortSelect.addEventListener("change",renderProducts);loadProducts();
