// Typing animation for hero subtitle
document.addEventListener('DOMContentLoaded', () => {
    const text = 'Senior Software Engineer/Developer';
    const el = document.getElementById('typing-subtitle');
    if (!el) return;
    el.textContent = text;
});
// Extracted from interactive_portfolio.html
// Loading Animation
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loading').classList.add('hidden');
    }, 1500);
});

// Create animated background elements

// Create particle effects
function createParticles() {
    const container = document.getElementById('particles');
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        container.appendChild(particle);
    }
}

// Scroll Progress
function updateScrollProgress() {
    const scrolled = (window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    document.getElementById('scrollProgress').style.width = scrolled + '%';
}

// Navigation scroll effect
function updateNavigation() {
    const nav = document.getElementById('nav');
    if (window.pageYOffset > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }

    // Update active nav item using actual document order and nav targets
    const scrollPos = window.scrollY + 120; // buffer for fixed nav height

    // 1) Determine current section by scanning all sections in DOM order
    const sectionNodes = Array.from(document.querySelectorAll('section[id]'));
    const sectionIdsSorted = sectionNodes
        .sort((a, b) => a.offsetTop - b.offsetTop)
        .map(s => s.id);
    let current = sectionIdsSorted.length ? sectionIdsSorted[0] : '';
    for (let i = 0; i < sectionIdsSorted.length; i++) {
        const el = document.getElementById(sectionIdsSorted[i]);
        if (el && el.offsetTop <= scrollPos) {
            current = sectionIdsSorted[i];
        }
    }

    // 2) Map to nav items based on their onclick target
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
        const match = (item.getAttribute('onclick') || '').match(/scrollToSection\('([^']+)'\)/);
        const target = match ? match[1] : null;
        if (target === current) {
            item.classList.add('active');
        }
    });
}

// Smooth scroll to section
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const offsetTop = sectionId === 'hero' ? 0 : element.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
        // Highlight the clicked nav-item immediately by matching its target id
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.classList.remove('active');
            const match = (item.getAttribute('onclick') || '').match(/scrollToSection\('([^']+)'\)/);
            const target = match ? match[1] : null;
            if (target === sectionId) {
                item.classList.add('active');
            }
        });
    }
}

// Counter animation
function animateCounter(card, target) {
    const numberElement = card.querySelector('.stat-number');
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        numberElement.textContent = Math.floor(current);
    }, 30);

    // Add visual feedback
    card.style.transform = 'scale(1.1)';
    setTimeout(() => {
        card.style.transform = 'scale(1.05)';
    }, 200);
}

// Experience expansion
function expandExperience(element) {
    // Add ripple effect
    const ripple = document.createElement('div');
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(37, 99, 235, 0.3)';
    ripple.style.transform = 'scale(0)';
    ripple.style.animation = 'ripple 0.6s linear';
    ripple.style.left = '50%';
    ripple.style.top = '50%';
    ripple.style.width = '20px';
    ripple.style.height = '20px';
    ripple.style.marginLeft = '-10px';
    ripple.style.marginTop = '-10px';
    
    element.style.position = 'relative';
    element.appendChild(ripple);
    
    setTimeout(() => {
        element.removeChild(ripple);
    }, 600);

    // Highlight effect
    element.style.transform = 'scale(1.02)';
    element.style.borderColor = 'var(--accent)';
    element.style.boxShadow = '0 25px 50px rgba(6, 182, 212, 0.3)';
    
    setTimeout(() => {
        element.style.transform = 'scale(1)';
        element.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        element.style.boxShadow = 'none';
    }, 300);
}

// Modal functions
function showContactModal() {
    document.getElementById('contactModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('contactModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Copy to clipboard with visual feedback
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification(`📋 Copied: ${text}`);
    }).catch(() => {
        showNotification('❌ Copy failed - please try again');
    });
}

// Notification system
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--success);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        z-index: 3000;
        animation: slideInRight 0.3s ease-out;
        font-weight: 600;
        box-shadow: 0 10px 30px rgba(16, 185, 129, 0.3);
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in forwards';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideInUp 0.8s ease-out forwards';
            entry.target.style.opacity = '1';
        }
    });
}, observerOptions);

// Observe all cards and sections
// DOMContentLoaded event
// ...
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.skill-card, .achievement-card, .timeline-content, .stat-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
});

// Event listeners
window.addEventListener('scroll', () => {
    updateScrollProgress();
    updateNavigation();
});

// Mobile nav toggle
document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.nav-toggle');
    const menu = document.querySelector('.nav-menu');
    if (toggle && menu) {
        toggle.addEventListener('click', () => {
            const open = menu.classList.toggle('open');
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });

        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', () => {
                if (menu.classList.contains('open')) {
                    menu.classList.remove('open');
                    toggle.setAttribute('aria-expanded', 'false');
                }
            });
        });
    }
});

// Close modal on outside click
// ...
document.getElementById('contactModal').addEventListener('click', (e) => {
    if (e.target.id === 'contactModal') {
        closeModal();
    }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Initialize animations
// createFloatingShapes(); // Disabled, replaced by Three.js cubes
createParticles();

// CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Interactive achievement cards with company filtering
document.querySelectorAll('.achievement-card').forEach(card => {
    card.addEventListener('click', () => {
        const company = card.getAttribute('data-company');
        
        // Highlight all cards from the same company
        document.querySelectorAll('.achievement-card').forEach(c => {
            if (c.getAttribute('data-company') === company) {
                c.style.borderColor = 'var(--accent)';
                c.style.boxShadow = '0 15px 40px rgba(6, 182, 212, 0.4)';
                c.style.transform = 'translateY(-5px) scale(1.02)';
            } else {
                c.style.opacity = '0.6';
            }
        });

        // Reset after 3 seconds
        setTimeout(() => {
            document.querySelectorAll('.achievement-card').forEach(c => {
                c.style.borderColor = '';
                c.style.boxShadow = '';
                c.style.transform = '';
                c.style.opacity = '';
            });
        }, 3000);

        showNotification(`🎯 Highlighting achievements from ${company}`);
    });
});

// Add click event to all .skill-tag elements
document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('click', () => {
        tag.style.transform = 'scale(1.2) rotate(5deg)';
        tag.style.background = 'var(--accent)';
        tag.style.color = 'white';
        setTimeout(() => {
            tag.style.transform = 'scale(1)';
            tag.style.background = '';
            tag.style.color = '';
        }, 300);
    });
});

// Typing effect for hero subtitle
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Initialize typing effect after loading
setTimeout(() => {
    const subtitle = document.querySelector('.hero-subtitle');
    if (subtitle) {
        const originalText = subtitle.textContent;
        typeWriter(subtitle, originalText, 100);
    }
}, 2000);

// Mouse trail effect
let mouseTrail = [];
document.addEventListener('mousemove', (e) => {
    mouseTrail.push({
        x: e.clientX,
        y: e.clientY,
        time: Date.now()
    });

    // Limit trail length
    mouseTrail = mouseTrail.filter(point => Date.now() - point.time < 1000);

    // Create trail particle
    if (Math.random() < 0.3) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: var(--primary);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            animation: trailFade 1s ease-out forwards;
        `;
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 1000);
    }
});

// Add trail fade animation
const trailStyle = document.createElement('style');
trailStyle.textContent = `
    @keyframes trailFade {
        from {
            opacity: 0.8;
            transform: scale(1);
        }
        to {
            opacity: 0;
            transform: scale(0);
        }
    }
`;
document.head.appendChild(trailStyle);
