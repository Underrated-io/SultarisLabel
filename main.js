// Replace with your business WhatsApp number in international format (digits only, e.g. 2348012345678).
const WHATSAPP_NUMBER = '2349022847540';

const img = (id, w = 1000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;

// PICTURE PLACED HERE: Image pool definitions for products and hero sections
const photos = {
    male1: './assets/New-Wave-Black-Front.jpg',
    male1_alt: './assets/New-Wave-Black-Back.jpg',
    male2: './assets/New-Wave-Acid-Wash-Front.jpg',
    male2_alt: './assets/New-Wave-Acid-Wash-Back.jpg',
    male3: './assets/New-Wave-Shirt.jpg',
    male3_alt: './assets/New-Wave-Shirt-Trouser.jpg',
    male4: './assets/New-Wave-White-Front.jpg',
    male4_alt: './assets/New-Wave-White-Back.jpg',
    male5: './assets/New-Wave-Joggers.jpg',
    female1: './assets/Expression-1-Top.jpg',
    female1_alt: './assets/Expression-1-Full.jpg',
    female2: './assets/Expression-Jorts-Front.jpg',
    female2_alt: './assets/Expression-Jorts-Back.jpg',
    female3: './assets/Expression-2-Top.jpg',
    female3_alt: './assets/Expression-2-Full-Front.jpg',
    female4: './assets/Expression-3-Top.jpg',
    female4_alt: './assets/Expression-3-Pant.jpg',
    female5: './assets/Expression-Joggers.jpg',
    hero1: './assets/New-Wave-Model-2.jpg',
    hero2: './assets/Expression-Model-2.jpg',
    hero3: './assets/New-Wave-Model-3.jpg',
};

// PICTURE PLACED HERE: Catalog definitions with multi-image arrays for product sliders
const catalog = [
    { id: 'nw01', name: 'New Wave Black Tee', brand: 'New Wave', price: 35000, images: [photos.male1, photos.male1_alt], tag: 'NEW' },
    { id: 'nw02', name: 'New Wave Acid Wash Tee', brand: 'New Wave', price: 35000, images: [photos.male2, photos.male2_alt], tag: 'NEW' },
    { id: 'nw03', name: 'New Wave - The Ultimate Wave', brand: 'New Wave', price: 45000, images: [photos.male3, photos.male3_alt], tag: 'NEW' },
    { id: 'nw04', name: 'New Wave White Tee', brand: 'New Wave', price: 35000, images: [photos.male4, photos.male4_alt], tag: 'NEW' },
    { id: 'nw05', name: 'New Wave Joggers', brand: 'New Wave', price: 22000, images: [photos.male5], tag: 'NEW' },
    { id: 'ex01', name: 'Expression - 1 ', brand: 'Expression', price: 45000, images: [photos.female1, photos.female1_alt], tag: 'NEW' },
    { id: 'ex02', name: 'Expression - Jort', brand: 'Expression', price: 18000, images: [photos.female2, photos.female2_alt], tag: 'NEW' },
    { id: 'ex03', name: 'Expression - Ivory Muse', brand: 'Expression', price: 45000, images: [photos.female3, photos.female3_alt], tag: 'NEW' },
    { id: 'ex04', name: 'Expression - Royal Instinct', brand: 'Expression', price: 45000, images: [photos.female4, photos.female4_alt], tag: 'NEW' },
    { id: 'ex05', name: 'Expression - Joggers', brand: 'Expression', price: 22000, images: [photos.female5], tag: 'NEW' },

];

let cart = JSON.parse(localStorage.getItem('sultaris-cart') || '{}');
let lightIndex = 0;
let lightPhotos = [];
const productSlideIndices = {};

const money = n => '₦' + n.toLocaleString('en-NG');

function save() {
    localStorage.setItem('sultaris-cart', JSON.stringify(cart));
    updateCart();
}

function addCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    save();
    toggleCart(true);
}

function adjust(id, d) {
    cart[id] = (cart[id] || 0) + d;
    if (cart[id] <= 0) delete cart[id];
    save();
}

function removeCart(id) {
    delete cart[id];
    save();
}

function updateCart() {
    let entries = Object.entries(cart);
    const countEl = document.getElementById('count');
    if (countEl) countEl.textContent = entries.reduce((s, [, q]) => s + q, 0);

    const cartItemsEl = document.getElementById('cartitems');
    if (cartItemsEl) {
        cartItemsEl.innerHTML = entries.length ? entries.map(([id, q]) => {
            let p = catalog.find(p => p.id === id);
            if (!p) return '';
            let targetPage = p.brand === 'New Wave' ? 'new-wave.html' : 'expression.html';
            return `<div class="cartitem">
                <a href="${targetPage}"><!-- PICTURE PLACED HERE: Cart Item Thumbnail --><img src="${p.images[0]}" alt="${p.name}"></a>
                <div style="flex:1">
                    <h4>${p.name}</h4>
                    <p>${money(p.price)}</p>
                    <div class="qty">
                        <button onclick="adjust('${id}',-1)">−</button>${q}<button onclick="adjust('${id}',1)">+</button>
                        <button class="remove" onclick="removeCart('${id}')">Remove</button>
                    </div>
                </div>
            </div>`;
        }).join('') : '<div class="empty">Your shopping bag is empty.<br><br>Discover something you love.</div>';
    }

    const totalEl = document.getElementById('total');
    if (totalEl) {
        totalEl.textContent = money(entries.reduce((s, [id, q]) => s + (catalog.find(p => p.id === id)?.price || 0) * q, 0));
    }
}

function toggleCart(open) {
    document.getElementById('drawer')?.classList.toggle('open', open);
    document.getElementById('shade')?.classList.toggle('show', open);
}

function checkout() {
    let entries = Object.entries(cart);
    if (!entries.length) {
        alert('Your bag is empty. Add a product first.');
        return;
    }
    if (!WHATSAPP_NUMBER) {
        alert('Store setup required: add the Sultaris Label WhatsApp number to the WHATSAPP_NUMBER setting in main.js.');
        return;
    }
    let lines = entries.map(([id, q]) => {
        let p = catalog.find(p => p.id === id);
        let targetPage = p.brand === 'New Wave' ? 'new-wave.html' : 'expression.html';
        return `${q} × ${p.name} (${p.brand}) — ${money(p.price * q)}\nProduct photo: ${p.images[0]}\nProduct page: ${location.origin}/${targetPage}`;
    });
    let total = entries.reduce((s, [id, q]) => s + (catalog.find(p => p.id === id)?.price || 0) * q, 0);
    let msg = `Hello Sultaris Label! I'd like to place an order:\n\n${lines.join('\n\n')}\n\nSubtotal: ${money(total)}\n\nPlease confirm availability, sizes, delivery and payment details.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
}

// Product card image slider handlers
function moveProductSlide(id, dir, event) {
    if (event) event.stopPropagation();
    let p = catalog.find(item => item.id === id);
    if (!p) return;
    if (productSlideIndices[id] === undefined) productSlideIndices[id] = 0;
    productSlideIndices[id] = (productSlideIndices[id] + dir + p.images.length) % p.images.length;
    renderProductCardSlide(id);
}

function setProductSlide(id, index, event) {
    if (event) event.stopPropagation();
    productSlideIndices[id] = index;
    renderProductCardSlide(id);
}

function renderProductCardSlide(id) {
    let cardEl = document.getElementById(`product-card-${id}`);
    if (!cardEl) return;
    let p = catalog.find(item => item.id === id);
    if (!p) return;
    let idx = productSlideIndices[id] || 0;

    let imgs = cardEl.querySelectorAll('.prod-img');
    imgs.forEach((img, i) => {
        img.classList.toggle('active', i === idx);
    });

    let dots = cardEl.querySelectorAll('.prod-dot');
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === idx);
    });
}

function generateProductCard(p) {
    if (productSlideIndices[p.id] === undefined) productSlideIndices[p.id] = 0;
    return `
    <article class="product" id="product-card-${p.id}">
        <div class="pic">
            <!-- PICTURE PLACED HERE: Slidable product card image gallery -->
            ${p.images.map((imgUrl, idx) => `<img loading="lazy" class="prod-img ${idx === 0 ? 'active' : ''}" src="${imgUrl}" alt="${p.name}" onclick="openLight('${imgUrl}')">`).join('')}
            ${p.tag ? `<span class="tag">${p.tag}</span>` : ''}
            ${p.images.length > 1 ? `
                <button class="prod-nav prev" onclick="moveProductSlide('${p.id}', -1, event)">‹</button>
                <button class="prod-nav next" onclick="moveProductSlide('${p.id}', 1, event)">›</button>
                <div class="prod-dots">
                    ${p.images.map((_, idx) => `<button class="prod-dot ${idx === 0 ? 'active' : ''}" onclick="setProductSlide('${p.id}', ${idx}, event)"></button>`).join('')}
                </div>
            ` : ''}
        </div>
        <div class="pinfo">
            <small>${p.brand}</small>
            <h3>${p.name}</h3>
            <span class="price">${money(p.price)}</span>
            <button class="add" onclick="addCart('${p.id}')">+ Add to bag</button>
        </div>
    </article>`;
}

// Lightbox logic
function openLight(src) {
    lightPhotos = [src];
    lightIndex = 0;
    showLight();
}

function showLight() {
    const lightImg = document.getElementById('lightimg');
    const lightbox = document.getElementById('lightbox');
    if (lightImg && lightbox) {
        lightImg.src = lightPhotos[lightIndex];
        lightbox.classList.add('show');
    }
}

function moveLight(d) {
    lightIndex = (lightIndex + d + lightPhotos.length) % lightPhotos.length;
    showLight();
}

function closeLightbox() {
    document.getElementById('lightbox')?.classList.remove('show');
}

document.addEventListener('keydown', e => {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox || !lightbox.classList.contains('show')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') moveLight(1);
    if (e.key === 'ArrowLeft') moveLight(-1);
});

document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
    updateCart();
});