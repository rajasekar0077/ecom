// Cart Module
let cart = [];
let orders = [];

// Load cart and orders from localStorage
function loadCartAndOrders() {
    const savedCart = localStorage.getItem('cart');
    const savedOrders = localStorage.getItem('orders');
    
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
    
    if (savedOrders) {
        orders = JSON.parse(savedOrders);
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// Save orders to localStorage
function saveOrders() {
    localStorage.setItem('orders', JSON.stringify(orders));
}

// Add to cart
function addToCart(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    saveCart();
    showNotification(`${product.name} added to cart!`);
}

// Update cart count
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

// Display cart items
function displayCart() {
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-message">Your cart is empty. <a href="#" onclick="showPage(\'products\')">Continue shopping!</a></p>';
        document.querySelector('.cart-summary').style.display = 'none';
        return;
    }

    document.querySelector('.cart-summary').style.display = 'block';
    cartItems.innerHTML = '';

    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)} each</div>
                <div class="cart-item-quantity">
                    <button onclick="updateQuantity(${item.id}, -1)">−</button>
                    <input type="number" value="${item.quantity}" min="1" onchange="updateQuantityInput(${item.id}, this.value)">
                    <button onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
            <div class="cart-item-total">
                <strong>$${(item.price * item.quantity).toFixed(2)}</strong>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    updateCartSummary();
}

// Update quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity < 1) {
            removeFromCart(productId);
        } else {
            saveCart();
            displayCart();
        }
    }
}

// Update quantity from input
function updateQuantityInput(productId, newQuantity) {
    const quantity = parseInt(newQuantity);
    if (quantity < 1) {
        removeFromCart(productId);
    } else {
        const item = cart.find(item => item.id === productId);
        if (item) {
            item.quantity = quantity;
            saveCart();
            displayCart();
        }
    }
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    displayCart();
}

// Update cart summary
function updateCartSummary() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = subtotal * 0.10;
    const total = subtotal + tax;

    document.getElementById('subtotal').textContent = '$' + subtotal.toFixed(2);
    document.getElementById('tax').textContent = '$' + tax.toFixed(2);
    document.getElementById('total').textContent = '$' + total.toFixed(2);
    document.getElementById('checkoutTotal').textContent = '$' + total.toFixed(2);
}

// Place order
function placeOrder(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const customerName = document.getElementById('customerName').value;
    const customerEmail = document.getElementById('customerEmail').value;
    const customerPhone = document.getElementById('customerPhone').value;
    const customerAddress = document.getElementById('customerAddress').value;
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = subtotal * 0.10;
    const total = subtotal + tax;

    const order = {
        id: 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        date: new Date().toLocaleDateString(),
        status: 'pending',
        items: [...cart],
        customer: {
            name: customerName,
            email: customerEmail,
            phone: customerPhone,
            address: customerAddress
        },
        payment: paymentMethod,
        subtotal: subtotal,
        tax: tax,
        total: total,
        timeline: [
            { status: 'pending', message: 'Order placed', date: new Date().toLocaleString() }
        ]
    };

    orders.push(order);
    saveOrders();
    
    // Clear cart and form
    cart = [];
    saveCart();
    document.getElementById('checkoutForm').reset();

    // Show success message
    alert(`Order placed successfully!\nOrder ID: ${order.id}\n\nA confirmation email has been sent to ${customerEmail}`);
    
    showPage('orders');
}

// Display orders
function displayOrders() {
    const ordersList = document.getElementById('ordersList');
    
    if (orders.length === 0) {
        ordersList.innerHTML = '<p class="empty-message">No orders yet. <a href="#" onclick="showPage(\'products\')">Start shopping!</a></p>';
        return;
    }

    ordersList.innerHTML = '';

    // Display orders in reverse order (newest first)
    [...orders].reverse().forEach(order => {
        const orderCard = document.createElement('div');
        orderCard.className = 'order-card';
        
        let statusClass = 'status-' + order.status;
        let statusText = order.status.charAt(0).toUpperCase() + order.status.slice(1);

        const itemsHTML = order.items.map(item => 
            `<div class="order-item">
                <span>${item.name} x${item.quantity}</span>
                <span>$${(item.price * item.quantity).toFixed(2)}</span>
            </div>`
        ).join('');

        const timelineHTML = order.timeline.map(event =>
            `<div class="timeline-item">
                <div class="timeline-dot"></div>
                <div>
                    <strong>${event.message}</strong><br>
                    <small>${event.date}</small>
                </div>
            </div>`
        ).join('');

        orderCard.innerHTML = `
            <div class="order-header">
                <div>
                    <div class="order-id">Order #${order.id}</div>
                    <div class="order-date">Placed on ${order.date}</div>
                </div>
                <span class="order-status ${statusClass}">${statusText}</span>
            </div>
            
            <div>
                <strong>Delivery To:</strong>
                <p>${order.customer.name}<br>${order.customer.address}</p>
            </div>

            <div class="order-items">
                <strong>Items:</strong>
                ${itemsHTML}
            </div>

            <div class="order-total">
                Total: $${order.total.toFixed(2)}
            </div>

            <div class="timeline">
                <strong>Order Timeline:</strong>
                ${timelineHTML}
            </div>
        `;
        ordersList.appendChild(orderCard);
    });
}

// Send contact message
function sendMessage(event) {
    event.preventDefault();
    alert('Thank you for contacting us! We will get back to you soon.');
    event.target.reset();
}

// Show notification
function showNotification(message) {
    alert(message);
}

// Initialize cart on page load
document.addEventListener('DOMContentLoaded', loadCartAndOrders);
