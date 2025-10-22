// Navigation
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            // Close mobile menu if open
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            
            // Scroll to section
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Update active nav link
            document.querySelectorAll('.nav-link').forEach(navLink => {
                navLink.classList.remove('active');
            });
            this.classList.add('active');
        });
    });

    // Form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Message sent successfully! We\'ll get back to you soon.');
            this.reset();
        });
    }

    const orderForm = document.querySelector('.order-form');
    if (orderForm) {
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const productName = document.getElementById('modalProductName').textContent;
            showNotification(`Order placed for ${productName}! We'll contact you shortly.`);
            closeOrderModal();
            this.reset();
        });
    }

    // Close modal when clicking outside
    const modal = document.getElementById('orderModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeOrderModal();
            }
        });
    }

    // Add floating animation to product cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationDelay = `${Math.random() * 0.5}s`;
                entry.target.classList.add('float-in');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.product-card').forEach(card => {
        observer.observe(card);
    });

    // Add scroll effect to navbar
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(12, 14, 28, 0.98)';
            navbar.style.backdropFilter = 'blur(20px)';
        } else {
            navbar.style.background = 'rgba(12, 14, 28, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        }
    });
});

// Scroll to section function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Order Modal Functions
function showOrderModal(productName, price) {
    const modal = document.getElementById('orderModal');
    const productNameElement = document.getElementById('modalProductName');
    const priceElement = document.getElementById('modalPrice');
    
    productNameElement.textContent = productName;
    priceElement.textContent = price;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeOrderModal() {
    const modal = document.getElementById('orderModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Product Details Function
function showProductDetails(productId) {
    const productData = {
        'quantum-150': {
            name: 'QUANTUM 150W',
            efficiency: '24.5%',
            technology: 'Nanocell with AI Optimization',
            features: ['Self-cleaning nano-surface', 'IoT connectivity', 'Adaptive light tracking', 'Weather resistant'],
            description: 'Our entry-level quantum panel with advanced nanocell technology for maximum efficiency in compact spaces.'
        },
        'nova-330': {
            name: 'NOVA 330W',
            efficiency: '26.8%',
            technology: 'Bifacial Hybrid Cells',
            features: ['Dual-sided energy capture', 'Storm resistance', 'Smart weather adaptation', 'Enhanced durability'],
            description: 'Hybrid bifacial design captures reflected light for up to 25% more energy production.'
        },
        'fusion-450': {
            name: 'FUSION 450W',
            efficiency: '28.2%',
            technology: 'Quantum Dot Matrix',
            features: ['Quantum dot enhancement', 'Cloud optimization AI', 'Heat dissipation system', 'Extended warranty'],
            description: 'Quantum dot technology enables unprecedented light absorption across the entire spectrum.'
        },
        'titan-500': {
            name: 'TITAN 500W',
            efficiency: '29.5%',
            technology: 'Neural Network Optimization',
            features: ['AI-powered efficiency', 'Smart grid integration', 'Predictive maintenance', 'Commercial grade'],
            description: 'Commercial-grade panel with neural network optimization for large-scale energy production.'
        }
    };
    
    const product = productData[productId];
    if (product) {
        const detailsHTML = `
            <h2>${product.name}</h2>
            <div class="product-detail">
                <div class="detail-item">
                    <strong>Efficiency:</strong> ${product.efficiency}
                </div>
                <div class="detail-item">
                    <strong>Technology:</strong> ${product.technology}
                </div>
                <div class="detail-item">
                    <strong>Features:</strong>
                    <ul>
                        ${product.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                </div>
                <div class="detail-item">
                    <strong>Description:</strong> ${product.description}
                </div>
            </div>
        `;
        
        showNotification(detailsHTML, true);
    }
}

// Notification System
function showNotification(message, isHTML = false) {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    
    if (isHTML) {
        notification.innerHTML = message;
    } else {
        notification.textContent = message;
    }
    
    // Add close button for HTML notifications
    if (isHTML) {
        const closeBtn = document.createElement('button');
        closeBtn.textContent = '×';
        closeBtn.className = 'notification-close';
        closeBtn.onclick = () => notification.remove();
        notification.appendChild(closeBtn);
    }
    
    document.body.appendChild(notification);
    
    // Add styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(45deg, var(--primary), var(--secondary));
                color: var(--dark);
                padding: 1rem 2rem;
                border-radius: 10px;
                z-index: 3000;
                font-weight: 600;
                box-shadow: 0 10px 30px rgba(0, 245, 255, 0.3);
                max-width: 400px;
                animation: slideIn 0.3s ease;
            }
            
            .notification-close {
                position: absolute;
                top: 5px;
                right: 10px;
                background: none;
                border: none;
                font-size: 1.5rem;
                cursor: pointer;
                color: var(--dark);
            }
            
            .product-detail {
                text-align: left;
                color: var(--dark);
            }
            
            .detail-item {
                margin: 1rem 0;
            }
            
            .detail-item ul {
                margin: 0.5rem 0;
                padding-left: 1.5rem;
            }
            
            .detail-item li {
                margin: 0.25rem 0;
            }
            
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Auto-remove for simple notifications
    if (!isHTML) {
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }
}

// Close modal with escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeOrderModal();
    }
});

// Add some interactive effects
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const angleY = (x - centerX) / 25;
        const angleX = (centerY - y) / 25;
        
        this.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(-10px)';
    });
});