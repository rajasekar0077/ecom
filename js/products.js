// Products Module
let allProducts = [];

// Load products
async function loadProducts() {
    try {
        const response = await fetch('data/products.json');
        const data = await response.json();
        allProducts = data.products;
        displayProducts(allProducts);
    } catch (error) {
        console.error('Error loading products:', error);
        // Fallback to sample data if JSON fails to load
        allProducts = [
            {
                id: 1, name: "Wireless Headphones", category: "Electronics", price: 79.99,
                image: "https://via.placeholder.com/200?text=Wireless+Headphones",
                description: "High-quality wireless headphones with noise cancellation",
                rating: 4.5, reviews: 128
            },
            {
                id: 2, name: "USB-C Cable", category: "Electronics", price: 9.99,
                image: "https://via.placeholder.com/200?text=USB-C+Cable",
                description: "Durable USB-C charging cable, 6ft length",
                rating: 4.8, reviews: 256
            },
            {
                id: 3, name: "Organic Coffee", category: "Groceries", price: 12.99,
                image: "https://via.placeholder.com/200?text=Organic+Coffee",
                description: "Premium organic coffee beans, freshly roasted",
                rating: 4.7, reviews: 89
            },
            {
                id: 4, name: "Whole Wheat Bread", category: "Groceries", price: 3.99,
                image: "https://via.placeholder.com/200?text=Whole+Wheat+Bread",
                description: "Fresh whole wheat bread, baked daily",
                rating: 4.6, reviews: 145
            },
            {
                id: 5, name: "T-Shirt", category: "Clothing", price: 19.99,
                image: "https://via.placeholder.com/200?text=T-Shirt",
                description: "100% cotton comfortable t-shirt",
                rating: 4.4, reviews: 201
            },
            {
                id: 6, name: "Jeans", category: "Clothing", price: 49.99,
                image: "https://via.placeholder.com/200?text=Jeans",
                description: "Classic denim jeans, durable and stylish",
                rating: 4.5, reviews: 178
            },
            {
                id: 7, name: "Garden Gloves", category: "Home", price: 8.99,
                image: "https://via.placeholder.com/200?text=Garden+Gloves",
                description: "Waterproof garden gloves for all your gardening needs",
                rating: 4.3, reviews: 92
            },
            {
                id: 8, name: "Plant Pot", category: "Home", price: 14.99,
                image: "https://via.placeholder.com/200?text=Plant+Pot",
                description: "12-inch ceramic plant pot with drainage holes",
                rating: 4.6, reviews: 134
            }
        ];
        displayProducts(allProducts);
    }
}

// Display products
function displayProducts(products) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    if (products.length === 0) {
        productsGrid.innerHTML = '<p class="empty-message">No products found.</p>';
        return;
    }

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-description">${product.description}</div>
                <div class="product-rating">⭐ ${product.rating} (${product.reviews} reviews)</div>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Filter products
function filterProducts() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const categoryFilter = document.getElementById('categoryFilter').value;
    const priceFilter = parseInt(document.getElementById('priceFilter').value);
    const sortFilter = document.getElementById('sortFilter').value;

    // Update price display
    document.getElementById('priceValue').textContent = '$' + priceFilter;

    // Filter
    let filtered = allProducts.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchInput) || 
                            product.description.toLowerCase().includes(searchInput);
        const matchesCategory = categoryFilter === '' || product.category === categoryFilter;
        const matchesPrice = product.price <= priceFilter;

        return matchesSearch && matchesCategory && matchesPrice;
    });

    // Sort
    switch(sortFilter) {
        case 'name':
            filtered.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filtered.sort((a, b) => b.rating - a.rating);
            break;
    }

    displayProducts(filtered);
}

// Initialize products on page load
document.addEventListener('DOMContentLoaded', loadProducts);
