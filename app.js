const products = [
  {
    id: 'aurel-ring',
    name: 'Aurel Signet Ring',
    category: 'rings',
    price: 1280,
    badge: 'New',
    material: '14k yellow gold',
    tone: '#b98a4d',
    light: '#f4dfbf',
    image: './product-ring-signet.jpg',
    description:
      'A softened signet with a hand-polished face, made for engraving initials, dates, or a private symbol.',
    details: ['Made to order in 3 weeks', 'Available in sizes 4 to 10', 'Complimentary engraving'],
    tags: 'gold signet engraving everyday heirloom',
    shape: 'piece-ring',
  },
  {
    id: 'selene-band',
    name: 'Selene Diamond Band',
    category: 'rings',
    price: 1840,
    badge: 'Bridal',
    material: '18k gold, lab diamond',
    tone: '#c9a66c',
    light: '#fff7dc',
    image: './product-ring-diamond-band.jpg',
    description:
      'Low-set pavé stones catch light without overpowering an engagement ring or everyday stack.',
    details: ['0.32 ctw lab diamonds', 'Half eternity setting', 'Pairs with the Aurel ring'],
    tags: 'diamond bridal wedding gold stack',
    shape: 'piece-ring',
  },
  {
    id: 'luma-necklace',
    name: 'Luma Pearl Drop',
    category: 'necklaces',
    price: 960,
    badge: 'Pearl',
    material: 'Freshwater pearl, 14k gold',
    tone: '#a87a45',
    light: '#fffaf0',
    image: './product-pearl-necklace.jpg',
    description:
      'A single luminous pearl on a fine gold chain, intentionally minimal for layered or solo wear.',
    details: ['16 to 18 inch adjustable chain', 'Individually selected pearl', 'Velaris ivory box included'],
    tags: 'pearl necklace gold gift bridal',
    shape: 'piece-necklace',
  },
  {
    id: 'nocturne-chain',
    name: 'Nocturne Chain',
    category: 'necklaces',
    price: 1420,
    badge: 'Essential',
    material: '18k vermeil',
    tone: '#9c6c38',
    light: '#ead3b3',
    image: './product-gold-chain.jpg',
    description:
      'A fluid chain with a soft rectangular link, strong enough to anchor charms and quiet enough for daily wear.',
    details: ['18 inch length', 'Hand-finished clasp', 'Works with Velaris pendants'],
    tags: 'chain necklace gold everyday',
    shape: 'piece-necklace',
  },
  {
    id: 'astra-hoops',
    name: 'Astra Oval Hoops',
    category: 'earrings',
    price: 740,
    badge: 'Bestseller',
    material: '14k yellow gold',
    tone: '#bc8846',
    light: '#f6dfb7',
    image: './product-gold-hoops.jpg',
    description:
      'Lightweight oval hoops with a warm high polish, scaled to frame the face without feeling heavy.',
    details: ['Secure hinged closure', 'Sold as a pair', 'Under 4g per earring'],
    tags: 'hoops earrings gold everyday gift',
    shape: 'piece-earrings',
  },
  {
    id: 'mira-studs',
    name: 'Mira Pearl Studs',
    category: 'earrings',
    price: 520,
    badge: 'Gift',
    material: 'Freshwater pearl, gold post',
    tone: '#b88d54',
    light: '#fffaf2',
    image: './product-pearl-studs.jpg',
    description:
      'A clean pearl stud pair with a low profile setting that keeps the pearl close to the ear.',
    details: ['6mm freshwater pearls', 'Hypoallergenic posts', 'Signature gift wrap'],
    tags: 'pearl earrings studs gift bridal',
    shape: 'piece-earrings',
  },
  {
    id: 'calder-cuff',
    name: 'Calder Cuff',
    category: 'bracelets',
    price: 1640,
    badge: 'Limited',
    material: 'Recycled 14k gold',
    tone: '#a8753d',
    light: '#edd1ad',
    image: './product-gold-chain.jpg',
    description:
      'A sculptural open cuff with softened edges, designed to sit alone as a clean wrist statement.',
    details: ['One size with gentle adjustability', 'Satin inner finish', 'Numbered limited edition'],
    tags: 'bracelet cuff gold limited statement',
    shape: 'piece-bracelet',
  },
  {
    id: 'oriel-bracelet',
    name: 'Oriel Pearl Bracelet',
    category: 'bracelets',
    price: 880,
    badge: 'Pearl',
    material: 'Pearl, 14k gold clasp',
    tone: '#b98a4d',
    light: '#fff8eb',
    image: './product-pearl-bracelet.jpg',
    description:
      'A measured line of irregular pearls finished with a warm gold clasp for everyday softness.',
    details: ['7 inch standard length', 'Custom sizing available', 'Pairs with Mira studs'],
    tags: 'pearl bracelet gold gift wedding',
    shape: 'piece-bracelet',
  },
];

const state = {
  filter: 'all',
  search: '',
  cart: [],
  theme: 'dark',
};

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

function productArt(product, compact = false) {
  return `
    <div class="display-plinth" aria-hidden="true"></div>
    <div class="jewelry-art ${product.shape}${compact ? ' compact-art' : ''}" aria-hidden="true">
      <span class="metal metal-one"></span>
      <span class="metal metal-two"></span>
      <span class="metal metal-three"></span>
      <span class="stone stone-one"></span>
      <span class="stone stone-two"></span>
      <span class="pearl-dot pearl-a"></span>
      <span class="pearl-dot pearl-b"></span>
      <span class="sparkle sparkle-a"></span>
      <span class="sparkle sparkle-b"></span>
    </div>
  `;
}

const els = {
  grid: document.querySelector('[data-product-grid]'),
  empty: document.querySelector('[data-empty-state]'),
  search: document.querySelector('[data-search]'),
  filterRow: document.querySelector('[data-filter-row]'),
  cartDrawer: document.querySelector('[data-cart-drawer]'),
  cartItems: document.querySelector('[data-cart-items]'),
  cartEmpty: document.querySelector('[data-cart-empty]'),
  cartSummary: document.querySelector('[data-cart-summary]'),
  cartSubtotal: document.querySelector('[data-cart-subtotal]'),
  cartCount: document.querySelector('[data-cart-count]'),
  dialog: document.querySelector('[data-product-dialog]'),
  dialogContent: document.querySelector('[data-dialog-content]'),
  checkoutModal: document.querySelector('[data-checkout-modal]'),
  toast: document.querySelector('[data-toast]'),
  menuToggle: document.querySelector('[data-menu-toggle]'),
  formStatus: document.querySelector('[data-form-status]'),
  checkoutStatus: document.querySelector('[data-checkout-status]'),
};

function setTheme() { document.documentElement.setAttribute('data-theme', 'dark'); }

function productCard(product) {
  const article = document.createElement('article');
  article.className = 'product-card';
  article.dataset.testid = `card-product-${product.id}`;
  article.innerHTML = `
    <div class="product-image has-photo ${product.shape}" style="--product-tone: ${product.tone}; --product-light: ${product.light};">
      <img src="${product.image}" alt="${product.name} shown on a warm ivory jewelry surface" loading="lazy" />
      <span class="product-badge">${product.badge}</span>
      <div class="product-actions">
        <button class="round-action" type="button" data-view-product="${product.id}" data-testid="button-view-${product.id}">View</button>
        <button class="round-action" type="button" data-add-product="${product.id}" data-testid="button-add-${product.id}">Add</button>
      </div>
    </div>
    <div class="product-meta">
      <div class="product-title-row">
        <h3>${product.name}</h3>
        <strong>${money.format(product.price)}</strong>
      </div>
      <p>${product.material}</p>
      <button class="card-add-button" type="button" data-add-product="${product.id}" data-testid="button-card-add-${product.id}">Add to bag</button>
    </div>
  `;
  return article;
}

function filteredProducts() {
  const term = state.search.trim().toLowerCase();
  return products.filter((product) => {
    const categoryMatch = state.filter === 'all' || product.category === state.filter;
    const searchMatch =
      !term ||
      [product.name, product.material, product.description, product.tags, product.category].join(' ').toLowerCase().includes(term);
    return categoryMatch && searchMatch;
  });
}

function renderProducts() {
  els.grid.innerHTML = '';
  const visible = filteredProducts();
  visible.forEach((product) => els.grid.append(productCard(product)));
  els.empty.hidden = visible.length > 0;
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add('show');
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => els.toast.classList.remove('show'), 2400);
}

function addToCart(id) {
  const existing = state.cart.find((item) => item.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({ id, quantity: 1 });
  }
  const product = products.find((item) => item.id === id);
  renderCart();
  showToast(`${product.name} added to bag`);
}

function updateQuantity(id, change) {
  const existing = state.cart.find((item) => item.id === id);
  if (!existing) return;
  existing.quantity += change;
  if (existing.quantity <= 0) {
    state.cart = state.cart.filter((item) => item.id !== id);
  }
  renderCart();
}

function cartTotal() {
  return state.cart.reduce((sum, item) => {
    const product = products.find((entry) => entry.id === item.id);
    return sum + product.price * item.quantity;
  }, 0);
}

function renderCart() {
  const count = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  els.cartCount.textContent = count;
  els.cartItems.innerHTML = '';
  state.cart.forEach((item) => {
    const product = products.find((entry) => entry.id === item.id);
    const row = document.createElement('article');
    row.className = 'cart-item';
    row.dataset.testid = `cart-item-${product.id}`;
    row.innerHTML = `
      <div class="cart-thumb has-photo ${product.shape}" style="--product-tone: ${product.tone}; --product-light: ${product.light};">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
      </div>
      <div class="cart-item-copy">
        <h3>${product.name}</h3>
        <p>${product.material}</p>
        <div class="quantity-row">
          <strong>${money.format(product.price * item.quantity)}</strong>
          <div class="quantity-controls" aria-label="Quantity for ${product.name}">
            <button type="button" data-quantity="${product.id}" data-change="-1" data-testid="button-minus-${product.id}">−</button>
            <span data-testid="text-quantity-${product.id}">${item.quantity}</span>
            <button type="button" data-quantity="${product.id}" data-change="1" data-testid="button-plus-${product.id}">+</button>
          </div>
        </div>
      </div>
    `;
    els.cartItems.append(row);
  });
  els.cartEmpty.hidden = state.cart.length > 0;
  els.cartSummary.hidden = state.cart.length === 0;
  els.cartSubtotal.textContent = money.format(cartTotal());
}

function openCart() {
  els.cartDrawer.classList.add('open');
  els.cartDrawer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('cart-open');
}

function closeCart() {
  els.cartDrawer.classList.remove('open');
  els.cartDrawer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('cart-open');
}

function openProduct(id) {
  const product = products.find((item) => item.id === id);
  els.dialogContent.innerHTML = `
    <div class="dialog-image product-image has-photo ${product.shape}" style="--product-tone: ${product.tone}; --product-light: ${product.light};">
      <img src="${product.image}" alt="${product.name} product photograph" />
      <span class="product-badge">${product.badge}</span>
    </div>
    <div class="dialog-copy">
      <p class="eyebrow">${product.category}</p>
      <h2 id="dialog-title">${product.name}</h2>
      <strong>${money.format(product.price)}</strong>
      <p>${product.description}</p>
      <ul class="detail-list">
        ${product.details.map((detail) => `<li>${detail}</li>`).join('')}
      </ul>
      <button class="primary-button" type="button" data-add-product="${product.id}" data-testid="button-dialog-add">Add to bag</button>
    </div>
  `;
  els.dialog.showModal();
  document.body.classList.add('dialog-open');
}

function closeProduct() {
  els.dialog.close();
  document.body.classList.remove('dialog-open');
}

function openCheckout() {
  if (!state.cart.length) {
    showToast('Add a piece before checkout.');
    return;
  }
  closeCart();
  els.checkoutModal.classList.add('open');
  els.checkoutModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('checkout-open');
}

function closeCheckout() {
  els.checkoutModal.classList.remove('open');
  els.checkoutModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('checkout-open');
}

function scrollToTarget(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  document.body.classList.remove('menu-open');
  els.menuToggle?.setAttribute('aria-expanded', 'false');
}

document.addEventListener('click', (event) => {
  const addButton = event.target.closest('[data-add-product]');
  const viewButton = event.target.closest('[data-view-product]');
  const scrollButton = event.target.closest('[data-scroll-target]');
  const quantityButton = event.target.closest('[data-quantity]');
  const filterShortcut = event.target.closest('[data-filter-shortcut]');

  if (addButton) addToCart(addButton.dataset.addProduct);
  if (viewButton) openProduct(viewButton.dataset.viewProduct);
  if (scrollButton) scrollToTarget(scrollButton.dataset.scrollTarget);
  if (filterShortcut) {
    state.filter = filterShortcut.dataset.filterShortcut;
    els.filterRow.querySelectorAll('.filter-chip').forEach((button) => {
      button.classList.toggle('active', button.dataset.filter === state.filter);
    });
    renderProducts();
  }
  if (quantityButton) updateQuantity(quantityButton.dataset.quantity, Number(quantityButton.dataset.change));
  if (event.target.closest('[data-cart-open]')) openCart();
  if (event.target.closest('[data-cart-close]')) closeCart();
  if (event.target.closest('[data-dialog-close]')) closeProduct();
  if (event.target.closest('[data-checkout]')) openCheckout();
  if (event.target.closest('[data-checkout-close]')) closeCheckout();
});

els.search.addEventListener('input', (event) => {
  state.search = event.target.value;
  renderProducts();
});

els.filterRow.addEventListener('click', (event) => {
  const chip = event.target.closest('[data-filter]');
  if (!chip) return;
  state.filter = chip.dataset.filter;
  els.filterRow.querySelectorAll('.filter-chip').forEach((button) => {
    button.classList.toggle('active', button === chip);
  });
  renderProducts();
});

els.themeToggle.addEventListener('click', () => {
  setTheme(state.theme === 'dark' ? 'light' : 'dark');
});

els.menuToggle?.addEventListener('click', () => {
  const isOpen = document.body.classList.toggle('menu-open');
  els.menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelector('[data-appointment-form]').addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  els.formStatus.textContent = `Thank you, ${formData.get('name')}. Your ${formData.get('interest').toLowerCase()} appointment request is ready to send.`;
  event.currentTarget.reset();
});

document.querySelector('[data-checkout-form]').addEventListener('submit', (event) => {
  event.preventDefault();
  els.checkoutStatus.textContent = `Preview order reserved for ${money.format(cartTotal())}.`;
  showToast('Preview checkout complete');
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeCart();
    closeCheckout();
    if (els.dialog.open) closeProduct();
    document.body.classList.remove('menu-open');
    els.menuToggle?.setAttribute('aria-expanded', 'false');
  }
});

els.dialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));

setTheme();
renderProducts();
renderCart();
