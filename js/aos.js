// Simple AOS (Animate On Scroll) Implementation
(function() {
    'use strict';
    
    function initAOS() {
        console.log('Initializing AOS...');
        
        // Configuration
        const config = {
            offset: 120,
            delay: 0,
            duration: 800,
            easing: 'ease',
            once: false,
            mirror: false,
            anchorPlacement: 'top-bottom'
        };
        
        // Observe elements
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateElement(entry.target);
                    
                    if (config.once) {
                        observer.unobserve(entry.target);
                    }
                } else if (config.mirror) {
                    resetElement(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: `0px 0px -${config.offset}px 0px`
        });
        
        // Observe all elements with data-aos
        const aosElements = document.querySelectorAll('[data-aos]');
        console.log(`Found ${aosElements.length} AOS elements`);
        
        aosElements.forEach(el => {
            el.style.opacity = '0';
            observer.observe(el);
        });
        
        console.log('AOS initialized successfully');
    }
    
    function animateElement(el) {
        const animation = el.getAttribute('data-aos') || 'fade-up';
        const duration = el.getAttribute('data-aos-duration') || 800;
        const delay = el.getAttribute('data-aos-delay') || 0;
        const easing = el.getAttribute('data-aos-easing') || 'ease';
        
        // Reset any existing animations
        el.style.transition = 'none';
        
        // Set initial state based on animation type
        switch(animation) {
            case 'fade-up':
                el.style.transform = 'translateY(50px)';
                break;
            case 'fade-down':
                el.style.transform = 'translateY(-50px)';
                break;
            case 'fade-left':
                el.style.transform = 'translateX(-50px)';
                break;
            case 'fade-right':
                el.style.transform = 'translateX(50px)';
                break;
            case 'zoom-in':
                el.style.transform = 'scale(0.8)';
                break;
            case 'zoom-out':
                el.style.transform = 'scale(1.2)';
                break;
            case 'flip-left':
                el.style.transform = 'perspective(2500px) rotateY(-100deg)';
                break;
            case 'flip-right':
                el.style.transform = 'perspective(2500px) rotateY(100deg)';
                break;
            case 'flip-up':
                el.style.transform = 'perspective(2500px) rotateX(-100deg)';
                break;
            case 'flip-down':
                el.style.transform = 'perspective(2500px) rotateX(100deg)';
                break;
        }
        
        // Force reflow
        void el.offsetWidth;
        
        // Animate to final state
        setTimeout(() => {
            el.style.transition = `all ${duration}ms ${easing} ${delay}ms`;
            el.style.opacity = '1';
            el.style.transform = 'none';
            
            // Add class when animation completes
            setTimeout(() => {
                el.classList.add('aos-animate');
            }, duration + parseInt(delay));
        }, 10);
    }
    
    function resetElement(el) {
        el.style.transition = 'none';
        el.style.opacity = '0';
        el.classList.remove('aos-animate');
        
        // Reset transform based on animation type
        const animation = el.getAttribute('data-aos') || 'fade-up';
        switch(animation) {
            case 'fade-up':
                el.style.transform = 'translateY(50px)';
                break;
            case 'fade-down':
                el.style.transform = 'translateY(-50px)';
                break;
            case 'fade-left':
                el.style.transform = 'translateX(-50px)';
                break;
            case 'fade-right':
                el.style.transform = 'translateX(50px)';
                break;
            case 'zoom-in':
                el.style.transform = 'scale(0.8)';
                break;
            case 'zoom-out':
                el.style.transform = 'scale(1.2)';
                break;
            case 'flip-left':
                el.style.transform = 'perspective(2500px) rotateY(-100deg)';
                break;
            case 'flip-right':
                el.style.transform = 'perspective(2500px) rotateY(100deg)';
                break;
            case 'flip-up':
                el.style.transform = 'perspective(2500px) rotateX(-100deg)';
                break;
            case 'flip-down':
                el.style.transform = 'perspective(2500px) rotateX(100deg)';
                break;
        }
    }
    
    // Public API
    window.AOS = {
        init: initAOS,
        refresh: function() {
            document.querySelectorAll('[data-aos]').forEach(el => {
                el.classList.remove('aos-animate');
                el.style.opacity = '0';
                el.style.transform = '';
                el.style.transition = '';
            });
            initAOS();
        }
    };
    
    // Initialize on DOM ready
    document.addEventListener('DOMContentLoaded', initAOS);
})();