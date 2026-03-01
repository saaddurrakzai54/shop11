document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mouse Follower Effect
    const cursorGlow = document.querySelector('.cursor-glow');
    
    document.addEventListener('mousemove', (e) => {
        // Only run if the cursor glow is visible (not on mobile)
        if (window.innerWidth > 768) {
            cursorGlow.style.left = e.clientX + 'px';
            cursorGlow.style.top = e.clientY + 'px';
        }
    });
    
    // Make Cursor glow slightly bigger on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .product-card');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorGlow.style.width = '400px';
            cursorGlow.style.height = '400px';
            cursorGlow.style.background = 'radial-gradient(circle, rgba(0, 255, 200, 0.1) 0%, transparent 70%)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursorGlow.style.width = '300px';
            cursorGlow.style.height = '300px';
            cursorGlow.style.background = 'radial-gradient(circle, rgba(0, 243, 255, 0.07) 0%, transparent 70%)';
        });
    });

    // 2. Header Scroll Effect
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. Floating Image random initial delay so they don't bounce together perfectly
    const floatingElements = document.querySelectorAll('.floating-element');
    const shadows = document.querySelectorAll('.shadow');
    
    floatingElements.forEach((el, index) => {
        const delay = (index * 0.7) + 's';
        el.style.animationDelay = delay;
        if(shadows[index]) shadows[index].style.animationDelay = delay;
    });

    // 4. Notifications System for Add to Cart
    const addCartButtons = document.querySelectorAll('.add-to-cart');
    const notification = document.getElementById('notification');
    let notifTimeout;

    const showNotification = (message) => {
        notification.textContent = message;
        notification.classList.add('show');
        
        clearTimeout(notifTimeout);
        notifTimeout = setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    };

    addCartButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            showNotification('جادوئی پراڈکٹ کارٹ میں شامل ہو گئی! 🛒');
        });
    });

    // 5. Video Modal
    const videoBtn = document.querySelector('.hero-actions .secondary');
    const modal = document.getElementById('videoModal');
    const closeModal = document.querySelector('.close-modal');

    if(videoBtn) {
        videoBtn.addEventListener('click', () => {
            modal.style.display = 'flex';
            // Slight delay to allow display flex to apply before opacity transition
            setTimeout(() => {
                modal.classList.add('show');
            }, 10);
        });
    }

    if(closeModal) {
        closeModal.addEventListener('click', () => {
            modal.classList.remove('show');
            setTimeout(() => {
                modal.style.display = 'none';
            }, 300); // Wait for transition to finish
        });
    }

    // Close modal if clicking outside content
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
            setTimeout(() => {
                modal.style.display = 'none';
            }, 300);
        }
    });

    // Contact button demo action
    const contactBtn = document.getElementById('contactBtn');
    if(contactBtn) {
        contactBtn.addEventListener('click', () => {
            showNotification('رابطہ کی سہولت جلد فعال کر دی جائے گی۔');
        });
    }
});
