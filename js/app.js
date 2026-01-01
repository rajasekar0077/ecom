// Main App Navigation

// Show specific page
function showPage(pageName) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    // Show selected page
    const selectedPage = document.getElementById(pageName + '-page');
    if (selectedPage) {
        selectedPage.classList.add('active');

        // Load specific data when page is shown
        if (pageName === 'cart') {
            displayCart();
        } else if (pageName === 'orders') {
            displayOrders();
        } else if (pageName === 'products') {
            filterProducts();
        }

        // Scroll to top
        window.scrollTo(0, 0);
    }
}

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    // Load initial data
    loadCartAndOrders();
    
    // Show home page by default
    showPage('home');
});
