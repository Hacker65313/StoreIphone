/* ============================================
   iPhone E-Commerce - SPA Multi-Page JavaScript
   ============================================ */

// ============================================
// CONFIGURATION - GANTI DENGAN DATA ANDA
// ============================================
const TELEGRAM_CONFIG = {
  botToken: '8707998665:AAEc_Jg1tcYM5Rjs5Jfk2ee7FGkjxUc3fvM',
  chatId: '8373038821'
};
const WHATSAPP_NUMBER = '62881027923339';
const BANK_ACCOUNTS = {
  BCA:     { number: 'Belum Tersedia',     name: 'Iphone Store Indonesia', icon: 'fas fa-university' },
  BRI:     { number: '643501016138531', name: 'Dwi Handayani', icon: 'fas fa-university' },
  Mandiri: { number: 'Belum Tersedia',  name: 'iPhone Store Indonesia', icon: 'fas fa-university' },
  BNI:     { number: 'Belum Tersedia',     name: 'iPhone Store Indonesia', icon: 'fas fa-university' },
  DANA:    { number: 'Belum Tersedia',   name: 'Iphone Store Indonesia', icon: 'fas fa-wallet' },
  OVO:     { number: 'Belum Tersedia',   name: 'iPhone Store Indonesia', icon: 'fas fa-wallet' },
  GoPay:   { number: 'Belum Tersedia',   name: 'iPhone Store Indonesia', icon: 'fas fa-wallet' },
  SeaBank: { number: '901207903990',   name: 'Falris Ardianto', icon: 'fas fa-wallet' }
};

// ============================================
// IPHONE DATA - Complete with storage & price mapping
// ============================================
const ALL_STORAGES = ['32GB','64GB','128GB','256GB','512GB','1TB'];

const IPHONES = [
  {
    id:'iphone-7', name:'iPhone 7', tag:'Classic',
    storages:{ '32GB':'Rp 800.000','128GB':'Rp 1.000.000' }
  },
  {
    id:'iphone-7-plus', name:'iPhone 7 Plus', tag:'Plus',
    storages:{ '32GB':'Rp 900.000','128GB':'Rp 1.250.000' }
  },
  {
    id:'iphone-8', name:'iPhone 8', tag:'Classic',
    storages:{ '64GB':'Rp 1.200.000','256GB':'Rp 1.459.000' }
  },
  {
    id:'iphone-8-plus', name:'iPhone 8 Plus', tag:'Plus',
    storages:{ '64GB':'Rp 1.499.000','256GB':'Rp 1.700.000' }
  },
  {
    id:'iphone-x', name:'iPhone X', tag:'Flagship',
    storages:{ '64GB':'Rp 1.650.000','256GB':'Rp 1.999.000' }
  },
  {
    id:'iphone-xr', name:'iPhone XR', tag:'Popular',
    storages:{ '64GB':'Rp 1.800.000','128GB':'Rp 2.000.000','256GB':'Rp 2.150.000' }
  },
  {
    id:'iphone-xs', name:'iPhone XS', tag:'Premium',
    storages:{ '64GB':'Rp 1.999.000','256GB':'Rp 2.199.000','512GB':'Rp 2.300.000' }
  },
  {
    id:'iphone-xs-max', name:'iPhone XS Max', tag:'Max',
    storages:{ '64GB':'Rp 2.000.000','256GB':'Rp 2.250.000','512GB':'Rp 2.399.000' }
  },
  {
    id:'iphone-11', name:'iPhone 11', tag:'Best Seller,Promo 40%',
    storages:{ '64GB':'Rp 2.100.000','128GB':'Rp 2.500.000','256GB':'Rp 2.650.000' }
  },
  {
    id:'iphone-11-pro', name:'iPhone 11 Pro', tag:'Pro',
    storages:{ '64GB':'Rp 3.400.000','256GB':'Rp 4.000.000','512GB':'Rp 4.500.000' }
  },
  {
    id:'iphone-11-pro-max', name:'iPhone 11 Pro Max', tag:'Pro Max',
    storages:{ '64GB':'Rp 3.800.000','256GB':'Rp 4.400.000','512GB':'Rp 5.000.000' }
  },
  {
    id:'iphone-12-mini', name:'iPhone 12 Mini', tag:'Mini',
    storages:{ '64GB':'Rp 2.800.000','128GB':'Rp 3.100.000','256GB':'Rp 3.500.000' }
  },
  {
    id:'iphone-12', name:'iPhone 12', tag:'5G Ready,Promo 20%',
    storages:{ '64GB':'Rp 2.500.000','128GB':'Rp 3.100.000','256GB':'Rp 3.500.000' }
  },
  {
    id:'iphone-12-pro', name:'iPhone 12 Pro', tag:'Pro',
    storages:{ '128GB':'Rp 4.100.000','256GB':'Rp 4.600.000','512GB':'Rp 5.200.000' }
  },
  {
    id:'iphone-12-pro-max', name:'iPhone 12 Pro Max', tag:'Pro Max',
    storages:{ '128GB':'Rp 4.600.000','256GB':'Rp 5.100.000','512GB':'Rp 5.700.000' }
  },
  {
    id:'iphone-13-mini', name:'iPhone 13 Mini', tag:'Mini',
    storages:{ '128GB':'Rp 4.200.000','256GB':'Rp 4.700.000','512GB':'Rp 5.300.000' }
  },
  {
    id:'iphone-13', name:'iPhone 13', tag:'Popular,Promo 40%',
    storages:{ '128GB':'Rp 3,500.000','256GB':'Rp 4.000.000','512GB':'Rp 5.500.000' }
  },
  {
    id:'iphone-13-pro', name:'iPhone 13 Pro', tag:'Pro',
    storages:{ '128GB':'Rp 6.500.000','256GB':'Rp 7.000.000','512GB':'Rp 7.600.000','1TB':'Rp 8.200.000' }
  },
  {
    id:'iphone-13-pro-max', name:'iPhone 13 Pro Max', tag:'Pro Max',
    storages:{ '128GB':'Rp 7.200.000','256GB':'Rp 7.800.000','512GB':'Rp 8.400.000','1TB':'Rp 9.000.000' }
  },
  {
    id:'iphone-14', name:'iPhone 14', tag:'New Gen',
    storages:{ '128GB':'Rp 5.800.000','256GB':'Rp 6.300.000','512GB':'Rp 6.900.000' }
  },
  {
    id:'iphone-14-plus', name:'iPhone 14 Plus', tag:'Plus',
    storages:{ '128GB':'Rp 6.300.000','256GB':'Rp 6.800.000','512GB':'Rp 7.400.000' }
  },
  {
    id:'iphone-14-pro', name:'iPhone 14 Pro', tag:'Pro',
    storages:{ '128GB':'Rp 7.000.000','256GB':'Rp 7.500.000','512GB':'Rp 8.100.000','1TB':'Rp 8.700.000' }
  },
  {
    id:'iphone-14-pro-max', name:'iPhone 14 Pro Max', tag:'Pro Max',
    storages:{ '128GB':'Rp 7.800.000','256GB':'Rp 8.400.000','512GB':'Rp 9.000.000','1TB':'Rp 9.600.000' }
  },
  {
    id:'iphone-15', name:'iPhone 15', tag:'USB-C',
    storages:{ '128GB':'Rp 7.500.000','256GB':'Rp 8.100.000','512GB':'Rp 8.700.000' }
  },
  {
    id:'iphone-15-plus', name:'iPhone 15 Plus', tag:'Plus',
    storages:{ '128GB':'Rp 8.300.000','256GB':'Rp 8.900.000','512GB':'Rp 9.500.000' }
  },
  {
    id:'iphone-15-pro', name:'iPhone 15 Pro', tag:'Titanium',
    storages:{ '128GB':'Rp 9.000.000','256GB':'Rp 9.600.000','512GB':'Rp 10.200.000','1TB':'Rp 10.800.000' }
  },
  {
    id:'iphone-15-pro-max', name:'iPhone 15 Pro Max', tag:'Pro Max',
    storages:{ '256GB':'Rp 10.500.000','512GB':'Rp 11.200.000','1TB':'Rp 11.900.000' }
  },
  {
    id:'iphone-16', name:'iPhone 16', tag:'Latest',
    storages:{ '128GB':'Rp 10.500.000','256GB':'Rp 11.100.000','512GB':'Rp 11.700.000' }
  },
  {
    id:'iphone-16-plus', name:'iPhone 16 Plus', tag:'Plus',
    storages:{ '128GB':'Rp 11.500.000','256GB':'Rp 12.100.000','512GB':'Rp 12.700.000' }
  },
  {
    id:'iphone-16-pro', name:'iPhone 16 Pro', tag:'Pro',
    storages:{ '128GB':'Rp 12.800.000','256GB':'Rp 13.400.000','512GB':'Rp 14.000.000','1TB':'Rp 14.700.000' }
  },
  {
    id:'iphone-16-pro-max', name:'iPhone 16 Pro Max', tag:'Pro Max',
    storages:{ '256GB':'Rp 13.500.000','512GB':'Rp 14.200.000','1TB':'Rp 14.900.000' }
  }
];

const DEFAULT_TESTI = [
  { name:'Andi Saputra',   comment:'Barang aman banget, packing rapi dan pengiriman cepat.', rating:5 },
  { name:'Rizky Pratama',  comment:'Awalnya ragu, ternyata trusted dan admin fast respon.', rating:5 },
  { name:'Siti Amelia',    comment:'iPhone sesuai foto dan kondisi mulus.', rating:4 },
  { name:'Fajar Nugraha',  comment:'Harga lebih murah dibanding toko lain.', rating:5 },
  { name:'Kevin Maulana',  comment:'Pengiriman cepat dan aman sampai rumah.', rating:5 }
];

const FAQ_DATA = [
  { q:'Apakah iPhone yang dijual original?', a:'Ya, semua iPhone yang kami jual adalah 100% original dan bergaransi. Setiap unit telah melalui pengecekan kualitas yang ketat sebelum dikirim.' },
  { q:'Berapa lama proses pengiriman?', a:'Pengiriman biasanya memakan waktu 1-3 hari kerja untuk Jawa dan 3-7 hari kerja untuk luar Jawa.' },
  { q:'Apakah bisa retur jika ada kendala?', a:'Tentu! Kami memberikan garansi pengembalian 7 hari jika produk tidak sesuai deskripsi atau ada cacat produksi.' },
  { q:'Bagaimana cara pembayaran?', a:'Kami menerima pembayaran melalui transfer bank (BCA, BRI, Mandiri, BNI) dan e-wallet (DANA, OVO, GoPay, SeaBank).' },
  { q:'Apakah ada garansi resmi Apple?', a:'Untuk unit baru tersedia garansi resmi Apple 1 tahun. Untuk unit second tersedia garansi toko selama 1 bulan.' },
  { q:'Bisa request tipe atau warna tertentu?', a:'Bisa! Silakan hubungi admin melalui WhatsApp untuk request tipe, warna, atau storage yang belum tersedia.' }
];

// ============================================
// STATE
// ============================================
const S = { product:null, storage:null, color:null, shipping:null, payment:null, file:null, rating:0 };

// ============================================
// INIT
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  initLoading();
  initNav();
  initParticles();
  renderProducts();
  renderTesti();
  renderPay();
  renderFAQ();
  initSlider();
  initUpload();
  initStars();
  loadCustTesti();
});

// ============================================
// LOADING
// ============================================
function initLoading() {
  const el = document.getElementById('loading');
  window.addEventListener('load', () => setTimeout(() => el && el.classList.add('hidden'), 1600));
  setTimeout(() => el && el.classList.add('hidden'), 3000);
}

// ============================================
// NAVIGATION - SPA Page Switching
// ============================================
function initNav() {
  /* Desktop nav clicks */
  document.querySelectorAll('.nav-link').forEach(btn => {
    btn.addEventListener('click', () => navigate(btn.dataset.page));
  });
  /* Brand click -> home */
  const brand = document.querySelector('.navbar-brand');
  if (brand) brand.addEventListener('click', () => navigate('home'));
  /* Mobile toggle */
  const tog = document.getElementById('nav-toggle');
  const mob = document.getElementById('mobile-nav');
  if (tog && mob) {
    tog.addEventListener('click', () => { tog.classList.toggle('active'); mob.classList.toggle('active'); mob.classList.toggle('show'); });
    mob.querySelectorAll('.mob-link').forEach(l => l.addEventListener('click', () => { tog.classList.remove('active'); mob.classList.remove('active'); mob.classList.remove('show'); navigate(l.dataset.page); }));
  }
}

function navigate(page) {
  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('active');
    p.style.display = 'none';
  });
  const target = document.getElementById('page-' + page);
  if (target) {
    target.style.display = 'block';
    target.offsetHeight;
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.querySelectorAll('.nav-link').forEach(n => {
    n.classList.toggle('active', n.dataset.page === page);
  });
  document.querySelectorAll('.mob-link').forEach(n => {
    n.classList.toggle('active', n.dataset.page === page);
  });
  if (page === 'home') initHeroAnim();
}

function initHeroAnim() {
  const items = document.querySelectorAll('.hero-anim');
  items.forEach(el => { el.style.animation = 'none'; el.offsetHeight; el.style.animation = ''; });
}

// ============================================
// HERO PARTICLES
// ============================================
function initParticles() {
  const c = document.getElementById('particles');
  if (!c) return;
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.classList.add('hero-particle');
    p.style.left = Math.random()*100+'%';
    p.style.width = p.style.height = (Math.random()*3+1)+'px';
    p.style.animationDuration = (Math.random()*10+10)+'s';
    p.style.animationDelay = (Math.random()*10)+'s';
    c.appendChild(p);
  }
}

// ============================================
// PRODUCTS - No price shown, prompt to select storage
// ============================================
function renderProducts() {
  const g = document.getElementById('products-grid');
  if (!g) return;
  g.innerHTML = IPHONES.map(p => {
    const availStorages = Object.keys(p.storages);
    return `
    <div class="product-card" data-id="${p.id}" onclick="pickProduct('${p.id}')">
      <div class="product-image"><div class="product-placeholder"><i class="fab fa-apple"></i></div></div>
      <div class="product-name">${p.name}</div>
      <div class="product-tag">${p.tag}</div>
      <div class="product-storage-hint"><i class="fas fa-hard-drive"></i> Storage: ${availStorages.join(', ')}</div>
      <div class="product-price-hint">Pilih storage untuk lihat harga</div>
    </div>`;
  }).join('');
}

function pickProduct(id) {
  S.product = IPHONES.find(p => p.id === id);
  S.storage = null; // reset storage saat ganti produk
  document.querySelectorAll('.product-card').forEach(c => c.classList.toggle('selected', c.dataset.id === id));
  updateStorageCards();
  updateSummary();
  navigate('order');
  setTimeout(() => {
    document.getElementById('order-form').scrollIntoView({ behavior: 'smooth' });
  }, 200);
  showToast('success', S.product.name + ' dipilih! Pilih storage untuk lihat harga.');
}

// ============================================
// STORAGE SELECTION - Smart availability check
// ============================================
function updateStorageCards() {
  document.querySelectorAll('[data-s]').forEach(card => {
    const storage = card.dataset.s;
    card.classList.remove('selected','unavailable');
    if (S.product && !S.product.storages[storage]) {
      card.classList.add('unavailable');
    }
  });
}

function selStorage(v) {
  if (!S.product) {
    showToast('error', 'Pilih produk iPhone terlebih dahulu!');
    return;
  }
  // Cek apakah storage tersedia untuk produk ini
  if (!S.product.storages[v]) {
    S.storage = v;
    document.querySelectorAll('[data-s]').forEach(e => {
      e.classList.toggle('selected', e.dataset.s === v);
    });
    updateSummary();
    showToast('error', 'Produk Tidak Tersedia — ' + S.product.name + ' tidak ada varian ' + v);
    return;
  }
  S.storage = v;
  document.querySelectorAll('[data-s]').forEach(e => {
    e.classList.toggle('selected', e.dataset.s === v);
  });
  updateSummary();
  showToast('success', S.product.name + ' ' + v + ' — Harga: ' + S.product.storages[v]);
}

// ============================================
// TESTIMONIALS
// ============================================
function renderTesti() {
  const t = document.getElementById('testi-track');
  if (!t) return;
  t.innerHTML = DEFAULT_TESTI.map(x => `
    <div class="testi-card">
      <div class="testi-head">
        <div class="testi-avatar">${x.name.charAt(0)}</div>
        <div class="testi-info">
          <div class="testi-name">${x.name}</div>
          <div class="testi-stars">${stars(x.rating)}</div>
        </div>
      </div>
      <div class="testi-text">${x.comment}</div>
    </div>`).join('');
}

function stars(r) { let s=''; for(let i=1;i<=5;i++) s+=`<i class="fas fa-star ${i>r?'empty':''}"></i>`; return s; }

function initSlider() {
  const t = document.getElementById('testi-track');
  if (!t) return;
  let cur = 0; const total = DEFAULT_TESTI.length;
  setInterval(() => {
    cur = (cur + 1) % total;
    const w = t.children[0] ? t.children[0].offsetWidth + 20 : 340;
    t.style.transform = `translateX(-${cur * w}px)`;
  }, 4000);
}

// ============================================
// PAYMENT
// ============================================
function renderPay() {
  const g = document.getElementById('pay-grid');
  if (!g) return;
  g.innerHTML = Object.keys(BANK_ACCOUNTS).map(k => `
    <div class="pay-card" data-m="${k}" onclick="pickPay('${k}')">
      <div class="pay-icon"><i class="${BANK_ACCOUNTS[k].icon}"></i></div>
      <div class="pay-name">${k}</div>
    </div>`).join('');
}

function pickPay(m) {
  S.payment = m;
  document.querySelectorAll('.pay-card').forEach(c => c.classList.toggle('selected', c.dataset.m === m));
  const d = document.getElementById('pay-detail');
  const a = BANK_ACCOUNTS[m];
  if (!d || !a) return;
  const isBank = ['BCA','BRI','Mandiri','BNI'].includes(m);
  d.innerHTML = `
    <div class="pay-row"><span class="pay-label">Metode</span><span class="pay-value"><strong>${m}</strong></span></div>
    <div class="pay-row"><span class="pay-label">${isBank?'Nomor Rekening':'Nomor'}</span><span class="pay-value">${a.number} <button class="copy-btn" onclick="copyClip('${a.number}',this)"><i class="fas fa-copy"></i> Salin</button></span></div>
    <div class="pay-row"><span class="pay-label">Atas Nama</span><span class="pay-value">${a.name}</span></div>
    ${!isBank?`<div class="pay-row" style="flex-direction:column;align-items:center;gap:8px"><span class="pay-label">QRIS</span><div class="qris-box"><i class="fas fa-qrcode"></i></div><div class="qris-label">Scan QR untuk pembayaran</div></div>`:''}`;
  d.classList.add('active');
  updateSummary();
}

function copyClip(t, btn) {
  navigator.clipboard.writeText(t).then(() => {
    btn.classList.add('copied'); btn.innerHTML='<i class="fas fa-check"></i> Disalin!';
    setTimeout(()=>{ btn.classList.remove('copied'); btn.innerHTML='<i class="fas fa-copy"></i> Salin'; },2000);
  }).catch(()=>{ const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();document.execCommand('copy');document.body.removeChild(ta); btn.classList.add('copied'); btn.innerHTML='<i class="fas fa-check"></i> Disalin!'; setTimeout(()=>{ btn.classList.remove('copied'); btn.innerHTML='<i class="fas fa-copy"></i> Salin'; },2000); });
}

// ============================================
// SELECTIONS
// ============================================
function selColor(v)   { S.color=v;   document.querySelectorAll('[data-c]').forEach(e=>e.classList.toggle('selected',e.dataset.c===v)); updateSummary(); }
function selShip(v)    { S.shipping=v; document.querySelectorAll('[data-k]').forEach(e=>e.classList.toggle('selected',e.dataset.k===v)); updateSummary(); }

// ============================================
// SUMMARY - Smart price display based on product+storage
// ============================================
function updateSummary() {
  const c = document.getElementById('sum-content');
  if (!c) return;
  if (!S.product) { c.innerHTML='<div class="no-product-msg"><i class="fas fa-hand-pointer"></i>Pilih produk iPhone terlebih dahulu</div>'; return; }

  let priceHTML = '';
  if (S.storage) {
    if (S.product.storages[S.storage]) {
      priceHTML = `<div class="order-sum-row"><span class="order-sum-label">Harga</span><span class="order-sum-val" style="color:var(--accent-blue)">${S.product.storages[S.storage]}</span></div>`;
    } else {
      priceHTML = `<div class="order-sum-row"><span class="order-sum-label">Harga</span><span class="order-sum-val unavailable-text">Produk Tidak Tersedia</span></div>`;
    }
  } else {
    priceHTML = `<div class="order-sum-row"><span class="order-sum-label">Harga</span><span class="order-sum-val" style="color:var(--text-tertiary)">Pilih storage dahulu</span></div>`;
  }

  c.innerHTML = `
    <div class="order-sum-row"><span class="order-sum-label">Produk</span><span class="order-sum-val">${S.product.name}</span></div>
    ${priceHTML}
    ${S.storage?`<div class="order-sum-row"><span class="order-sum-label">Storage</span><span class="order-sum-val">${S.storage}</span></div>`:''}
    ${S.color?`<div class="order-sum-row"><span class="order-sum-label">Warna</span><span class="order-sum-val">${S.color}</span></div>`:''}
    ${S.shipping?`<div class="order-sum-row"><span class="order-sum-label">Pengiriman</span><span class="order-sum-val">${S.shipping}</span></div>`:''}
    ${S.payment?`<div class="order-sum-row"><span class="order-sum-label">Pembayaran</span><span class="order-sum-val">${S.payment}</span></div>`:''}
  `;
}

// ============================================
// UPLOAD
// ============================================
function initUpload() {
  const area = document.getElementById('upload-area');
  const inp = document.getElementById('upload-input');
  if (!area || !inp) return;
  area.addEventListener('dragover', e => { e.preventDefault(); area.classList.add('dragover'); });
  area.addEventListener('dragleave', () => area.classList.remove('dragover'));
  area.addEventListener('drop', e => { e.preventDefault(); area.classList.remove('dragover'); if(e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]); });
  inp.addEventListener('change', e => { if(e.target.files[0]) handleFile(e.target.files[0]); });
}

function handleFile(f) {
  if (!['image/jpeg','image/jpg','image/png'].includes(f.type)) { showToast('error','Format file harus JPG, JPEG, atau PNG!'); return; }
  if (f.size > 5*1024*1024) { showToast('error','Ukuran file maksimal 5MB!'); return; }
  S.file = f;
  const area = document.getElementById('upload-area');
  const prev = document.getElementById('upload-preview');
  const txt = document.getElementById('upload-text');
  if (area) area.classList.add('has-file');
  if (txt) txt.textContent = f.name;
  if (prev) { const r = new FileReader(); r.onload = e => { prev.src=e.target.result; prev.classList.add('active'); }; r.readAsDataURL(f); }
  showToast('success','Bukti transfer berhasil diupload!');
}

// ============================================
// STAR RATING
// ============================================
function initStars() {
  const c = document.getElementById('star-rating');
  if (!c) return;
  const ss = c.querySelectorAll('i');
  ss.forEach((s,i) => {
    s.addEventListener('mouseenter', () => ss.forEach((x,j) => x.classList.toggle('active',j<=i)));
    s.addEventListener('click', () => { S.rating=i+1; ss.forEach((x,j)=>x.classList.toggle('active',j<=i)); });
  });
  c.addEventListener('mouseleave', () => ss.forEach((x,i) => x.classList.toggle('active',i<S.rating)));
}

// ============================================
// FAQ
// ============================================
function renderFAQ() {
  const l = document.getElementById('faq-list');
  if (!l) return;
  l.innerHTML = FAQ_DATA.map((f,i) => `
    <div class="faq-item"><button class="faq-q" onclick="toggleFAQ(${i})"><span>${f.q}</span><i class="fas fa-chevron-down"></i></button><div class="faq-a"><p>${f.a}</p></div></div>`).join('');
}
function toggleFAQ(i) {
  document.querySelectorAll('.faq-item').forEach((el,j) => { if(j===i) el.classList.toggle('active'); else el.classList.remove('active'); });
}

// ============================================
// CUSTOMER TESTIMONIAL
// ============================================
function submitTesti() {
  const n = document.getElementById('t-nama').value.trim();
  const k = document.getElementById('t-komentar').value.trim();
  if(!n){ showToast('error','Nama wajib diisi'); return; }
  if(!k){ showToast('error','Komentar wajib diisi'); return; }
  if(!S.rating){ showToast('error','Pilih rating bintang'); return; }
  const arr = JSON.parse(localStorage.getItem('custTesti')||'[]');
  arr.unshift({ name:n, comment:k, rating:S.rating, date:new Date().toISOString() });
  localStorage.setItem('custTesti', JSON.stringify(arr));
  document.getElementById('t-nama').value='';
  document.getElementById('t-komentar').value='';
  S.rating=0; document.querySelectorAll('#star-rating i').forEach(s=>s.classList.remove('active'));
  loadCustTesti();
  showToast('success','Terima kasih! Testimoni Anda telah ditambahkan.');
}

function loadCustTesti() {
  const c = document.getElementById('cust-testi');
  if (!c) return;
  const arr = JSON.parse(localStorage.getItem('custTesti')||'[]');
  if (!arr.length) { c.innerHTML='<div class="no-product-msg" style="grid-column:1/-1"><i class="fas fa-comment-dots"></i>Belum ada testimonial. Jadilah yang pertama!</div>'; return; }
  c.innerHTML = arr.map(t => `
    <div class="cust-testi-card">
      <div class="testi-head"><div class="testi-avatar">${t.name.charAt(0)}</div><div class="testi-info"><div class="testi-name">${t.name}</div><div class="testi-stars">${stars(t.rating)}</div></div></div>
      <div class="testi-text">${t.comment}</div>
    </div>`).join('');
}

// ============================================
// FORM VALIDATION & SUBMIT
// ============================================
function submitOrder() {
  const f = document.getElementById('order-form');
  f.querySelectorAll('.form-input,.form-select').forEach(e=>e.classList.remove('error'));
  const nama   = gv('o-nama');
  const wa     = gv('o-wa');
  const alamat = gv('o-alamat');
  const prov   = gv('o-prov');
  const kota   = gv('o-kota');
  const kode   = gv('o-kode');
  let errs = [];
  if(!nama)   { errs.push('Nama wajib diisi'); me('o-nama'); }
  if(!wa)     { errs.push('No. WhatsApp wajib diisi'); me('o-wa'); }
  else if(!/^[0-9]+$/.test(wa)) { errs.push('No. WA hanya angka'); me('o-wa'); }
  if(!alamat) { errs.push('Alamat wajib diisi'); me('o-alamat'); }
  if(!prov)   { errs.push('Provinsi wajib diisi'); me('o-prov'); }
  if(!kota)   { errs.push('Kota wajib diisi'); me('o-kota'); }
  if(!kode)   { errs.push('Kode pos wajib diisi'); me('o-kode'); }
  if(!S.product)  errs.push('Pilih produk iPhone');
  if(!S.storage)  errs.push('Pilih storage');
  // Cek ketersediaan storage untuk produk
  if(S.product && S.storage && !S.product.storages[S.storage]) errs.push('Produk Tidak Tersedia — ' + S.product.name + ' tidak ada varian ' + S.storage);
  if(!S.color)    errs.push('Pilih warna');
  if(!S.shipping) errs.push('Pilih pengiriman');
  if(!S.payment)  errs.push('Pilih pembayaran');
  if(!S.file)     errs.push('Upload bukti transfer');
  if(errs.length){ errs.forEach(e=>showToast('error',e)); return; }
  // Kirim dengan harga yang sesuai storage
  const harga = S.product.storages[S.storage];
  sendTelegram({ nama, wa, alamat, prov, kota, kode, product:S.product.name, storage:S.storage, harga, color:S.color, shipping:S.shipping, payment:S.payment });
}

function gv(id) { const e=document.getElementById(id); return e?e.value.trim():''; }
function me(id) { const e=document.getElementById(id); if(e) e.classList.add('error'); }

// ============================================
// TELEGRAM
// ============================================
async function sendTelegram(d) {
  const btn = document.getElementById('submit-btn');
  if(btn){ btn.disabled=true; btn.innerHTML='<i class="fas fa-spinner fa-spin"></i> Mengirim...'; }
  try {
    const msg = `🛒 *ORDER BARU - iPhone Store*\n\n📱 *Produk:* ${d.product}\n💾 *Storage:* ${d.storage}\n💰 *Harga:* ${d.harga}\n🎨 *Warna:* ${d.color}\n📦 *Pengiriman:* ${d.shipping}\n💳 *Pembayaran:* ${d.payment}\n\n👤 *Nama:* ${d.nama}\n📱 *WA:* ${d.wa}\n📍 *Alamat:* ${d.alamat}\n🏙️ *Kota:* ${d.kota}, ${d.prov}\n📪 *Kode Pos:* ${d.kode}\n\n⏰ *Waktu:* ${new Date().toLocaleString('id-ID')}`;
    await fetch(`https://api.telegram.org/bot${TELEGRAM_CONFIG.botToken}/sendMessage`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({ chat_id:TELEGRAM_CONFIG.chatId, text:msg, parse_mode:'Markdown' })
    });
    if(S.file){
      const fd = new FormData();
      fd.append('chat_id', TELEGRAM_CONFIG.chatId);
      fd.append('photo', S.file);
      fd.append('caption', `📎 Bukti Transfer - ${d.nama} (${d.product} ${d.storage})`);
      await fetch(`https://api.telegram.org/bot${TELEGRAM_CONFIG.botToken}/sendPhoto`, { method:'POST', body:fd });
    }
    showToast('success','Order berhasil dikirim! Admin akan menghubungi Anda.');
    resetOrder();
  } catch(e) {
    console.error('Telegram Error:', e);
    showToast('error','Gagal mengirim order. Coba lagi atau hubungi admin via WA.');
  } finally {
    if(btn){ btn.disabled=false; btn.innerHTML='<i class="fas fa-paper-plane"></i> Kirim Order'; }
  }
}

function resetOrder() {
  const f = document.getElementById('order-form'); if(f) f.reset();
  S.product=null; S.storage=null; S.color=null; S.shipping=null; S.payment=null; S.file=null;
  document.querySelectorAll('.product-card,.pay-card,.sel-card').forEach(e=>e.classList.remove('selected','unavailable'));
  const area=document.getElementById('upload-area'); if(area) area.classList.remove('has-file');
  const prev=document.getElementById('upload-preview'); if(prev){ prev.classList.remove('active'); prev.src=''; }
  const txt=document.getElementById('upload-text'); if(txt) txt.textContent='Klik untuk upload bukti transfer';
  const det=document.getElementById('pay-detail'); if(det) det.classList.remove('active');
  updateSummary();
}

// ============================================
// TOAST
// ============================================
function showToast(type, msg) {
  const c = document.getElementById('toast-box');
  if(!c) return;
  const icons = { success:'fas fa-check-circle', error:'fas fa-exclamation-circle', info:'fas fa-info-circle' };
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<div class="toast-icon"><i class="${icons[type]||icons.info}"></i></div><div class="toast-msg">${msg}</div><div class="toast-close" onclick="this.parentElement.classList.add('removing');setTimeout(()=>this.parentElement.remove(),300)"><i class="fas fa-times"></i></div>`;
  c.appendChild(t);
  setTimeout(()=>{ if(t.parentElement){ t.classList.add('removing'); setTimeout(()=>t.remove(),300); } },4000);
}
