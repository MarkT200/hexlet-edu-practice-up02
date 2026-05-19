// js/catalog.js

// Используем тот же массив products из data.js, но если его нет — объявляем здесь
let products = [];

if (typeof window.products !== 'undefined') {
    products = window.products;
} else {
    // Если data.js не подключён как модуль
    products = [
        { id: 1, name: "Воронка HARIO V60-02", category: "accessories", price: 2200, image: "assets/images/products/v60-white.png", description: "Керамическая воронка HARIO V60-02 белая." },
        { id: 2, name: "Сервер HARIO V60-02", category: "accessories", price: 1650, image: "assets/images/products/server-glass.png", description: "Стеклянный сервер HARIO V60." },
        { id: 3, name: "Чайник Timemore Fish", category: "accessories", price: 4900, image: "assets/images/products/timemore-fish.png", description: "Gooseneck чайник 600 мл." },
        { id: 4, name: "Бразилия Сантос", category: "coffee", price: 850, image: "assets/images/products/brazil-santos.png", description: "100% арабика, 250 г." },
        { id: 5, name: "Эфиопия Иргачеффе", category: "coffee", price: 950, image: "assets/images/products/ethiopia.png", description: "Светлая обжарка." },
        { id: 6, name: "Воронка HARIO V60-02 (чёрная)", category: "accessories", price: 2300, image: "assets/images/products/v60-black.png", description: "Керамическая воронка чёрная." },
        { id: 7, name: "Дрип-пакеты (набор 10 шт)", category: "coffee", price: 650, image: "assets/images/products/drip-packs.png", description: "Набор фильтр-пакетов." },
        { id: 8, name: "Scale Timemore Black Mirror", category: "accessories", price: 3200, image: "assets/images/products/scale.png", description: "Цифровые весы с таймером." }
    ];
}

function renderCatalog(filteredProducts) {
    const container = document.getElementById('catalog-products');
    if (!container) return;

    container.innerHTML = filteredProducts.map(product => `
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

// Фильтрация
function filterProducts() {
    const searchValue = document.getElementById('search-input').value.toLowerCase().trim();
    const activeCategory = document.querySelector('.filter-btn.active').dataset.category;

    let filtered = products;

    // Фильтр по категории
    if (activeCategory !== 'all') {
        filtered = filtered.filter(product => product.category === activeCategory);
    }

    // Фильтр по поиску
    if (searchValue) {
        filtered = filtered.filter(product => 
            product.name.toLowerCase().includes(searchValue)
        );
    }

    renderCatalog(filtered);
}

// Инициализация каталога
document.addEventListener('DOMContentLoaded', () => {
    renderCatalog(products);

    // Поиск
    document.getElementById('search-input').addEventListener('input', filterProducts);

    // Кнопки категорий
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterProducts();
        });
    });

    // Добавление в корзину (глобальный обработчик)
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart')) {
            const id = parseInt(e.target.getAttribute('data-id'));
            if (typeof addToCart === 'function') {
                addToCart(id);
            }
        }
    });
});