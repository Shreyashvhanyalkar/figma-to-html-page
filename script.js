// Mobile menu functionality
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const closeMenu = document.querySelector('.close-menu');
    
    // Open mobile menu
    mobileMenuToggle.addEventListener('click', function() {
        mobileMenu.style.right = '0';
    });
    
    // Close mobile menu
    closeMenu.addEventListener('click', function() {
        mobileMenu.style.right = '-100%';
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!mobileMenu.contains(event.target) && !mobileMenuToggle.contains(event.target)) {
            mobileMenu.style.right = '-100%';
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            mobileMenu.style.right = '-100%';
        }
    });
});