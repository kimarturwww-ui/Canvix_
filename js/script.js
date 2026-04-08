// Cookie Management System
const CookieManager = {
    set(name, value, days = 7) {
        const date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        const expires = `expires=${date.toUTCString()}`;
        const sameSite = 'SameSite=Lax';
        const path = 'path=/';
        document.cookie = `${name}=${encodeURIComponent(value)}; ${expires}; ${path}; ${sameSite}`;
    },

    get(name) {
        const nameEQ = `${name}=`;
        const cookies = document.cookie.split(';');
        for (let cookie of cookies) {
            cookie = cookie.trim();
            if (cookie.indexOf(nameEQ) === 0) {
                return decodeURIComponent(cookie.substring(nameEQ.length));
            }
        }
        return null;
    },

    delete(name) {
        this.set(name, '', -1);
    }
};

const Toast = {
    show(message, duration = 3000) {
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: #000;
            color: #fff;
            padding: 16px 24px;
            border-radius: 8px;
            font-size: 14px;
            z-index: 9999;
            animation: slideIn 0.3s ease;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        `;
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, duration);
    }
};

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href !== '#' && href !== '#undefined') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
}

function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const animate = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current) + ' +';
            requestAnimationFrame(animate);
        } else {
            element.textContent = target + ' +';
        }
    };
    
    animate();
}

function initCounters() {
    const counters = document.querySelectorAll('.stats-box__counter');
    let animated = false;
    
    window.addEventListener('scroll', () => {
        if (animated) return;
        
        counters.forEach(counter => {
            const rect = counter.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.top > 0) {
                animated = true;
                animateCounter(counter, parseInt(counter.textContent));
            }
        });
    });
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        Toast.show('📋 Copied to clipboard!');
    });
}

function trackPageVisit() {
    const visits = CookieManager.get('siteVisits');
    const newVisits = visits ? parseInt(visits) + 1 : 1;
    CookieManager.set('siteVisits', newVisits, 365);
    console.log(`📊 Total visits: ${newVisits}`);
}

function injectAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
        @keyframes spinAvatar {
            0% {
                transform: scale(0.8) rotateY(0deg);
                opacity: 0.5;
            }
            50% {
                transform: scale(1.1) rotateY(180deg);
            }
            100% {
                transform: scale(1) rotateY(360deg);
                opacity: 1;
            }
        }
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        .fade-in-ready {
            opacity: 0;
            transform: translateY(30px);
        }
        .fade-in {
            animation: fadeInUp 0.6s ease forwards;
        }
        .header__nav-link.active {
            font-weight: 700;
            color: #000;
        }
    `;
    document.head.appendChild(style);
}

const testimonials = [
    {
        text: "Be genuine in your assessment, and provide constructive feedback to benefit both potential customers and the company providing the product or service.",
        name: "Jacqueline Miller",
        position: "Brainrots needs to be stopped",
        avatar: "img/sixth-slide-images/n-word-lol.png",
        type: "image"
    },
    {
        text: "This service has transformed our business operations completely. Highly recommend!",
        name: "John Doe",
        position: "CTO of 67 shitness",
        initials: "JD",
        bgColor: "#FF6B6B",
        type: "initials"
    },
    {
        text: "Outstanding quality and support. Our team couldn't be happier with the results.",
        name: "Jane Smith",
        position: "Founder of SigmaStartup",
        initials: "JS",
        bgColor: "#4ECDC4",
        type: "initials"
    }
];

testimonials.forEach((testimonial) => {
    if (testimonial.text.length > 90) {
        testimonial.statusClass = 'testimonial--long';
    } else {
        testimonial.statusClass = 'testimonial--short';
    }
});

let currentTestimonial = 0;

function updateTestimonial() {
    const testimonial = testimonials[currentTestimonial];
    const card = document.querySelector('.testimonial__card');
    const avatarContainer = document.querySelector('.testimonial__avatar-container');

    document.querySelector('.testimonial__text').textContent = testimonial.text;
    document.querySelector('.testimonial__name').textContent = testimonial.name;
    document.querySelector('.testimonial__position').textContent = testimonial.position;

    card.classList.toggle('testimonial--long', testimonial.statusClass === 'testimonial--long');
    card.classList.toggle('testimonial--short', testimonial.statusClass === 'testimonial--short');
    
    // Update avatar based on type
    if (testimonial.type === 'image') {
        avatarContainer.innerHTML = `<img src="${testimonial.avatar}" alt="${testimonial.name}" class="testimonial__avatar">`;
    } else if (testimonial.type === 'initials') {
        avatarContainer.innerHTML = `<div class="testimonial__initials" style="background-color: ${testimonial.bgColor};">${testimonial.initials}</div>`;
    }
    
    CookieManager.set('currentTestimonial', currentTestimonial);
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    updateTestimonial();
}

function prevTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    updateTestimonial();
}

document.addEventListener('DOMContentLoaded', () => {
    injectAnimationStyles();
    updateTestimonial();
    initSmoothScroll();
    initCounters();
    trackPageVisit();
    
    document.querySelector('.testimonial__nav--next')?.addEventListener('click', nextTestimonial);
    document.querySelector('.testimonial__nav--prev')?.addEventListener('click', prevTestimonial);
    
    document.querySelectorAll('.footer__link').forEach(link => {
        if (link.textContent.includes('@') || link.textContent.includes('+')) {
            link.style.cursor = 'pointer';
            link.addEventListener('click', (e) => {
                e.preventDefault();
                copyToClipboard(link.textContent.trim());
            });
        }
    });
    
    const heroImageWrapper = document.querySelector('.hero__image-wrapper');
    if (heroImageWrapper) {
        document.addEventListener('mousemove', (e) => {
            const rect = heroImageWrapper.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            const angleX = (e.clientY - centerY) * 0.01;
            const angleY = (e.clientX - centerX) * 0.01;
            
            heroImageWrapper.style.transform = `rotateX(${angleX}deg) rotateY(${angleY}deg)`;
        });
        
        document.addEventListener('mouseleave', () => {
            heroImageWrapper.style.transform = 'rotateX(0) rotateY(0)';
        });
    }
    
    
    // Scroll event - fade in elements
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.services__card, .showcase__card, .testimonial__card').forEach(el => {
        el.classList.add('fade-in-ready');
        observer.observe(el);
    });
    
    setInterval(nextTestimonial, 5000);
});


