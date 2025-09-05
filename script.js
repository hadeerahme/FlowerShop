document.addEventListener("DOMContentLoaded", function() {
    document.addEventListener('click', function(event) {
        if (event.target.closest('.nav_search')) {
            document.querySelector('.search-bar').classList.add('search-bar-active');
        } else if (event.target.closest('.search-cancel')) {
            document.querySelector('.search-bar').classList.remove('search-bar-active');
        }
    });
});
/////////////////////////////////////////

// Show and hide forms with toggle
function toggleForms(showLogin) {
    document.getElementById('loginForm').style.display = showLogin ? 'block' : 'none';
    document.getElementById('signupForm').style.display = showLogin ? 'none' : 'block';
}

// Event listeners
document.getElementById('userIcon').addEventListener('click', () => toggleForms(true)); // Show login form
document.getElementById('goToSignUp').addEventListener('click', () => toggleForms(false)); // Show signup form
document.getElementById('goToLogin').addEventListener('click', () => toggleForms(true)); // Show login form

// Close forms
document.querySelectorAll('.form-cancel').forEach(button => {
    button.addEventListener('click', () => {
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('signupForm').style.display = 'none';
    });
});
//////////////////////////////////////////////////////////////
// Toggle the visibility of the cart
function open_close_cart() {
    document.getElementById('cart').classList.toggle('active');
}

// Initialize the cart from localStorage
function updateCart() {
    const cartItemsContainer = document.getElementById("cart_items");
    const cart = JSON.parse(localStorage.getItem('cart')) || [];

    let total_Price = 0;
    let total_count = 0;
    cartItemsContainer.innerHTML = "";

    cart.forEach((item, index) => {
        let total_Price_item = item.price * item.quantity;
        total_Price += total_Price_item;
        total_count += item.quantity;

        cartItemsContainer.innerHTML += `
            <div class="item_cart">
                <img src="${item.img}" alt="${item.name}">
                <div class="content">
                    <h4>${item.name}</h4>
                    <p class="price_cart">$${total_Price_item}</p>
                    <div class="quantity_control">
                        <button class="decrease_quantity" data-index="${index}">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="increase_quantity" data-index="${index}">+</button>
                    </div>
                </div>
                <button class="delete_item" data-index="${index}"><i class="fa-solid fa-trash-can"></i></button>
            </div>
        `;
    });

    // Update total price and count
    document.querySelector('.price_cart_total').textContent = `$ ${total_Price}`;
    document.querySelector('.Count_item_cart').textContent = total_count;
    document.querySelector('#cart-item-count').textContent = total_count; // Update icon count
}

// Add product to the cart
function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push({...product, quantity: 1});
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
}

// Handle quantity increase
function increaseQuantity(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart[index].quantity += 1;
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
}

// Handle quantity decrease
function decreaseQuantity(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart[index].quantity > 1) {
        cart[index].quantity -= 1;
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
}

// Remove item from the cart
function removeFromCart(index) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
}

// Load cart data from the JSON file and handle adding items to cart
fetch('products.json')
    .then(response => response.json())
    .then(data => {
        const addToCartButtons = document.querySelectorAll(".product-cart-btn");

        addToCartButtons.forEach(button => {
            button.addEventListener("click", (event) => {
                const productId = event.target.getAttribute('data-id');
                const selectedProduct = data.find(product => product.id == productId);
                addToCart(selectedProduct);
            });
        });
    });

// Handle actions like increasing, decreasing, and removing items
document.addEventListener("click", (event) => {
    if (event.target.classList.contains("increase_quantity")) {
        const itemIndex = event.target.getAttribute("data-index");
        increaseQuantity(itemIndex);
    } else if (event.target.classList.contains("decrease_quantity")) {
        const itemIndex = event.target.getAttribute("data-index");
        decreaseQuantity(itemIndex);
    } else if (event.target.classList.contains("delete_item")) {
        const itemIndex = event.target.getAttribute("data-index");
        removeFromCart(itemIndex);
    }
});

updateCart();
