// js/cart.js

function renderCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const container = document.getElementById('cart-items');
    const totalContainer = document.getElementById('cart-total');

    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <p style="text-align: center; padding: 3rem; font-size: 1.2rem;">
                Корзина пуста 😔<br><br>
                <a href="catalog.html" style="color: #8B5A2B;">Перейти в каталог</a>
            </p>`;
        totalContainer.innerHTML = '';
        return;
    }

    let total = 0;

    container.innerHTML = cart.map((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        return `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h3>${item.name}</h3>
                    <p class="price">${item.price.toLocaleString('ru-RU')} ₽</p>
                </div>
                <div class="cart-quantity">
                    <button onclick="changeQuantity(${index}, -1)">–</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${index}, 1)">+</button>
                </div>
                <div class="cart-item-total">
                    ${itemTotal.toLocaleString('ru-RU')} ₽
                </div>
                <button onclick="removeFromCart(${index})" class="remove-btn">✕</button>
            </div>
        `;
    }).join('');

    totalContainer.innerHTML = `
        <h3>Итого: <strong>${total.toLocaleString('ru-RU')} ₽</strong></h3>
    `;
}

function changeQuantity(index, change) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart[index].quantity += change;

    if (cart[index].quantity < 1) cart[index].quantity = 1;

    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
}

function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
}

function checkout() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) return;
    
    alert('🎉 Спасибо за заказ! Это демонстрационный проект. В реальности здесь была бы оплата.');
    // localStorage.removeItem('cart'); // можно раскомментировать
    renderCart();
}

// Инициализация
document.addEventListener('DOMContentLoaded', () => {
    renderCart();
});