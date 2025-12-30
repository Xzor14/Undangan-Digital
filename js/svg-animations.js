// SVG Animations
function initSVGAnimations() {
    console.log('Initializing SVG animations...');
    
    try {
        createFlowerDecorations();
        createSVGPatterns();
        createAnimatedSVGElements();
        
        console.log('SVG animations initialized successfully');
    } catch (svgError) {
        console.error('SVG animation error:', svgError);
    }
}

// Call init function when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize SVG animations after a delay to ensure DOM is ready
    setTimeout(initSVGAnimations, 1000);
});

function createFlowerDecorations() {
    const container = document.getElementById('flowerDecorations');
    if (!container) {
        console.warn('Flower decorations container not found');
        return;
    }
    
    const hasGSAP = typeof gsap !== 'undefined';
    
    try {
        // Create left and right flower borders
        createFlowerBorder('left', hasGSAP);
        createFlowerBorder('right', hasGSAP);
        
        // Create floating flowers
        createFloatingFlowers(hasGSAP);
    } catch (flowerError) {
        console.error('Flower creation error:', flowerError);
    }
}

function createFlowerBorder(side, hasGSAP) {
    const container = document.getElementById('flowerDecorations');
    if (!container) return;
    
    const border = document.createElement('div');
    border.className = `flower-${side}`;
    
    // Create SVG for flower border
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '100%');
    svg.setAttribute('viewBox', '0 0 200 1000');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    
    // Create flower pattern
    for (let i = 0; i < 20; i++) {
        const flowerGroup = document.createElementNS(svgNS, "g");
        const y = i * 50;
        
        // Flower petals
        for (let j = 0; j < 5; j++) {
            const angle = (j * 72) * Math.PI / 180;
            const petal = document.createElementNS(svgNS, "ellipse");
            
            if (side === 'left') {
                petal.setAttribute('cx', 30 + 15 * Math.cos(angle));
                petal.setAttribute('cy', y + 25 + 15 * Math.sin(angle));
            } else {
                petal.setAttribute('cx', 170 - 15 * Math.cos(angle));
                petal.setAttribute('cy', y + 25 + 15 * Math.sin(angle));
            }
            
            petal.setAttribute('rx', '8');
            petal.setAttribute('ry', '4');
            petal.setAttribute('fill', '#c19a6b');
            petal.setAttribute('opacity', '0.3');
            petal.setAttribute('transform', `rotate(${j * 72}, ${side === 'left' ? 30 : 170}, ${y + 25})`);
            
            flowerGroup.appendChild(petal);
        }
        
        // Flower center
        const center = document.createElementNS(svgNS, "circle");
        if (side === 'left') {
            center.setAttribute('cx', '30');
        } else {
            center.setAttribute('cx', '170');
        }
        center.setAttribute('cy', y + 25);
        center.setAttribute('r', '4');
        center.setAttribute('fill', '#d4af37');
        center.setAttribute('opacity', '0.5');
        
        flowerGroup.appendChild(center);
        svg.appendChild(flowerGroup);
        
        // GSAP animation for each flower if available
        if (hasGSAP) {
            gsap.to(flowerGroup, {
                rotation: 360,
                duration: gsap.utils.random(20, 40),
                repeat: -1,
                ease: "none",
                transformOrigin: `${side === 'left' ? '30' : '170'} ${y + 25}`
            });
        }
    }
    
    border.appendChild(svg);
    container.appendChild(border);
}

function createFloatingFlowers(hasGSAP) {
    const container = document.getElementById('flowerDecorations');
    if (!container) return;
    
    const flowerCount = 30;
    
    for (let i = 0; i < flowerCount; i++) {
        const flower = document.createElement('div');
        flower.className = 'flower';
        
        // Random flower type
        const types = ['🌹', '🌸', '🌺', '💐', '🌼', '🌷'];
        const type = types[Math.floor(Math.random() * types.length)];
        
        flower.innerHTML = type;
        
        // Random properties
        const size = Math.random() * 30 + 20;
        const left = Math.random() * 100;
        const top = Math.random() * 120 - 10;
        const duration = Math.random() * 15 + 15;
        const delay = Math.random() * 10;
        
        flower.style.fontSize = `${size}px`;
        flower.style.left = `${left}%`;
        flower.style.top = `${top}%`;
        flower.style.opacity = Math.random() * 0.4 + 0.2;
        
        container.appendChild(flower);
        
        // GSAP animation if available
        if (hasGSAP) {
            const timeline = gsap.timeline({ repeat: -1 });
            
            timeline.to(flower, {
                x: Math.random() * 100 - 50,
                y: Math.random() * 100 - 50,
                rotation: Math.random() * 360 - 180,
                duration: duration / 2,
                ease: "sine.inOut"
            })
            .to(flower, {
                x: 0,
                y: 0,
                rotation: 0,
                duration: duration / 2,
                ease: "sine.inOut"
            });
            
            timeline.delay(delay);
        }
    }
}

function createSVGPatterns() {
    // Create background patterns
    const patterns = document.createElement('div');
    patterns.id = 'svgPatterns';
    patterns.style.position = 'fixed';
    patterns.style.top = '0';
    patterns.style.left = '0';
    patterns.style.width = '100%';
    patterns.style.height = '100%';
    patterns.style.pointerEvents = 'none';
    patterns.style.zIndex = '-1';
    patterns.style.opacity = '0.05';
    
    document.body.appendChild(patterns);
    
    // Create SVG for patterns
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '100%');
    
    // Create heart pattern
    const pattern = document.createElementNS(svgNS, "pattern");
    pattern.setAttribute('id', 'heartPattern');
    pattern.setAttribute('width', '100');
    pattern.setAttribute('height', '100');
    pattern.setAttribute('patternUnits', 'userSpaceOnUse');
    
    const heart = document.createElementNS(svgNS, "path");
    heart.setAttribute('d', 'M50,30 C60,20 70,20 80,30 C90,40 85,55 80,65 C75,75 65,85 50,95 C35,85 25,75 20,65 C15,55 10,40 20,30 C30,20 40,20 50,30 Z');
    heart.setAttribute('fill', '#d4af37');
    heart.setAttribute('opacity', '0.1');
    
    pattern.appendChild(heart);
    svg.appendChild(pattern);
    
    // Apply pattern as background
    const rect = document.createElementNS(svgNS, "rect");
    rect.setAttribute('width', '100%');
    rect.setAttribute('height', '100%');
    rect.setAttribute('fill', 'url(#heartPattern)');
    
    svg.appendChild(rect);
    patterns.appendChild(svg);
    
    // Animate pattern if GSAP is available
    if (typeof gsap !== 'undefined') {
        gsap.to(heart, {
            scale: 1.2,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            transformOrigin: "center center"
        });
    }
}

function createAnimatedSVGElements() {
    // Create animated SVG elements for special effects
    const effectsContainer = document.createElement('div');
    effectsContainer.id = 'svgEffects';
    effectsContainer.style.position = 'fixed';
    effectsContainer.style.top = '0';
    effectsContainer.style.left = '0';
    effectsContainer.style.width = '100%';
    effectsContainer.style.height = '100%';
    effectsContainer.style.pointerEvents = 'none';
    effectsContainer.style.zIndex = '999';
    
    document.body.appendChild(effectsContainer);
    
    const hasGSAP = typeof gsap !== 'undefined';
    
    // Create animated wedding rings
    createAnimatedRings(hasGSAP);
    
    // Create sparkling effects
    createSparklingEffects(hasGSAP);
}

function createAnimatedRings(hasGSAP) {
    const container = document.getElementById('svgEffects');
    if (!container) return;
    
    const svgNS = "http://www.w3.org/2000/svg";
    
    for (let i = 0; i < 3; i++) {
        const svg = document.createElementNS(svgNS, "svg");
        svg.setAttribute('width', '100');
        svg.setAttribute('height', '100');
        svg.setAttribute('viewBox', '0 0 100 100');
        svg.style.position = 'absolute';
        svg.style.left = `${Math.random() * 80 + 10}%`;
        svg.style.top = `${Math.random() * 80 + 10}%`;
        svg.style.opacity = '0.3';
        
        // Outer ring
        const outerRing = document.createElementNS(svgNS, "circle");
        outerRing.setAttribute('cx', '50');
        outerRing.setAttribute('cy', '50');
        outerRing.setAttribute('r', '40');
        outerRing.setAttribute('fill', 'none');
        outerRing.setAttribute('stroke', '#d4af37');
        outerRing.setAttribute('stroke-width', '2');
        outerRing.setAttribute('stroke-dasharray', '5,5');
        
        // Inner ring
        const innerRing = document.createElementNS(svgNS, "circle");
        innerRing.setAttribute('cx', '50');
        innerRing.setAttribute('cy', '50');
        innerRing.setAttribute('r', '30');
        innerRing.setAttribute('fill', 'none');
        innerRing.setAttribute('stroke', '#c19a6b');
        innerRing.setAttribute('stroke-width', '1.5');
        innerRing.setAttribute('stroke-dasharray', '3,3');
        
        svg.appendChild(outerRing);
        svg.appendChild(innerRing);
        container.appendChild(svg);
        
        // GSAP animation if available
        if (hasGSAP) {
            gsap.to(svg, {
                rotation: 360,
                duration: Math.random() * 20 + 20,
                repeat: -1,
                ease: "none",
                transformOrigin: "center center"
            });
            
            // Pulsing animation
            gsap.to(svg, {
                scale: 1.2,
                opacity: 0.5,
                duration: 2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });
        }
    }
}

function createSparklingEffects(hasGSAP) {
    const container = document.getElementById('svgEffects');
    if (!container) return;
    
    const svgNS = "http://www.w3.org/2000/svg";
    
    for (let i = 0; i < 10; i++) {
        const svg = document.createElementNS(svgNS, "svg");
        svg.setAttribute('width', '20');
        svg.setAttribute('height', '20');
        svg.setAttribute('viewBox', '0 0 20 20');
        svg.style.position = 'absolute';
        svg.style.left = `${Math.random() * 100}%`;
        svg.style.top = `${Math.random() * 100}%`;
        
        // Create star
        const star = document.createElementNS(svgNS, "polygon");
        star.setAttribute('points', '10,0 12,6 18,6 13,10 15,16 10,12 5,16 7,10 2,6 8,6');
        star.setAttribute('fill', '#d4af37');
        star.setAttribute('opacity', '0.7');
        
        svg.appendChild(star);
        container.appendChild(svg);
        
        // Sparkle animation if GSAP is available
        if (hasGSAP) {
            const timeline = gsap.timeline({ repeat: -1, repeatDelay: Math.random() * 2 + 1 });
            
            timeline.set(svg, {
                scale: 0,
                opacity: 0
            })
            .to(svg, {
                scale: 1,
                opacity: 1,
                duration: 0.5,
                ease: "power2.out"
            })
            .to(svg, {
                scale: 0,
                opacity: 0,
                duration: 0.5,
                ease: "power2.in",
                delay: 0.5
            });
            
            // Random movement
            gsap.to(svg, {
                x: Math.random() * 100 - 50,
                y: Math.random() * 100 - 50,
                duration: Math.random() * 3 + 3,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });
        }
    }
}