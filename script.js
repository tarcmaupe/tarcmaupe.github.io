// Einfaches Mock-Verhalten: kaufen, Cookie-Banner, Fokus-Handling
document.addEventListener('DOMContentLoaded', function(){
  // Cookie Banner
  const cookieKey = 'nova_cookies_accepted';
  const banner = document.getElementById('cookie-banner');
  if(!localStorage.getItem(cookieKey)){
    banner.hidden = false;
  }
  document.getElementById('accept-cookies')?.addEventListener('click', function(){
    localStorage.setItem(cookieKey,'1');
    banner.hidden = true;
  });

  // Mock-Kauf
  document.querySelectorAll('.buy').forEach(btn => {
    btn.addEventListener('click', (e)=>{
      const product = btn.dataset.product || 'Produkt';
      alert(product + ' — Kauf-Mock: Vielen Dank! (Dies ist nur ein Demo-Flow)');
    });
  });

  // Fokus-Management für Skip-Link
  document.querySelectorAll('.skip-link').forEach(link => {
    link.addEventListener('click', (e)=>{
      const target = document.querySelector(link.hash);
      if(target){
        target.setAttribute('tabindex','-1');
        target.focus();
        target.removeAttribute('tabindex');
      }
    });
  });

  // Mock submit feedback for contact form
  const contactForm = document.querySelector('.contact-form');
  if(contactForm){
    const status = contactForm.querySelector('.form-status');
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      btn.disabled = true;
      const prevText = btn.textContent;
      btn.textContent = 'Gesendet ✓';
      if(status){ status.hidden = false; status.textContent = 'Danke! Ihre Nachricht wurde (Mock) gesendet.' }
      setTimeout(()=>{ btn.disabled = false; btn.textContent = prevText; if(status){ status.hidden = true } }, 2200);
    });
  }

  // Simple cart implementation (mock)
  const cart = JSON.parse(localStorage.getItem('nova_cart') || '{}');
  function saveCart(){ localStorage.setItem('nova_cart', JSON.stringify(cart)); }
  function cartCount(){ return Object.values(cart).reduce((s,i)=> s + (i.qty||0), 0); }
  function updateCartUI(){
    const countEl = document.getElementById('cart-count'); if(countEl) countEl.textContent = cartCount();
    const itemsEl = document.querySelector('.cart-items'); if(!itemsEl) return;
    itemsEl.innerHTML = '';
    let total = 0;
    Object.values(cart).forEach(item => {
      total += (item.price || 0) * item.qty;
      const li = document.createElement('li'); li.className = 'cart-item';
      li.innerHTML = `<div class="ci-info"><strong>${item.name}</strong><div>€${item.price} x ${item.qty}</div></div><div class="ci-actions"><button class="btn small inc" data-id="${item.id}">+</button><button class="btn small dec" data-id="${item.id}">−</button><button class="btn small remove" data-id="${item.id}">Entfernen</button></div>`;
      itemsEl.appendChild(li);
    });
    const totalEl = document.getElementById('cart-total'); if(totalEl) totalEl.textContent = `€${total.toFixed(2)}`;
    saveCart();
  }

  // Add-to-cart handlers
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.product-card');
      if(!card) return;
      const id = card.dataset.id;
      const name = card.dataset.name || card.querySelector('h3')?.textContent || 'Produkt';
      const price = parseFloat(card.dataset.price || '0');
      if(!cart[id]) cart[id] = { id, name, price, qty: 0 };
      cart[id].qty += 1;
      updateCartUI();
    });
  });

  // Cart toggle & actions
  const cartToggle = document.getElementById('cart-toggle');
  const cartDrawer = document.getElementById('cart-drawer');
  document.getElementById('close-cart')?.addEventListener('click', ()=>{ if(cartDrawer){ cartDrawer.hidden = true; cartToggle?.setAttribute('aria-expanded','false'); } });
  cartToggle?.addEventListener('click', ()=>{ if(cartDrawer){ cartDrawer.hidden = !cartDrawer.hidden; cartToggle.setAttribute('aria-expanded', String(!cartDrawer.hidden)); updateCartUI(); } });

  document.addEventListener('click', (e)=>{
    if(e.target.matches('.btn.inc')){ const id = e.target.dataset.id; if(cart[id]){ cart[id].qty += 1; updateCartUI(); } }
    if(e.target.matches('.btn.dec')){ const id = e.target.dataset.id; if(cart[id]){ cart[id].qty -= 1; if(cart[id].qty <= 0) delete cart[id]; updateCartUI(); } }
    if(e.target.matches('.btn.remove')){ const id = e.target.dataset.id; if(cart[id]){ delete cart[id]; updateCartUI(); } }
  });

  document.getElementById('checkout')?.addEventListener('click', ()=>{
    if(cartCount() === 0){ alert('Warenkorb ist leer.'); return; }
    alert('Checkout (Mock): Danke für Ihre Bestellung!');
    Object.keys(cart).forEach(k => delete cart[k]);
    updateCartUI();
    if(cartDrawer){ cartDrawer.hidden = true; cartToggle?.setAttribute('aria-expanded','false'); }
  });

  // initialise
  updateCartUI();
});