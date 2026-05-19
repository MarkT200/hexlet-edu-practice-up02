// js/main.js

const products = [
    {
        id: 1,
        name: "Воронка HARIO V60-02",
        category: "accessories",
        price: 2200,
        image: "assets/images/products/v60-white.png",
        description: "Керамическая воронка HARIO V60-02 белая."
    },
    {
        id: 2,
        name: "Сервер HARIO V60-02",
        category: "accessories",
        price: 1650,
        image: "assets/images/products/server-glass.png",
        description: "Стеклянный сервер HARIO V60."
    },
    {
        id: 3,
        name: "Чайник Timemore Fish",
        category: "accessories",
        price: 4900,
        image: "assets/images/products/timemore-fish.png",
        description: "Gooseneck чайник 600 мл."
    },
    {
        id: 4,
        name: "Бразилия Сантос",
        category: "coffee",
        price: 850,
        image: "assets/images/products/brazil-santos.png",
        description: "100% арабика, 250 г."
    },
    {
        id: 5,
        name: "Эфиопия Иргачеффе",
        category: "coffee",
        price: 950,
        image: "assets/images/products/ethiopia.png",
        description: "Светлая обжарка, ягодные ноты."
    },
    {
        id: 6,
        name: "Воронка HARIO V60-02 (чёрная)",
        category: "accessories",
        price: 2300,
        image: "assets/images/products/v60-black.png",
        description: "Керамическая воронка HARIO V60-02 чёрная."
    },
    {
        id: 7,
        name: "Дрип-пакеты (набор 10 шт)",
        category: "coffee",
        price: 650,
        image: "assets/images/products/drip-packs.png",
        description: "Набор фильтр-пакетов для быстрого заваривания."
    },
    {
        id: 8,
        name: "Scale Timemore Black Mirror",
        category: "accessories",
        price: 3200,
        image: "assets/images/products/scale.png",
        description: "Цифровые весы с таймером."
    }
];

// Рендер популярных товаров (первые 4 или 8)
function renderPopularProducts() {
    const container = document.getElementById('popular-products');
    if (!container) return;

    container.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="price">${product.price.toLocaleString('ru-RU')} ₽</p>
                <button class="add-to-cart" data-id="${product.id}">
                    В корзину
                </button>
            </div>
        </div>
    `).join('');
}

// Обновление счётчика корзины
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const countElement = document.getElementById('cart-count');
    if (countElement) countElement.textContent = cart.length;
}

// Добавление в корзину
function addToCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const product = products.find(p => p.id === productId);
    
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();

    alert('✅ Товар добавлен в корзину!');
}

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    renderPopularProducts();
    updateCartCount();

    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart')) {
            const id = parseInt(e.target.getAttribute('data-id'));
            addToCart(id);
        }
    });
});