// Initialize AOS
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Navigation scroll effect
const navbar = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('navbar-scrolled');
    } else {
        navbar.classList.remove('navbar-scrolled');
    }
});

// Hero Slider
class HeroSlider {
    constructor() {
        this.slides = document.querySelectorAll('.slide');
        this.prevBtn = document.querySelector('.prev');
        this.nextBtn = document.querySelector('.next');
        this.currentSlide = 0;
        this.interval = null;
        
        if (this.slides.length) {
            this.init();
        }
    }
    
    init() {
        this.startAutoPlay();
        
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => {
                this.prevSlide();
                this.resetAutoPlay();
            });
        }
        
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => {
                this.nextSlide();
                this.resetAutoPlay();
            });
        }
    }
    
    goToSlide(index) {
        if (index < 0) index = this.slides.length - 1;
        if (index >= this.slides.length) index = 0;
        
        this.slides.forEach(slide => slide.classList.remove('active'));
        this.slides[index].classList.add('active');
        this.currentSlide = index;
    }
    
    nextSlide() {
        this.goToSlide(this.currentSlide + 1);
    }
    
    prevSlide() {
        this.goToSlide(this.currentSlide - 1);
    }
    
    startAutoPlay() {
        this.interval = setInterval(() => this.nextSlide(), 5000);
    }
    
    resetAutoPlay() {
        clearInterval(this.interval);
        this.startAutoPlay();
    }
}

// Initialize slider
new HeroSlider();

// Menu Data
const menuData = [
    // Appetizers
    { name: 'Edamame', description: 'Steamed soybeans with sea salt', price: '$8', category: 'appetizers' },
    { name: 'Gyoza', description: 'Pan-fried pork dumplings with dipping sauce', price: '$12', category: 'appetizers' },
    { name: 'Spring Rolls', description: 'Crispy vegetable rolls with sweet chili', price: '$10', category: 'appetizers' },
    { name: 'Agedashi Tofu', description: 'Deep-fried tofu in savory dashi broth', price: '$11', category: 'appetizers' },
    // Main Course
    { name: 'Wagyu Beef', description: 'Japanese A5 wagyu with truffle sauce', price: '$85', category: 'main' },
    { name: 'Miso Black Cod', description: 'Marinated black cod with miso glaze', price: '$42', category: 'main' },
    { name: 'Pad Thai', description: 'Rice noodles with shrimp and tofu', price: '$24', category: 'main' },
    { name: 'Green Curry', description: 'Spicy coconut curry with chicken', price: '$22', category: 'main' },
    // Sushi
    { name: 'Omakase', description: 'Chef\'s selection of 12 premium pieces', price: '$95', category: 'sushi' },
    { name: 'Dragon Roll', description: 'Eel, cucumber, avocado with unagi sauce', price: '$22', category: 'sushi' },
    { name: 'Rainbow Roll', description: 'Assorted fish on California roll', price: '$26', category: 'sushi' },
    { name: 'Nigiri Set', description: '8 pieces of assorted nigiri', price: '$38', category: 'sushi' },
    // Desserts
    { name: 'Mochi Ice Cream', description: 'Assorted flavors: matcha, mango, strawberry', price: '$9', category: 'desserts' },
    { name: 'Matcha Cheesecake', description: 'Japanese green tea cheesecake', price: '$12', category: 'desserts' },
    { name: 'Fried Ice Cream', description: 'Tempura ice cream with honey', price: '$11', category: 'desserts' },
    { name: 'Black Sesame Crème Brûlée', description: 'Creamy custard with caramelized sugar', price: '$10', category: 'desserts' }
];

// Render Menu
const menuGrid = document.getElementById('menuGrid');

function renderMenu(category = 'all') {
    if (!menuGrid) return;
    
    let filteredItems = menuData;
    if (category !== 'all') {
        filteredItems = menuData.filter(item => item.category === category);
    }
    
    menuGrid.innerHTML = filteredItems.map(item => `
        <div class="menu-item">
            <div class="menu-item-header">
                <h4>${item.name}</h4>
                <span class="menu-price">${item.price}</span>
            </div>
            <p>${item.description}</p>
        </div>
    `).join('');
}

// Initial render
renderMenu();

// Menu filters
const menuTabs = document.querySelectorAll('.menu-tab');
menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        menuTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderMenu(tab.dataset.category);
    });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
            
            // Close mobile menu
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                navbarCollapse.classList.remove('show');
            }
        }
    });
});

// Reservation Form
const reservationForm = document.getElementById('reservationForm');
if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const guests = document.getElementById('guests').value;
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;
        const terms = document.getElementById('terms').checked;
        
        if (!name || !email || !phone || !guests || !date || !time) {
            alert('Please fill in all required fields');
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        if (!terms) {
            alert('Please agree to the terms and conditions');
            return;
        }
        
        alert(`Thank you ${name}! Your table for ${guests} guest(s) has been reserved. A confirmation will be sent to ${email}.`);
        reservationForm.reset();
    });
}

// Set min date
const dateInput = document.getElementById('date');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
}

// Active navigation
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionBottom = sectionTop + section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollY >= sectionTop && scrollY < sectionBottom) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Stats counter
function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    
    stats.forEach(stat => {
        const target = parseInt(stat.dataset.count);
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.innerText = target + (stat.dataset.count === '10' ? 'K+' : '+');
                clearInterval(timer);
            } else {
                stat.innerText = Math.floor(current) + (stat.dataset.count === '10' ? 'K+' : '+');
            }
        }, 20);
    });
}

const aboutSection = document.getElementById('about');
if (aboutSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(aboutSection);
}

// Gallery Lightbox
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        if (!img) return;
        
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <img src="${img.src}" alt="${img.alt}">
                <button class="lightbox-close">&times;</button>
            </div>
        `;
        
        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';
        
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target.classList.contains('lightbox-close')) {
                lightbox.remove();
                document.body.style.overflow = '';
            }
        });
    });
});