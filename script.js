// ===========================
// DATA PRODUK
// ===========================
const products = [
    {
        id: 1,
        name: "Paket Premium Gourmet",
        price: 350000,
        servings: 20,
        image: "🍗",
        category: "Paket",
        description: "Paket lengkap dengan menu premium berkualitas tinggi",
        ingredients: ["Ayam Premium", "Daging Sapi Pilihan", "Seafood Segar", "Sayuran Organik", "Rempah Pilihan"],
        menu: ["Ayam Goreng Madu", "Daging Sapi Lada Hitam", "Udang Teriyaki", "Sayur Capcay Premium", "Nasi Putih", "Dessert Spesial"]
    },
    {
        id: 2,
        name: "Paket Standar Nikmat",
        price: 250000,
        servings: 20,
        image: "🍖",
        category: "Paket",
        description: "Paket standard dengan cita rasa autentik Indonesia",
        ingredients: ["Ayam Berkualitas", "Daging Sapi", "Sayuran Segar", "Rempah Tradisional"],
        menu: ["Ayam Goreng Kuning", "Daging Sapi Rendang", "Sambal Matah", "Sayur Lodeh", "Nasi Putih", "Buah Segar"]
    },
    {
        id: 3,
        name: "Paket Seafood Spesial",
        price: 400000,
        servings: 20,
        image: "🦐",
        category: "Seafood",
        description: "Spesialisasi hidangan laut segar dari pantai terpercaya",
        ingredients: ["Udang Segar", "Ikan Snapper", "Kepiting", "Cumi-Cumi", "Tapioka", "Bumbu Pilihan"],
        menu: ["Udang Goreng Asam Manis", "Ikan Bakar Bumbu Spesial", "Kepiting Saus Padang", "Calamari Goreng", "Nasi Putih", "Sambal Udang"]
    },
    {
        id: 4,
        name: "Paket Vegetarian",
        price: 200000,
        servings: 20,
        image: "🥗",
        category: "Vegetarian",
        description: "Menu sehat dan lezat khusus vegetarian dengan nutrisi lengkap",
        ingredients: ["Tahu Organik", "Tempe", "Sayuran Segar", "Kacang-Kacangan", "Rempah Natural"],
        menu: ["Tahu Goreng Bumbu Kacang", "Tempe Terasi", "Perkedel Kentang", "Tumis Sayuran Hijau", "Nasi Putih", "Sup Sayuran"]
    },
    {
        id: 5,
        name: "Paket Nasi Kuning",
        price: 180000,
        servings: 20,
        image: "🍚",
        category: "Nasi",
        description: "Nasi kuning tradisional dengan lauk pauk istimewa",
        ingredients: ["Beras Berkualitas", "Kunyit Segar", "Kelapa Parut", "Ayam", "Telur", "Bumbu Tradisional"],
        menu: ["Nasi Kuning Kumplit", "Ayam Goreng", "Telur Dadar", "Sambal Matah", "Acar Mentimun", "Krupuk"]
    },
    {
        id: 6,
        name: "Paket Dessert Mewah",
        price: 150000,
        servings: 20,
        image: "🎂",
        category: "Dessert",
        description: "Koleksi dessert premium untuk acara istimewa Anda",
        ingredients: ["Coklat Premium", "Mentega", "Telur Segar", "Buah-Buahan Import", "Krim", "Vanila Alami"],
        menu: ["Brownies Coklat Premium", "Cheese Cake New York", "Tart Buah Segar", "Mousse Coklat", "Kue Lapis Legit", "Puding Rasa Buah"]
    }
];

// ===========================
// STATE MANAGEMENT
// ===========================
let cart = [];
let currentProduct = null;

// ===========================
// UTILITY FUNCTIONS
// ===========================

// Format harga ke Rupiah
function formatPrice(price) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(price);
}

// Toggle shopping cart sidebar
function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}

// Update cart display
function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const cartContent = document.getElementById('cartContent');
    const cartSummary = document.getElementById('cartSummary');

    // Update counter
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

    if (cart.length === 0) {
        cartContent.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Keranjang kosong</p>
            </div>
        `;
        cartSummary.style.display = 'none';
    } else {
        // Render cart items
        cartContent.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-header">
                    <h3 class="cart-item-name">${item.name}</h3>
                    <button class="cart-item-delete" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <p class="cart-item-price">Rp ${item.price.toLocaleString('id-ID')}/paket</p>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span class="qty-display">${item.quantity}</span>
                    <button class="qty-btn plus" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
            </div>
        `).join('');

        // Update summary
        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const totalServings = cart.reduce((sum, item) => sum + (item.servings * item.quantity), 0);
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

        document.getElementById('totalItems').textContent = totalItems;
        document.getElementById('totalServings').textContent = totalServings;
        document.getElementById('totalPrice').textContent = formatPrice(totalPrice);

        cartSummary.style.display = 'block';
    }
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Update quantity
function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
    } else {
        const item = cart.find(item => item.id === productId);
        if (item) {
            item.quantity = newQuantity;
            updateCart();
        }
    }
}

// ===========================
// PRODUCT DISPLAY
// ===========================

// Render products
function renderProducts(productsToRender = products) {
    const productsGrid = document.getElementById('productsGrid');
    
    if (productsToRender.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem; color: #6b7280;">Tidak ada produk yang sesuai</p>';
        return;
    }

    productsGrid.innerHTML = productsToRender.map(product => `
        <div class="product-card" onclick="openModal(${product.id})">
            <div class="product-header">${product.image}</div>
            <div class="product-body">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                
                <div class="product-info">
                    <div>
                        <i class="fas fa-users"></i>
                        <span>${product.servings} porsi</span>
                    </div>
                    <div>
                        <i class="fas fa-clock"></i>
                        <span>Terjadwal</span>
                    </div>
                </div>

                <div class="product-footer">
                    <div class="product-price">
                        <span class="price-amount">${formatPrice(product.price)}</span>
                        <span class="price-label">per paket</span>
                    </div>
                    <button class="btn-add" onclick="event.stopPropagation(); addToCart(${product.id})">
                        + Keranjang
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Filter products by search
function filterProducts() {
    const searchInput = document.getElementById('searchInput');
    const searchTerm = searchInput.value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm)
    );

    renderProducts(filtered);
}

// ===========================
// MODAL FUNCTIONS
// ===========================

// Open product modal
function openModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    currentProduct = product;

    const modal = document.getElementById('productModal');
    const modalHeader = document.getElementById('modalHeader');
    const modalBody = document.getElementById('modalBody');
    const modalPrice = document.getElementById('modalPrice');

    // Set header
    modalHeader.innerHTML = `<div style="font-size: 4rem;">${product.image}</div>`;

    // Set body
    modalBody.innerHTML = `
        <h2 style="font-size: 1.875rem; font-weight: 700; margin-bottom: 0.5rem;">${product.name}</h2>
        <p style="color: #6b7280; margin-bottom: 1.5rem;">${product.description}</p>

        <div class="modal-grid">
            <div class="modal-section">
                <h3><i class="fas fa-leaf"></i> Bahan-Bahan</h3>
                <ul class="modal-list">
                    ${product.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}
                </ul>
            </div>

            <div class="modal-section">
                <h3><i class="fas fa-utensils"></i> Menu</h3>
                <ul class="modal-list">
                    ${product.menu.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
        </div>
    `;

    // Set price
    modalPrice.textContent = formatPrice(product.price);

    // Show modal
    modal.classList.add('active');
}

// Close modal
function closeModal() {
    const modal = document.getElementById('productModal');
    modal.classList.remove('active');
}

// Add from modal
function addFromModal() {
    if (currentProduct) {
        addToCart(currentProduct.id);
        closeModal();
    }
}

// Close modal when clicking outside
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('productModal');
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
});

// ===========================
// MAP INITIALIZATION
// ===========================

function initMap() {
    // Koordinat lokasi catering di Surakarta
    const latitude = -7.5505;
    const longitude = 110.8145;

    // Inisialisasi peta
    const map = L.map('map').setView([latitude, longitude], 13);

    // Tambah tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
    }).addTo(map);

    // Tambah marker
    const marker = L.marker([latitude, longitude]).addTo(map);
    
    marker.bindPopup(`
        <div style="font-weight: bold; margin-bottom: 0.5rem;">Catering "Cita Rasa Premium"</div>
        <div style="margin-bottom: 0.25rem;">Jl. Diponegoro 45, Surakarta</div>
        <div>Telp: 081-234-567-890</div>
    `).openPopup();
}

// ===========================
// INITIALIZATION
// ===========================

document.addEventListener('DOMContentLoaded', function() {
    // Render products
    renderProducts();

    // Initialize map
    if (document.getElementById('map')) {
        // Tunggu Leaflet library untuk load
        if (typeof L !== 'undefined') {
            initMap();
        } else {
            // Coba lagi setelah beberapa saat
            setTimeout(function() {
                if (typeof L !== 'undefined') {
                    initMap();
                }
            }, 1000);
        }
    }

    // Update cart on page load
    updateCart();

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                const target = document.querySelector(href);
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// ===========================
// EVENT LISTENERS
// ===========================

// Search real-time
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keyup', filterProducts);
    }
});

// Close cart when clicking outside
document.addEventListener('DOMContentLoaded', function() {
    const cartOverlay = document.getElementById('cartOverlay');
    if (cartOverlay) {
        cartOverlay.addEventListener('click', toggleCart);
    }
});