// ===== COUNTDOWN TIMER FUNCTIONALITY =====
class CountdownTimer {
    constructor() {
        // Set target date - adjust this to your next competition date
        // Format: "YYYY-MM-DDTHH:MM:SS"
        this.targetDate = new Date("2025-03-15T09:00:00").getTime();
        
        this.daysEl = document.getElementById('days');
        this.hoursEl = document.getElementById('hours');
        this.minutesEl = document.getElementById('minutes');
        this.secondsEl = document.getElementById('seconds');
        
        this.init();
    }
    
    init() {
        // Update countdown immediately
        this.updateCountdown();
        
        // Update every second
        this.interval = setInterval(() => {
            this.updateCountdown();
        }, 1000);
        
        console.log('🕒 Countdown timer initialized for next competition!');
    }
    
    updateCountdown() {
        const now = new Date().getTime();
        const distance = this.targetDate - now;
        
        if (distance < 0) {
            this.handleExpiredCountdown();
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        this.daysEl.textContent = this.padZero(days);
        this.hoursEl.textContent = this.padZero(hours);
        this.minutesEl.textContent = this.padZero(minutes);
        this.secondsEl.textContent = this.padZero(seconds);
    }
    
    padZero(value) {
        return value.toString().padStart(2, '0');
    }
    
    handleExpiredCountdown() {
        this.daysEl.textContent = '00';
        this.hoursEl.textContent = '00';
        this.minutesEl.textContent = '00';
        this.secondsEl.textContent = '00';
        
        clearInterval(this.interval);
        
        // Optional: Show message when countdown expires
        const countdownEl = document.getElementById('countdown');
        const message = document.createElement('p');
        message.textContent = '🎉 Competition Day is Here! 🎉';
        message.style.cssText = 'font-size: 1.5rem; font-weight: bold; color: #ffd700; margin-top: 1rem;';
        countdownEl.parentNode.insertBefore(message, countdownEl.nextSibling);
        
        console.log('🎉 Competition countdown has expired!');
    }
}

// ===== SMOOTH SCROLLING FOR NAVIGATION =====
class SmoothScroller {
    constructor() {
        this.init();
    }
    
    init() {
        // Add smooth scrolling to all anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
        
        console.log('🔗 Smooth scrolling initialized');
    }
}

// ===== ANIMATION ON SCROLL =====
class ScrollAnimations {
    constructor() {
        this.observer = null;
        this.init();
    }
    
    init() {
        // Create intersection observer for scroll animations
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        // Observe elements for animation
        const animateElements = document.querySelectorAll('.member, .achievement-item, .gallery-item, .robot, .timeline-item');
        animateElements.forEach(el => {
            el.classList.add('animate-ready');
            this.observer.observe(el);
        });
        
        // Add CSS for animations
        this.addAnimationStyles();
        
        console.log('🎬 Scroll animations initialized');
    }
    
    addAnimationStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .animate-ready {
                opacity: 0;
                transform: translateY(30px);
                transition: opacity 0.6s ease, transform 0.6s ease;
            }
            
            .animate-in {
                opacity: 1;
                transform: translateY(0);
            }
            
            .animate-ready:nth-child(even) {
                transform: translateY(30px) translateX(-20px);
            }
            
            .animate-ready:nth-child(odd) {
                transform: translateY(30px) translateX(20px);
            }
            
            .animate-in:nth-child(even),
            .animate-in:nth-child(odd) {
                transform: translateY(0) translateX(0);
            }
        `;
        document.head.appendChild(style);
    }
}

// ===== IMAGE LAZY LOADING =====
class LazyImageLoader {
    constructor() {
        this.init();
    }
    
    init() {
        // Add loading="lazy" to all images for better performance
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            img.setAttribute('loading', 'lazy');
            
            // Add error handling
            img.addEventListener('error', () => {
                console.warn(`Failed to load image: ${img.src}`);
                img.style.display = 'none';
            });
            
            // Add load success logging
            img.addEventListener('load', () => {
                console.log(`✅ Image loaded: ${img.alt || 'Unnamed image'}`);
            });
        });
        
        console.log('🖼️ Lazy image loading initialized');
    }
}

// ===== INTERACTIVE FEATURES =====
class InteractiveFeatures {
    constructor() {
        this.init();
    }
    
    init() {
        this.addHoverEffects();
        this.addClickEffects();
        this.addKeyboardNavigation();
        
        console.log('🎮 Interactive features initialized');
    }
    
    addHoverEffects() {
        // Add pulse effect to countdown timer
        const countdownElements = document.querySelectorAll('#countdown > div');
        countdownElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                el.style.transform = 'translateY(-5px) scale(1.05)';
            });
            
            el.addEventListener('mouseleave', () => {
                el.style.transform = 'translateY(0) scale(1)';
            });
        });
        
        // Add hover effects to team member cards
        const memberCards = document.querySelectorAll('.member');
        memberCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.boxShadow = '0 20px 50px rgba(102, 126, 234, 0.3)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
            });
        });
    }
    
    addClickEffects() {
        // Add click effect to achievement items
        const achievements = document.querySelectorAll('.achievement-item');
        achievements.forEach(item => {
            item.addEventListener('click', () => {
                item.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    item.style.transform = 'scale(1)';
                }, 150);
            });
        });
    }
    
    addKeyboardNavigation() {
        // Make interactive elements keyboard accessible
        const interactiveElements = document.querySelectorAll('.member, .achievement-item, .gallery-item');
        interactiveElements.forEach(el => {
            el.setAttribute('tabindex', '0');
            
            el.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    el.click();
                }
            });
        });
    }
}

// ===== PERFORMANCE MONITOR =====
class PerformanceMonitor {
    constructor() {
        this.startTime = performance.now();
        this.init();
    }
    
    init() {
        window.addEventListener('load', () => {
            const loadTime = performance.now() - this.startTime;
            console.log(`⚡ Page loaded in ${Math.round(loadTime)}ms`);
            
            // Log additional performance metrics
            if ('connection' in navigator) {
                console.log(`🌐 Connection type: ${navigator.connection.effectiveType}`);
            }
            
            console.log('🚀 FTC Team 28028 Absolute Hack website loaded successfully!');
            console.log('✨ All animations and interactions are ready!');
            console.log(`
    🤖 ABSOLUTE HACK - FTC Team 28028 🤖
    ════════════════════════════════════
    Innovating, Competing, Winning!
    
    Thanks for checking out our website!
    Interested in robotics? Contact us!
            `);
        });
    }
}

// ===== THEME TOGGLE (OPTIONAL DARK MODE) =====
class ThemeManager {
    constructor() {
        this.isDark = false;
        this.init();
    }
    
    init() {
        // Check for saved theme preference
        const savedTheme = localStorage.getItem('absolutehack-theme');
        if (savedTheme === 'dark') {
            this.enableDarkMode();
        }
        
        // Add theme toggle button (optional)
        this.createThemeToggle();
        
        console.log('🎨 Theme manager initialized');
    }
    
    createThemeToggle() {
        const toggleButton = document.createElement('button');
        toggleButton.innerHTML = '🌙';
        toggleButton.setAttribute('aria-label', 'Toggle dark mode');
        toggleButton.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            border: none;
            background: rgba(255, 255, 255, 0.2);
            backdrop-filter: blur(10px);
            font-size: 20px;
            cursor: pointer;
            z-index: 1000;
            transition: all 0.3s ease;
        `;
        
        toggleButton.addEventListener('click', () => {
            this.toggleTheme();
        });
        
        document.body.appendChild(toggleButton);
        this.themeButton = toggleButton;
    }
    
    toggleTheme() {
        if (this.isDark) {
            this.enableLightMode();
        } else {
            this.enableDarkMode();
        }
    }
    
    enableDarkMode() {
        document.body.classList.add('dark-theme');
        this.isDark = true;
        localStorage.setItem('absolutehack-theme', 'dark');
        if (this.themeButton) {
            this.themeButton.innerHTML = '☀️';
        }
        
        // Add dark theme styles
        this.addDarkThemeStyles();
    }
    
    enableLightMode() {
        document.body.classList.remove('dark-theme');
        this.isDark = false;
        localStorage.setItem('absolutehack-theme', 'light');
        if (this.themeButton) {
            this.themeButton.innerHTML = '🌙';
        }
    }
    
    addDarkThemeStyles() {
        if (document.getElementById('dark-theme-styles')) return;
        
        const style = document.createElement('style');
        style.id = 'dark-theme-styles';
        style.textContent = `
            .dark-theme {
                background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 100%);
            }
            
            .dark-theme .container {
                background: #16213e;
                color: #e0e0e0;
            }
            
            .dark-theme .member {
                background: #1e293b;
                color: #e0e0e0;
            }
            
            .dark-theme .timeline-event {
                background: #1e293b;
                color: #e0e0e0;
            }
            
            .dark-theme h2,
            .dark-theme h3,
            .dark-theme h4 {
                color: #f1f5f9;
            }
        `;
        
        document.head.appendChild(style);
    }
}

// ===== INITIALIZE ALL FEATURES =====
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all features
    new CountdownTimer();
    new SmoothScroller();
    new ScrollAnimations();
    new LazyImageLoader();
    new InteractiveFeatures();
    new PerformanceMonitor();
    new ThemeManager();
    
    console.log('🎯 All website features initialized successfully!');
});

// ===== EXPORT FOR TESTING (OPTIONAL) =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        CountdownTimer,
        SmoothScroller,
        ScrollAnimations,
        LazyImageLoader,
        InteractiveFeatures,
        PerformanceMonitor,
        ThemeManager
    };
}