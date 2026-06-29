/* ==========================================================================
   HOTEL NAIVEDYAM - PREMIUM INTERACTION SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. PAGE PRELOADER & SCROLL INITIALIZERS
    // ==========================================================================
    const preloader = document.getElementById('preloader');
    
    window.addEventListener('load', () => {
        if (preloader) {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 800); // Matches the 0.8s transition in CSS
        }
        
        // Start counter checks immediately after load
        checkCounters();
    });

    // Scroll Progress Bar
    const scrollProgress = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        const totalScrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalScrollHeight > 0) {
            const scrollPercentage = (window.scrollY / totalScrollHeight) * 100;
            scrollProgress.style.width = scrollPercentage + '%';
        }
    });

    // Frosted Glass Navbar Scroll Effect
    const mainNav = document.getElementById('main-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            mainNav.classList.add('scrolled');
        } else {
            mainNav.classList.remove('scrolled');
        }
    });

    // Back to Top Button Visibility
    const backToTopBtn = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ==========================================================================
    // 2. MOBILE NAVIGATION DRAWER
    // ==========================================================================
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (menuToggle && mobileNav) {
        menuToggle.addEventListener('click', () => {
            mobileNav.classList.toggle('active');
            menuToggle.classList.toggle('open');
            // Toggle hamburger icon animation
            const bars = menuToggle.querySelectorAll('.bar');
            if (mobileNav.classList.contains('active')) {
                bars[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
                bars[1].style.transform = 'rotate(-45deg) translate(0px, 0px)';
                bars[1].style.opacity = '0';
                bars[0].parentNode.style.gap = '0px';
                // Create third bar reference if needed or just styling the two
                bars[0].style.width = '24px';
                bars[1].style.width = '24px';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[0].parentNode.style.gap = '6px';
            }
        });

        // Close drawer when mobile link is clicked
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('active');
                const bars = menuToggle.querySelectorAll('.bar');
                bars[0].style.transform = 'none';
                bars[1].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[0].parentNode.style.gap = '6px';
            });
        });
    }

    // ==========================================================================
    // 3. FLOTING SPICE PARTICLES CANVAS ENGINE
    // ==========================================================================
    const canvas = document.getElementById('spice-particles');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        const maxParticles = 25;

        // Resize Canvas
        function resizeCanvas() {
            canvas.width = canvas.parentElement.offsetWidth;
            canvas.height = canvas.parentElement.offsetHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Particle Class
        class SpiceParticle {
            constructor() {
                this.reset();
            }

            reset() {
                this.x = Math.random() * canvas.width;
                this.y = canvas.height + Math.random() * 100;
                this.size = Math.random() * 6 + 4;
                this.speedY = -(Math.random() * 0.6 + 0.3);
                this.speedX = Math.random() * 0.4 - 0.2;
                this.rotation = Math.random() * Math.PI * 2;
                this.rotationSpeed = Math.random() * 0.01 - 0.005;
                // Random type of spice (0: Cardamom, 1: Cumin, 2: Star Anise, 3: Chili Flake)
                this.spiceType = Math.floor(Math.random() * 4);
                // Opacity
                this.opacity = Math.random() * 0.3 + 0.15;
            }

            update() {
                this.y += this.speedY;
                this.x += this.speedX;
                this.rotation += this.rotationSpeed;

                // Loop particles if they drift off screen
                if (this.y < -50 || this.x < -50 || this.x > canvas.width + 50) {
                    this.reset();
                }
            }

            draw() {
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate(this.rotation);
                ctx.globalAlpha = this.opacity;

                if (this.spiceType === 0) {
                    // Cardamom: Green Ellipse
                    ctx.fillStyle = '#4A7C59';
                    ctx.beginPath();
                    ctx.ellipse(0, 0, this.size, this.size * 0.7, 0, 0, Math.PI * 2);
                    ctx.fill();
                } else if (this.spiceType === 1) {
                    // Cumin/Fennel: Tiny brown seed lines
                    ctx.strokeStyle = '#D8C3A5';
                    ctx.lineWidth = 1.5;
                    ctx.beginPath();
                    ctx.moveTo(-this.size * 0.6, 0);
                    ctx.lineTo(this.size * 0.6, 0);
                    ctx.stroke();
                } else if (this.spiceType === 2) {
                    // Star Anise: Golden 8-pointed star
                    ctx.fillStyle = '#D99A00';
                    ctx.beginPath();
                    for (let i = 0; i < 8; i++) {
                        ctx.rotate(Math.PI / 4);
                        ctx.lineTo(0, 0 - this.size * 0.8);
                        ctx.lineTo(0 + this.size * 0.25, 0 - this.size * 0.35);
                    }
                    ctx.closePath();
                    ctx.fill();
                } else {
                    // Chili Flake: Red triangle
                    ctx.fillStyle = '#7B2D26';
                    ctx.beginPath();
                    ctx.moveTo(-this.size * 0.5, -this.size * 0.4);
                    ctx.lineTo(this.size * 0.5, -this.size * 0.4);
                    ctx.lineTo(0, this.size * 0.5);
                    ctx.closePath();
                    ctx.fill();
                }
                ctx.restore();
            }
        }

        // Initialize Particles
        for (let i = 0; i < maxParticles; i++) {
            particles.push(new SpiceParticle());
            // Randomize starting Y heights on load
            particles[i].y = Math.random() * canvas.height;
        }

        // Particle Loop
        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(animateParticles);
        }
        animateParticles();
    }

    // ==========================================================================
    // 4. ANIMATED STATS COUNTER
    // ==========================================================================
    const statCards = document.querySelectorAll('.stat-card');
    let countersStarted = false;

    function startCounters() {
        const counters = document.querySelectorAll('.stat-number');
        counters.forEach(counter => {
            const targetValStr = counter.getAttribute('data-target') || counter.textContent;
            const suffix = counter.getAttribute('data-suffix') || '';
            const targetVal = parseFloat(targetValStr);
            const isFloat = targetValStr.includes('.');
            
            if (isNaN(targetVal)) return; // Skip non-numeric values like "Unlimited"
            
            counter.textContent = '0' + suffix;
            let current = 0;
            const duration = 2000; // 2 seconds
            const stepTime = Math.max(Math.floor(duration / targetVal), 15);
            
            const timer = setInterval(() => {
                if (isFloat) {
                    current += 0.1;
                    counter.textContent = current.toFixed(1) + suffix;
                    if (current >= targetVal) {
                        counter.textContent = targetVal.toFixed(1) + suffix;
                        clearInterval(timer);
                    }
                } else {
                    // Larger increments for big numbers
                    const increment = Math.ceil(targetVal / 80);
                    current += increment;
                    if (current >= targetVal) {
                        counter.textContent = targetVal.toLocaleString('en-IN') + suffix;
                        clearInterval(timer);
                    } else {
                        counter.textContent = current.toLocaleString('en-IN') + suffix;
                    }
                }
            }, stepTime);
        });
    }

    function checkCounters() {
        if (countersStarted) return;
        const trustSection = document.getElementById('trust');
        if (!trustSection) return;
        
        const rect = trustSection.getBoundingClientRect();
        const isInViewport = rect.top < window.innerHeight && rect.bottom >= 0;
        
        if (isInViewport) {
            startCounters();
            countersStarted = true;
        }
    }

    window.addEventListener('scroll', checkCounters);

    // ==========================================================================
    // 5. SIGNATURE THALI INTERACTIVE SPOTLIGHT MAP
    // ==========================================================================
    const hotspots = document.querySelectorAll('.hotspot');
    const dishItems = document.querySelectorAll('.dish-selector-item');

    // Hover hotspot -> highlight list item
    hotspots.forEach(hotspot => {
        hotspot.addEventListener('mouseenter', () => {
            const hotspotId = hotspot.id;
            dishItems.forEach(item => {
                if (item.getAttribute('data-hotspot') === hotspotId) {
                    item.classList.add('active');
                }
            });
        });

        hotspot.addEventListener('mouseleave', () => {
            const hotspotId = hotspot.id;
            dishItems.forEach(item => {
                if (item.getAttribute('data-hotspot') === hotspotId) {
                    item.classList.remove('active');
                }
            });
        });
    });

    // Hover list item -> highlight hotspot
    dishItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            const targetHotspotId = item.getAttribute('data-hotspot');
            hotspots.forEach(spot => {
                if (spot.id === targetHotspotId) {
                    spot.classList.add('active');
                }
            });
        });

        item.addEventListener('mouseleave', () => {
            const targetHotspotId = item.getAttribute('data-hotspot');
            hotspots.forEach(spot => {
                if (spot.id === targetHotspotId) {
                    spot.classList.remove('active');
                }
            });
        });
    });

    // ==========================================================================
    // 6. SPECIALITY CUISINE TABS
    // ==========================================================================
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            // Toggle Active Tab Button
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Toggle Active Pane
            tabPanes.forEach(pane => {
                pane.classList.remove('active');
                if (pane.id === targetTab) {
                    // Direct trigger display block
                    pane.classList.add('active');
                }
            });
        });
    });

    // ==========================================================================
    // 7. PHOTO GALLERY FILTERS & MASONRY LIGHTBOX
    // ==========================================================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('gallery-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDesc = document.getElementById('lightbox-desc');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    
    let currentGalleryImages = [];
    let currentImageIndex = 0;

    // Filters
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Set active class
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    item.style.display = 'block';
                    // Re-trigger layout anims
                    item.style.opacity = '1';
                } else {
                    item.style.display = 'none';
                    item.style.opacity = '0';
                }
            });
        });
    });

    // Compile visible images for Lightbox looping
    function updateActiveLightboxList() {
        currentGalleryImages = [];
        galleryItems.forEach(item => {
            if (item.style.display !== 'none') {
                currentGalleryImages.push({
                    src: item.getAttribute('data-src'),
                    title: item.getAttribute('data-title'),
                    desc: item.getAttribute('data-desc'),
                    element: item
                });
            }
        });
    }

    // Open Lightbox
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            updateActiveLightboxList();
            const src = item.getAttribute('data-src');
            currentImageIndex = currentGalleryImages.findIndex(img => img.src === src);
            
            showLightboxImage();
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden'; // Stop background scroll
        });
    });

    function showLightboxImage() {
        const imgData = currentGalleryImages[currentImageIndex];
        if (imgData) {
            lightboxImg.src = imgData.src;
            lightboxTitle.textContent = imgData.title;
            lightboxDesc.textContent = imgData.desc;
        }
    }

    function nextImage() {
        currentImageIndex = (currentImageIndex + 1) % currentGalleryImages.length;
        showLightboxImage();
    }

    function prevImage() {
        currentImageIndex = (currentImageIndex - 1 + currentGalleryImages.length) % currentGalleryImages.length;
        showLightboxImage();
    }

    // Lightbox Controls
    if (lightboxClose) {
        lightboxClose.addEventListener('click', () => {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    if (lightboxNext) lightboxNext.addEventListener('click', nextImage);
    if (lightboxPrev) lightboxPrev.addEventListener('click', prevImage);

    // Lightbox keyboard arrows support
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
        if (e.key === 'Escape') {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Close lightbox on clicking dark backdrop (outside the image container)
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.classList.contains('lightbox-content-wrapper')) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // ==========================================================================
    // 8. TESTIMONIAL SLIDER CAROUSEL
    // ==========================================================================
    const slider = document.querySelector('.reviews-slider');
    const cards = document.querySelectorAll('.review-card');
    const dots = document.querySelectorAll('.slider-dot');
    let activeSlideIndex = 0;
    let autoSlideInterval;

    function goToSlide(index) {
        if (!slider) return;
        activeSlideIndex = index;
        const slideOffset = -index * 100;
        slider.style.transform = `translateX(${slideOffset}%)`;
        
        dots.forEach(dot => dot.classList.remove('active'));
        dots[index].classList.add('active');
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(() => {
            let nextIndex = (activeSlideIndex + 1) % cards.length;
            goToSlide(nextIndex);
        }, 5000); // Slide every 5 seconds
    }

    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }

    if (dots.length > 0) {
        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                const targetIndex = parseInt(dot.getAttribute('data-index'));
                goToSlide(targetIndex);
                // Reset slide timer on interaction
                stopAutoSlide();
                startAutoSlide();
            });
        });
        
        // Start sliding
        startAutoSlide();
        
        // Pause slide on hover
        slider.addEventListener('mouseenter', stopAutoSlide);
        slider.addEventListener('mouseleave', startAutoSlide);
    }

    // ==========================================================================
    // 9. PREMIUM MAGNETIC BUTTONS & INTERACTIVE ELEMENTS
    // ==========================================================================
    const magneticBtns = document.querySelectorAll('.magnetic');
    
    // Only enable magnetic pull on desktop devices (with pointer capabilities)
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (!isTouchDevice) {
        magneticBtns.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const btnX = rect.left + rect.width / 2;
                const btnY = rect.top + rect.height / 2;
                
                // Distance from center of button
                const distanceX = e.clientX - btnX;
                const distanceY = e.clientY - btnY;
                
                // Pull range: within 80 pixels
                const range = 80;
                const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
                
                if (distance < range) {
                    // Move button slightly (max 12px)
                    const pullMultiplier = 0.25;
                    const pullX = distanceX * pullMultiplier;
                    const pullY = distanceY * pullMultiplier;
                    btn.style.transform = `translate(${pullX}px, ${pullY}px) scale(1.02)`;
                    btn.style.transition = 'transform 0.1s ease-out';
                    
                    // Ripple overlay or shadow shifts could go here
                } else {
                    resetMagnetic(btn);
                }
            });

            btn.addEventListener('mouseleave', () => {
                resetMagnetic(btn);
            });
        });

        function resetMagnetic(element) {
            element.style.transform = 'translate(0px, 0px) scale(1)';
            element.style.transition = 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)';
        }
    }

    // ==========================================================================
    // 10. SECTION REVEAL WITH INTERSECTION OBSERVER
    // ==========================================================================
    const revealSections = document.querySelectorAll('.reveal-section');
    
    if ('IntersectionObserver' in window) {
        const sectionObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target); // Reveal only once
                }
            });
        }, {
            root: null,
            threshold: 0.15, // Trigger when 15% is visible
            rootMargin: '0px 0px -50px 0px' // Offset bottom
        });

        revealSections.forEach(section => {
            sectionObserver.observe(section);
        });
    } else {
        // Fallback for older browsers
        revealSections.forEach(section => {
            section.classList.add('revealed');
        });
    }

    // ==========================================================================
    // 11. BUTTON CLICK RIPPLE FEEDBACK EFFECT
    // ==========================================================================
    const allButtons = document.querySelectorAll('.btn');
    allButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple-spark');
            
            // Calculate coordinates relative to button
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            // Inject element
            this.appendChild(ripple);
            
            // Remove after animation completes
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Smooth navigation highlights (closes mobile drawer too)
    const navAnchors = document.querySelectorAll('a[href^="#"]');
    navAnchors.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

});
