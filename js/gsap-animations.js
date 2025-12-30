// GSAP Animations
function initGSAPAnimations() {
    console.log('Initializing GSAP animations...');
    
    // Check if GSAP is loaded
    if (typeof gsap === 'undefined') {
        console.warn('GSAP not loaded, skipping GSAP animations');
        return;
    }
    
    try {
        // Register plugins
        gsap.registerPlugin(ScrollTrigger, TextPlugin);
        
        // Cover section animations
        animateCoverSection();
        
        // Floating elements animation
        animateFloatingElements();
        
        // Section entrance animations
        setupScrollAnimations();
        
        // Interactive animations
        setupInteractiveAnimations();
        
        console.log('GSAP animations initialized successfully');
    } catch (gsapError) {
        console.error('GSAP initialization error:', gsapError);
    }
}

function animateCoverSection() {
    // Title animation
    gsap.from('.cover-title', {
        duration: 2,
        scale: 0.5,
        opacity: 0,
        ease: "back.out(1.7)",
        delay: 0.5
    });
    
    // Tagline animation
    gsap.from('.cover-tagline', {
        duration: 1.5,
        y: 50,
        opacity: 0,
        ease: "power3.out",
        delay: 0.8
    });
    
    // Button animation
    gsap.from('.open-invitation-btn', {
        duration: 1,
        y: 30,
        opacity: 0,
        ease: "power3.out",
        delay: 1.5,
        onComplete: function() {
            // Add hover animation
            const btn = document.querySelector('.open-invitation-btn');
            if (btn) {
                btn.addEventListener('mouseenter', () => {
                    gsap.to(btn, {
                        scale: 1.05,
                        duration: 0.3,
                        ease: "power2.out"
                    });
                });
                
                btn.addEventListener('mouseleave', () => {
                    gsap.to(btn, {
                        scale: 1,
                        duration: 0.3,
                        ease: "power2.out"
                    });
                });
            }
        }
    });
    
    // Heart divider animation
    gsap.from('.cover-heart-divider i', {
        duration: 0.8,
        scale: 0,
        opacity: 0,
        stagger: 0.2,
        ease: "elastic.out(1, 0.5)",
        delay: 1
    });
}

function animateFloatingElements() {
    const container = document.getElementById('floatingElements');
    if (!container) return;
    
    const elementCount = 20;
    
    for (let i = 0; i < elementCount; i++) {
        const element = document.createElement('div');
        element.className = 'floating-element';
        element.innerHTML = i % 3 === 0 ? '❤️' : i % 3 === 1 ? '✨' : '🌸';
        
        // Random properties
        const size = gsap.utils.random(20, 40);
        const left = gsap.utils.random(0, 100);
        const duration = gsap.utils.random(10, 20);
        const delay = gsap.utils.random(0, 5);
        
        element.style.fontSize = `${size}px`;
        element.style.left = `${left}%`;
        element.style.top = `${gsap.utils.random(100, 120)}%`;
        
        container.appendChild(element);
        
        // GSAP animation
        gsap.to(element, {
            y: '-120vh',
            x: gsap.utils.random(-100, 100),
            rotation: gsap.utils.random(-360, 360),
            duration: duration,
            ease: "none",
            repeat: -1,
            delay: delay
        });
    }
}

function setupScrollAnimations() {
    // Couple cards animation
    gsap.from('.couple-card', {
        scrollTrigger: {
            trigger: '.couple-section',
            start: 'top 80%',
            toggleActions: 'play none none none'
        },
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        ease: "power3.out"
    });
    
    // Hajat content animation
    gsap.from('.hajat-content', {
        scrollTrigger: {
            trigger: '.hajat-section',
            start: 'top 80%'
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });
    
    // Undang cards animation
    gsap.from('.undang-card', {
        scrollTrigger: {
            trigger: '.undang-section',
            start: 'top 80%'
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "back.out(1.7)"
    });
    
    // Map animation
    gsap.from('.map-container', {
        scrollTrigger: {
            trigger: '.map-section',
            start: 'top 80%'
        },
        scale: 0.8,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
    });
    
    // Footer animation
    gsap.from('footer', {
        scrollTrigger: {
            trigger: 'footer',
            start: 'top 90%'
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });
}

function setupInteractiveAnimations() {
    // Image hover effects
    document.querySelectorAll('.couple-img img').forEach(img => {
        img.addEventListener('mouseenter', () => {
            gsap.to(img, {
                scale: 1.1,
                duration: 0.5,
                ease: "power2.out"
            });
        });
        
        img.addEventListener('mouseleave', () => {
            gsap.to(img, {
                scale: 1,
                duration: 0.5,
                ease: "power2.out"
            });
        });
    });
    
    // Card hover effects
    document.querySelectorAll('.undang-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                y: -10,
                duration: 0.3,
                ease: "power2.out"
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                y: 0,
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });
    
    // Music player animation
    const musicPlayer = document.getElementById('musicPlayer');
    if (musicPlayer) {
        musicPlayer.addEventListener('mouseenter', () => {
            gsap.to(musicPlayer, {
                rotation: 360,
                duration: 0.5,
                ease: "power2.out"
            });
        });
    }
}