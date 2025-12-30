// ===== MAIN JAVASCRIPT FILE =====
// Wedding Invitation - Andi & Sari

document.addEventListener('DOMContentLoaded', function() {
    console.log('🎉 Wedding Invitation Initializing...');
    
    try {
        // Initialize core components
        initLoadingScreen();
        initFullscreen();
        initMusicPlayer();
        initAOS();
        initOpenInvitation();
        initCountdown();
        initMap();
        initModals();
        initRSVP();
        initBackToTop();
        initResponsiveFeatures();
        
        // Initialize animations after content loads
        setTimeout(() => {
            initGSAPAnimations();
            initSVGAnimations();
        }, 1000);
        
        console.log('✅ All components initialized successfully!');
        
    } catch (error) {
        console.error('❌ Initialization error:', error);
        handleInitializationError(error);
    }
});

// ===== LOADING SCREEN =====
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    const loadingProgress = document.getElementById('loadingProgress');
    const mainContent = document.getElementById('mainContent');
    
    if (!loadingScreen || !mainContent) {
        mainContent.style.display = 'block';
        return;
    }
    
    // Quick loading - 2 seconds max
    let progress = 0;
    const interval = setInterval(() => {
        progress += 20;
        if (loadingProgress) {
            loadingProgress.style.width = `${progress}%`;
        }
        
        if (progress >= 100) {
            clearInterval(interval);
            
            // Hide loading
            loadingScreen.classList.add('hidden');
            
            // Show content
            setTimeout(() => {
                loadingScreen.style.display = 'none';
                mainContent.style.display = 'block';
                
                // Start animations
                window.dispatchEvent(new Event('contentLoaded'));
            }, 500);
        }
    }, 300);
}

// ===== FULLSCREEN FUNCTIONALITY =====
function initFullscreen() {
    const fullscreenToggle = document.getElementById('fullscreenToggle');
    const fullscreenIcon = document.getElementById('fullscreenIcon');
    
    if (!fullscreenToggle || !fullscreenIcon) {
        console.warn('Fullscreen elements not found');
        return;
    }
    
    // Check fullscreen support
    const isFullscreenSupported = (
        document.fullscreenEnabled ||
        document.webkitFullscreenEnabled ||
        document.mozFullScreenEnabled ||
        document.msFullscreenEnabled
    );
    
    if (!isFullscreenSupported) {
        fullscreenToggle.style.display = 'none';
        console.log('ℹ️ Fullscreen not supported by browser');
        return;
    }
    
    // Update icon based on fullscreen state
    function updateFullscreenIcon() {
        const isFullscreen = (
            document.fullscreenElement ||
            document.webkitFullscreenElement ||
            document.mozFullScreenElement ||
            document.msFullscreenElement
        );
        
        fullscreenIcon.className = isFullscreen ? 'fas fa-compress' : 'fas fa-expand';
        document.body.classList.toggle('fullscreen-mode', isFullscreen);
    }
    
    // Toggle fullscreen
    function toggleFullscreen() {
        try {
            if (!document.fullscreenElement &&
                !document.webkitFullscreenElement &&
                !document.mozFullScreenElement &&
                !document.msFullscreenElement) {
                // Enter fullscreen
                const element = document.documentElement;
                
                if (element.requestFullscreen) {
                    element.requestFullscreen();
                } else if (element.webkitRequestFullscreen) {
                    element.webkitRequestFullscreen();
                } else if (element.mozRequestFullScreen) {
                    element.mozRequestFullScreen();
                } else if (element.msRequestFullscreen) {
                    element.msRequestFullscreen();
                }
            } else {
                // Exit fullscreen
                if (document.exitFullscreen) {
                    document.exitFullscreen();
                } else if (document.webkitExitFullscreen) {
                    document.webkitExitFullscreen();
                } else if (document.mozCancelFullScreen) {
                    document.mozCancelFullScreen();
                } else if (document.msExitFullscreen) {
                    document.msExitFullscreen();
                }
            }
        } catch (error) {
            console.error('Fullscreen error:', error);
            showFullscreenError();
        }
    }
    
    // Show error message
    function showFullscreenError() {
        const existingError = document.querySelector('.fullscreen-error');
        if (existingError) existingError.remove();
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'fullscreen-error';
        errorDiv.innerHTML = `
            <div class="error-content">
                <i class="fas fa-exclamation-triangle"></i>
                <p>Fullscreen tidak didukung</p>
                <p>Tekan F11 untuk mode layar penuh</p>
                <button class="error-close-btn">Tutup</button>
            </div>
        `;
        
        errorDiv.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
        `;
        
        document.body.appendChild(errorDiv);
        
        // Close error on button click
        errorDiv.querySelector('.error-close-btn').addEventListener('click', () => {
            errorDiv.remove();
        });
        
        // Auto close after 5 seconds
        setTimeout(() => {
            if (document.body.contains(errorDiv)) {
                errorDiv.remove();
            }
        }, 5000);
    }
    
    // Event listeners
    fullscreenToggle.addEventListener('click', toggleFullscreen);
    
    // Listen for fullscreen changes
    document.addEventListener('fullscreenchange', updateFullscreenIcon);
    document.addEventListener('webkitfullscreenchange', updateFullscreenIcon);
    document.addEventListener('mozfullscreenchange', updateFullscreenIcon);
    document.addEventListener('MSFullscreenChange', updateFullscreenIcon);
    
    // F11 shortcut
    document.addEventListener('keydown', (e) => {
        if (e.key === 'F11') {
            e.preventDefault();
            toggleFullscreen();
        }
    });
    
    // Initial icon update
    updateFullscreenIcon();
}

// ===== MUSIC PLAYER =====
function initMusicPlayer() {
    const musicPlayer = document.getElementById('musicPlayer');
    const audio = document.getElementById('backgroundMusic');
    const musicIcon = document.getElementById('musicIcon');
    
    if (!musicPlayer || !audio || !musicIcon) {
        console.warn('Music player elements not found');
        return;
    }
    
    let isPlaying = false;
    let userInteracted = false;
    
    // Audio event listeners
    audio.addEventListener('play', () => {
        isPlaying = true;
        musicIcon.className = 'fas fa-pause';
        musicPlayer.classList.remove('loading');
        console.log('🎵 Music started playing');
    });
    
    audio.addEventListener('pause', () => {
        isPlaying = false;
        musicIcon.className = 'fas fa-play';
        console.log('⏸️ Music paused');
    });
    
    audio.addEventListener('error', (e) => {
        console.error('Audio error:', e);
        musicPlayer.classList.add('error');
        musicIcon.className = 'fas fa-exclamation-triangle';
        musicPlayer.title = 'Music tidak tersedia';
    });
    
    audio.addEventListener('loadeddata', () => {
        console.log('✅ Audio loaded successfully');
        musicPlayer.classList.remove('loading');
    });
    
    // Try autoplay after user interaction
    function tryAutoPlay() {
        if (!userInteracted && audio.paused) {
            const playPromise = audio.play();
            if (playPromise !== undefined) {
                playPromise
                    .then(() => {
                        console.log('🎵 Autoplay successful');
                        userInteracted = true;
                    })
                    .catch(error => {
                        console.log('⏸️ Autoplay prevented:', error);
                        // Show play button animation
                        musicPlayer.style.animation = 'pulse 1s infinite';
                    });
            }
        }
    }
    
    // Mark user interaction on various events
    function markUserInteraction() {
        if (!userInteracted) {
            userInteracted = true;
            console.log('👤 User interaction detected');
        }
    }
    
    // Toggle play/pause
    function togglePlayback() {
        markUserInteraction();
        
        if (isPlaying) {
            audio.pause();
        } else {
            audio.play().catch(error => {
                console.error('Playback error:', error);
                musicPlayer.classList.add('error');
            });
        }
    }
    
    // Event listeners for user interaction
    document.addEventListener('click', markUserInteraction, { once: true });
    document.addEventListener('keydown', markUserInteraction, { once: true });
    document.addEventListener('touchstart', markUserInteraction, { once: true });
    
    // Play on open invitation
    const openBtn = document.getElementById('openInvitationBtn');
    if (openBtn) {
        openBtn.addEventListener('click', () => {
            markUserInteraction();
            if (!isPlaying && audio.readyState >= 2) {
                audio.play().catch(console.error);
            }
        });
    }
    
    // Toggle on music player click
    musicPlayer.addEventListener('click', togglePlayback);
    
    // Try autoplay after 3 seconds if user has interacted
    setTimeout(() => {
        if (userInteracted && !isPlaying) {
            tryAutoPlay();
        }
    }, 3000);
    
    // Keyboard shortcut: M key to toggle music
    document.addEventListener('keydown', (e) => {
        if (e.key === 'm' || e.key === 'M') {
            togglePlayback();
        }
    });
}

// ===== AOS INITIALIZATION =====
function initAOS() {
    console.log('Initializing AOS animations...');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const animation = element.getAttribute('data-aos') || 'fade-up';
                const duration = element.getAttribute('data-aos-duration') || 800;
                const delay = element.getAttribute('data-aos-delay') || 0;
                
                // Set initial state
                element.style.opacity = '0';
                element.style.transition = 'none';
                
                switch(animation) {
                    case 'fade-up':
                        element.style.transform = 'translateY(50px)';
                        break;
                    case 'fade-down':
                        element.style.transform = 'translateY(-50px)';
                        break;
                    case 'fade-left':
                        element.style.transform = 'translateX(-50px)';
                        break;
                    case 'fade-right':
                        element.style.transform = 'translateX(50px)';
                        break;
                    case 'zoom-in':
                        element.style.transform = 'scale(0.8)';
                        break;
                    case 'zoom-out':
                        element.style.transform = 'scale(1.2)';
                        break;
                }
                
                // Force reflow
                void element.offsetWidth;
                
                // Animate in
                setTimeout(() => {
                    element.style.transition = `all ${duration}ms cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`;
                    element.style.opacity = '1';
                    element.style.transform = 'none';
                    
                    // Mark as animated
                    setTimeout(() => {
                        element.classList.add('aos-animate');
                    }, parseInt(duration) + parseInt(delay));
                }, 10);
                
                observer.unobserve(element);
            }
        });
    }, observerOptions);
    
    // Observe all elements with data-aos
    const aosElements = document.querySelectorAll('[data-aos]');
    console.log(`Found ${aosElements.length} elements for AOS`);
    
    aosElements.forEach(element => {
        element.style.opacity = '0';
        observer.observe(element);
    });
    
    // Public API
    window.AOS = {
        refresh: () => {
            aosElements.forEach(el => {
                el.classList.remove('aos-animate');
                el.style.opacity = '0';
                el.style.transform = '';
                el.style.transition = '';
                observer.observe(el);
            });
        }
    };
}

// ===== OPEN INVITATION BUTTON =====
function initOpenInvitation() {
    const openBtn = document.getElementById('openInvitationBtn');
    const coverSection = document.getElementById('cover');
    const mainContent = document.getElementById('mainContent');
    
    if (!openBtn || !coverSection || !mainContent) {
        console.warn('Open invitation elements not found');
        return;
    }
    
    openBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        console.log('🎊 Opening invitation...');
        
        // Disable button during animation
        openBtn.disabled = true;
        openBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Membuka...';
        
        // Check if GSAP is available
        if (typeof gsap !== 'undefined') {
            // Button click animation
            gsap.to(openBtn, {
                scale: 0.9,
                duration: 0.2,
                yoyo: true,
                repeat: 1,
                ease: "power2.inOut",
                onComplete: function() {
                    // Hide cover with animation
                    gsap.to(coverSection, {
                        y: -window.innerHeight,
                        opacity: 0,
                        duration: 1.2,
                        ease: "power3.inOut",
                        onComplete: function() {
                            coverSection.style.display = 'none';
                            
                            // Show main content with animation
                            gsap.fromTo(mainContent, 
                                { opacity: 0, y: 100 },
                                { 
                                    opacity: 1, 
                                    y: 0, 
                                    duration: 1.2, 
                                    ease: "power3.out",
                                    delay: 0.3,
                                    onComplete: function() {
                                        console.log('✅ Invitation opened successfully');
                                        
                                        // Scroll to top of content
                                        window.scrollTo({ top: 0, behavior: 'smooth' });
                                        
                                        // Refresh AOS for newly visible elements
                                        if (window.AOS && typeof window.AOS.refresh === 'function') {
                                            window.AOS.refresh();
                                        }
                                    }
                                }
                            );
                        }
                    });
                }
            });
        } else {
            // Fallback without GSAP
            coverSection.style.opacity = '0';
            setTimeout(() => {
                coverSection.style.display = 'none';
                mainContent.style.display = 'block';
                mainContent.style.opacity = '1';
                mainContent.style.transform = 'none';
                
                // Scroll to top
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }, 300);
        }
    });
}

// ===== COUNTDOWN TIMER =====
function initCountdown() {
    const countdownElement = document.getElementById('countdown');
    const countdownMessage = document.getElementById('countdownMessage');
    
    if (!countdownElement) {
        console.warn('Countdown element not found');
        return;
    }
    
    // Wedding date: June 15, 2024 08:00:00 (UTC+7)
    const weddingDate = new Date('2024-06-15T08:00:00+07:00').getTime();
    
    // Get countdown elements
    const daysElement = document.getElementById('days');
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');
    
    // Update countdown
    function updateCountdown() {
        const now = new Date().getTime();
        const timeLeft = weddingDate - now;
        
        // If wedding has passed
        if (timeLeft < 0) {
            countdownElement.innerHTML = `
                <div class="countdown-finished">
                    <i class="fas fa-heart"></i>
                    <h3>Acara telah berlangsung!</h3>
                    <p>Terima kasih atas doa dan kehadirannya</p>
                </div>
            `;
            
            if (countdownMessage) {
                countdownMessage.textContent = 'Semoga kebahagiaan selalu menyertai kami';
            }
            
            return;
        }
        
        // Calculate time units
        const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
        
        // Update with animation if GSAP is available
        if (typeof gsap !== 'undefined' && daysElement && hoursElement && minutesElement && secondsElement) {
            gsap.to(daysElement, {
                textContent: days.toString().padStart(2, '0'),
                duration: 0.5,
                snap: { textContent: 1 },
                ease: "power2.out"
            });
            
            gsap.to(hoursElement, {
                textContent: hours.toString().padStart(2, '0'),
                duration: 0.5,
                snap: { textContent: 1 },
                ease: "power2.out"
            });
            
            gsap.to(minutesElement, {
                textContent: minutes.toString().padStart(2, '0'),
                duration: 0.5,
                snap: { textContent: 1 },
                ease: "power2.out"
            });
            
            gsap.to(secondsElement, {
                textContent: seconds.toString().padStart(2, '0'),
                duration: 0.5,
                snap: { textContent: 1 },
                ease: "power2.out",
                onComplete: function() {
                    setTimeout(updateCountdown, 1000);
                }
            });
        } else {
            // Fallback without GSAP
            if (daysElement) daysElement.textContent = days.toString().padStart(2, '0');
            if (hoursElement) hoursElement.textContent = hours.toString().padStart(2, '0');
            if (minutesElement) minutesElement.textContent = minutes.toString().padStart(2, '0');
            if (secondsElement) secondsElement.textContent = seconds.toString().padStart(2, '0');
            
            setTimeout(updateCountdown, 1000);
        }
        
        // Update message based on time left
        if (countdownMessage) {
            if (days > 30) {
                countdownMessage.textContent = 'Persiapan penuh kebahagiaan sedang berlangsung';
            } else if (days > 7) {
                countdownMessage.textContent = 'Semakin dekat dengan hari bahagia';
            } else if (days > 1) {
                countdownMessage.textContent = 'Hitung mundur menuju kebahagiaan';
            } else if (days === 1) {
                countdownMessage.textContent = 'Besok adalah hari yang dinanti!';
            } else if (days === 0) {
                countdownMessage.textContent = 'Hari ini adalah hari bahagia!';
            }
        }
    }
    
    // Initialize countdown
    updateCountdown();
    console.log('⏰ Countdown initialized');
}

// ===== MAP INITIALIZATION =====
function initMap() {
    const mapElement = document.getElementById('map');
    const mapTabs = document.querySelectorAll('.map-tab');
    
    if (!mapElement) {
        console.warn('Map element not found');
        return;
    }
    
    // Check if Leaflet is loaded
    if (typeof L === 'undefined') {
        console.error('Leaflet.js not loaded');
        mapElement.innerHTML = `
            <div class="map-error">
                <i class="fas fa-map-marked-alt"></i>
                <h4>Peta tidak dapat dimuat</h4>
                <p>Silakan refresh halaman atau gunakan petunjuk arah di bawah.</p>
            </div>
        `;
        return;
    }
    
    try {
        // Locations (Jakarta coordinates)
        const locations = {
            akad: {
                coords: [-6.2088, 106.8456],
                title: 'Masjid Al-Ikhlas',
                address: 'Jl. Merdeka No. 123, Jakarta',
                icon: 'mosque',
                color: '#d4af37'
            },
            resepsi: {
                coords: [-6.2252, 106.7999],
                title: 'Grand Ballroom Hotel Maju',
                address: 'Jl. Sudirman No. 456, Jakarta',
                icon: 'glass-cheers',
                color: '#c19a6b'
            }
        };
        
        // Initialize map
        const map = L.map('map').setView(locations.akad.coords, 14);
        
        // Add tile layer
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 19
        }).addTo(map);
        
        // Custom icons
        function createCustomIcon(type, color) {
            return L.divIcon({
                html: `<i class="fas fa-${type}" style="color: ${color}; font-size: 28px;"></i>`,
                iconSize: [40, 40],
                iconAnchor: [20, 40],
                popupAnchor: [0, -40],
                className: 'map-marker'
            });
        }
        
        // Add markers
        const markers = {};
        Object.entries(locations).forEach(([key, location]) => {
            const icon = createCustomIcon(location.icon, location.color);
            
            markers[key] = L.marker(location.coords, { icon })
                .addTo(map)
                .bindPopup(`
                    <div class="map-popup">
                        <h4>${location.title}</h4>
                        <p>${location.address}</p>
                        <a href="https://maps.google.com/?q=${encodeURIComponent(location.title + ' ' + location.address)}" 
                           target="_blank" 
                           class="popup-direction-btn">
                            <i class="fas fa-directions"></i> Petunjuk Arah
                        </a>
                    </div>
                `);
        });
        
        // Add line connecting locations
        const polyline = L.polyline([
            locations.akad.coords,
            locations.resepsi.coords
        ], {
            color: '#d4af37',
            weight: 3,
            opacity: 0.7,
            dashArray: '10, 10'
        }).addTo(map);
        
        // Fit bounds to show both markers
        const bounds = L.latLngBounds([
            locations.akad.coords,
            locations.resepsi.coords
        ]);
        map.fitBounds(bounds, { padding: [50, 50] });
        
        // Map tab functionality
        if (mapTabs.length > 0) {
            mapTabs.forEach(tab => {
                tab.addEventListener('click', function() {
                    // Update active tab
                    mapTabs.forEach(t => t.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Get location
                    const locationKey = this.getAttribute('data-location');
                    const location = locations[locationKey];
                    
                    if (location) {
                        // Fly to location
                        map.flyTo(location.coords, 16, {
                            duration: 1.5
                        });
                        
                        // Open popup
                        setTimeout(() => {
                            markers[locationKey].openPopup();
                        }, 1500);
                    }
                });
            });
        }
        
        // Handle map resize on window resize
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                map.invalidateSize();
                map.fitBounds(bounds, { padding: [50, 50] });
            }, 250);
        });
        
        console.log('🗺️ Map initialized successfully');
        
    } catch (error) {
        console.error('Map initialization error:', error);
        mapElement.innerHTML = `
            <div class="map-error">
                <i class="fas fa-exclamation-triangle"></i>
                <h4>Terjadi kesalahan saat memuat peta</h4>
                <p>${error.message}</p>
                <button onclick="initMap()" class="retry-btn">
                    <i class="fas fa-redo"></i> Coba Lagi
                </button>
            </div>
        `;
    }
}

// ===== MODALS =====
function initModals() {
    // RSVP Modal
    const rsvpModal = document.getElementById('rsvpModal');
    const rsvpButtons = document.querySelectorAll('.rsvp-btn');
    const modalClose = document.getElementById('modalClose');
    
    // Gift Modal
    const giftModal = document.getElementById('giftModal');
    const giftModalClose = document.getElementById('giftModalClose');
    const copyButtons = document.querySelectorAll('.copy-btn');
    
    // Open RSVP Modal
    rsvpButtons.forEach(button => {
        button.addEventListener('click', function() {
            const response = this.classList.contains('attend') ? 'Hadir' : 'Berhalangan';
            
            // Set default values in form
            const form = document.getElementById('rsvpForm');
            if (form) {
                // You can pre-fill based on response type
                console.log(`RSVP: ${response}`);
            }
            
            // Show modal
            if (rsvpModal) {
                rsvpModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    // Close modals
    function closeAllModals() {
        [rsvpModal, giftModal].forEach(modal => {
            if (modal) modal.classList.remove('active');
        });
        document.body.style.overflow = '';
    }
    
    // Close on X button
    if (modalClose) modalClose.addEventListener('click', closeAllModals);
    if (giftModalClose) giftModalClose.addEventListener('click', closeAllModals);
    
    // Close on background click
    [rsvpModal, giftModal].forEach(modal => {
        if (modal) {
            modal.addEventListener('click', function(e) {
                if (e.target === this) {
                    closeAllModals();
                }
            });
        }
    });
    
    // Close on ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });
    
    // Copy bank account
    copyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const account = this.getAttribute('data-account');
            
            // Copy to clipboard
            navigator.clipboard.writeText(account)
                .then(() => {
                    // Show success feedback
                    const originalText = this.innerHTML;
                    this.innerHTML = '<i class="fas fa-check"></i> Disalin!';
                    this.style.background = '#28a745';
                    
                    setTimeout(() => {
                        this.innerHTML = originalText;
                        this.style.background = '';
                    }, 2000);
                })
                .catch(err => {
                    console.error('Copy failed:', err);
                    alert('Gagal menyalin ke clipboard');
                });
        });
    });
}

// ===== RSVP FORM =====
function initRSVP() {
    const rsvpForm = document.getElementById('rsvpForm');
    
    if (!rsvpForm) return;
    
    rsvpForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('guestName').value,
            phone: document.getElementById('guestPhone').value,
            count: document.getElementById('guestCount').value,
            events: Array.from(document.querySelectorAll('input[name="events"]:checked'))
                        .map(cb => cb.value),
            message: document.getElementById('guestMessage').value,
            timestamp: new Date().toISOString()
        };
        
        // Validate
        if (!formData.name || !formData.phone || !formData.count) {
            alert('Harap isi semua field yang wajib diisi');
            return;
        }
        
        // In a real app, you would send this to a server
        console.log('RSVP Submitted:', formData);
        
        // Simulate submission
        const submitBtn = rsvpForm.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            // Show success message
            alert('Terima kasih! Konfirmasi kehadiran Anda telah berhasil dikirim.');
            
            // Reset form
            rsvpForm.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Close modal
            document.getElementById('rsvpModal').classList.remove('active');
            document.body.style.overflow = '';
            
        }, 1500);
    });
}

// ===== BACK TO TOP =====
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    if (!backToTopBtn) return;
    
    // Show/hide button based on scroll position
    function toggleBackToTop() {
        if (window.scrollY > 300) {
            backToTopBtn.style.opacity = '1';
            backToTopBtn.style.visibility = 'visible';
            backToTopBtn.style.transform = 'translateY(0)';
        } else {
            backToTopBtn.style.opacity = '0';
            backToTopBtn.style.visibility = 'hidden';
            backToTopBtn.style.transform = 'translateY(20px)';
        }
    }
    
    // Scroll to top
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Initial check
    toggleBackToTop();
    
    // Listen for scroll
    window.addEventListener('scroll', toggleBackToTop);
}

// ===== RESPONSIVE FEATURES =====
function initResponsiveFeatures() {
    // Handle image errors
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', function() {
            this.src = 'assets/images/placeholder.jpg';
            this.alt = 'Gambar tidak tersedia';
        });
    });
    
    // Touch device detection
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (isTouchDevice) {
        document.body.classList.add('touch-device');
        
        // Add touch feedback to buttons
        document.querySelectorAll('button, .clickable').forEach(btn => {
            btn.addEventListener('touchstart', function() {
                this.classList.add('touch-active');
            });
            
            btn.addEventListener('touchend', function() {
                setTimeout(() => {
                    this.classList.remove('touch-active');
                }, 150);
            });
        });
    }
    
    // Handle orientation change
    let lastOrientation = window.orientation;
    window.addEventListener('orientationchange', function() {
        if (window.orientation !== lastOrientation) {
            // Force redraw for some elements
            setTimeout(() => {
                if (window.AOS && typeof window.AOS.refresh === 'function') {
                    window.AOS.refresh();
                }
                
                // Reinitialize map if exists
                if (document.getElementById('map')) {
                    setTimeout(initMap, 100);
                }
            }, 300);
            
            lastOrientation = window.orientation;
        }
    });
    
    // Prevent zoom on double-tap (iOS)
    let lastTouchEnd = 0;
    document.addEventListener('touchend', function(event) {
        const now = Date.now();
        if (now - lastTouchEnd <= 300) {
            event.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
}

// ===== ERROR HANDLING =====
function handleInitializationError(error) {
    console.error('Application error:', error);
    
    // Show error message to user
    const errorDiv = document.createElement('div');
    errorDiv.className = 'app-error';
    errorDiv.innerHTML = `
        <div class="error-content">
            <i class="fas fa-exclamation-circle"></i>
            <h3>Terjadi Kesalahan</h3>
            <p>Maaf, terjadi masalah saat memuat undangan.</p>
            <button onclick="location.reload()" class="reload-btn">
                <i class="fas fa-redo"></i> Muat Ulang
            </button>
        </div>
    `;
    
    errorDiv.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: var(--light);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 99999;
        padding: 1rem;
    `;
    
    document.body.appendChild(errorDiv);
    
    // Still try to show content if possible
    const mainContent = document.getElementById('mainContent');
    const loadingScreen = document.getElementById('loadingScreen');
    
    if (loadingScreen) loadingScreen.style.display = 'none';
    if (mainContent) mainContent.style.display = 'block';
}

// ===== PUBLIC API =====
window.WeddingInvitation = {
    // Methods that can be called from console or other scripts
    playMusic: function() {
        const audio = document.getElementById('backgroundMusic');
        if (audio) audio.play();
    },
    
    pauseMusic: function() {
        const audio = document.getElementById('backgroundMusic');
        if (audio) audio.pause();
    },
    
    openRSVP: function() {
        const modal = document.getElementById('rsvpModal');
        if (modal) modal.classList.add('active');
    },
    
    openGift: function() {
        const modal = document.getElementById('giftModal');
        if (modal) modal.classList.add('active');
    },
    
    refreshAnimations: function() {
        if (window.AOS && typeof window.AOS.refresh === 'function') {
            window.AOS.refresh();
        }
    },
    
    // Utility methods
    shareOnWhatsApp: function() {
        const url = encodeURIComponent(window.location.href);
        const text = encodeURIComponent('Undangan Pernikahan Andi & Sari');
        window.open(`https://wa.me/?text=${text}%20${url}`, '_blank');
    },
    
    shareOnFacebook: function() {
        const url = encodeURIComponent(window.location.href);
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
    }
};

// ===== EXPORTS FOR MODULES =====
// These functions will be called by other script files
window.initGSAPAnimations = function() {
    // This will be implemented in gsap-animations.js
    console.log('GSAP animations initialized');
};

window.initSVGAnimations = function() {
    // This will be implemented in svg-animations.js
    console.log('SVG animations initialized');
};

// ===== GLOBAL EVENT LISTENERS =====
// Content loaded event
window.addEventListener('contentLoaded', function() {
    console.log('🚀 Wedding invitation ready!');
    
    // Add confetti on successful load
    setTimeout(() => {
        if (typeof addConfetti === 'function') {
            addConfetti();
        }
    }, 1000);
});

// Before unload - save state
window.addEventListener('beforeunload', function() {
    // Save scroll position
    sessionStorage.setItem('weddingScrollPos', window.scrollY);
});

// Page load - restore state
window.addEventListener('load', function() {
    const savedPos = sessionStorage.getItem('weddingScrollPos');
    if (savedPos) {
        setTimeout(() => {
            window.scrollTo(0, parseInt(savedPos));
            sessionStorage.removeItem('weddingScrollPos');
        }, 100);
    }
});

// ===== CONFETTI EFFECT (Optional) =====
function addConfetti() {
    // Simple confetti effect
    const confettiCount = 50;
    const container = document.createElement('div');
    container.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 9999;
    `;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.innerHTML = '🎉';
        confetti.style.cssText = `
            position: absolute;
            font-size: ${Math.random() * 20 + 10}px;
            left: ${Math.random() * 100}%;
            top: -50px;
            animation: confettiFall ${Math.random() * 3 + 2}s linear forwards;
            opacity: ${Math.random() * 0.5 + 0.5};
        `;
        
        // Add animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes confettiFall {
                0% {
                    transform: translateY(0) rotate(0deg);
                    opacity: 1;
                }
                100% {
                    transform: translateY(100vh) rotate(${Math.random() * 360}deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
        
        container.appendChild(confetti);
    }
    
    document.body.appendChild(container);
    
    // Remove after animation
    setTimeout(() => {
        if (container.parentNode) {
            container.parentNode.removeChild(container);
        }
    }, 3000);
}

console.log('✨ Wedding Invitation JS Loaded Successfully!');