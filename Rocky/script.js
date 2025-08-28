// Smooth Scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const href = a.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Mobile nav toggle
const menuBtn = document.querySelector('.menu-toggle');
const nav = document.getElementById('mainNav');
if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', open);
    });
}

// Q&A Form to WhatsApp
const qaForm = document.getElementById('qa-form');
if (qaForm) {
    qaForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const question = this.querySelector('textarea').value;
        const text = `Baking Question from Rocky's: Name=${name}, Email=${email}, Question=${question}`;
        window.location.href = `https://wa.me/+1234567890?text=${encodeURIComponent(text)}`;
        this.reset();
    });
}

// Contact Form to WhatsApp
const contactForm = document.querySelector('#contact form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = this.querySelector('input[placeholder="Name *"]').value;
        const email = this.querySelector('input[placeholder="Email *"]').value;
        const occasion = this.querySelector('input[placeholder="Occasion"]').value;
        const message = this.querySelector('textarea').value;
        const text = `Order from Rocky's: Name=${name}, Email=${email}, Occasion=${occasion}, Details=${message}`;
        window.location.href = `https://wa.me/+1234567890?text=${encodeURIComponent(text)}`;
        this.reset();
    });
}

// Video carousel
(function() {
    const videoCarousel = document.querySelector('.video-carousel');
    if (!videoCarousel) return;
    
    const items = videoCarousel.querySelectorAll('.video-item');
    const dotsContainer = videoCarousel.querySelector('.carousel-dots');
    if (!items.length || !dotsContainer) return;

    let currentIndex = 0;

    function updateDots() {
        dotsContainer.querySelectorAll('.carousel-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }

    function activateVideo(index) {
        items.forEach((item, i) => {
            const isActive = i === index;
            item.classList.toggle('active', isActive);
            
            const video = item.querySelector('video');
            if (video) {
                if (isActive) {
                    video.play().catch(e => console.log("Autoplay prevented:", e));
                } else {
                    video.pause();
                    video.currentTime = 0;
                }
            }
        });
        updateDots();
    }

    // Create dots
    items.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = 'carousel-dot';
        dot.addEventListener('click', () => {
            currentIndex = i;
            activateVideo(currentIndex);
        });
        dotsContainer.appendChild(dot);
    });

    // Initialize
    activateVideo(0);

    // Auto advance videos
    setInterval(() => {
        currentIndex = (currentIndex + 1) % items.length;
        activateVideo(currentIndex);
    }, 8000);

    // Pause when hovering over carousel
    videoCarousel.addEventListener('mouseenter', () => {
        const activeVideo = items[currentIndex].querySelector('video');
        if (activeVideo) activeVideo.pause();
    });

    videoCarousel.addEventListener('mouseleave', () => {
        const activeVideo = items[currentIndex].querySelector('video');
        if (activeVideo) activeVideo.play().catch(e => console.log("Play prevented:", e));
    });

    // Advance when video ends
    items.forEach((item, i) => {
        const video = item.querySelector('video');
        if (video) {
            video.addEventListener('ended', () => {
                if (i === currentIndex) {
                    currentIndex = (currentIndex + 1) % items.length;
                    activateVideo(currentIndex);
                }
            });
        }
    });
})();

// Lightbox functionality
(function() {
    const modal = document.getElementById('imageModal');
    if (!modal) return;
    
    const modalImg = modal.querySelector('.modal-content');
    const closeBtn = modal.querySelector('.close');
    
    // Function to open modal with image
    function openModal(imgSrc, imgAlt) {
        modalImg.src = imgSrc;
        modalImg.alt = imgAlt || '';
        modal.classList.add('show');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }
    
    // Function to close modal
    function closeModal() {
        modal.classList.remove('show');
        document.body.style.overflow = ''; // Re-enable scrolling
    }
    
    // Add click events to all product and patron images
    document.querySelectorAll('.product-slide img, .carousel-item img').forEach(img => {
        img.addEventListener('click', () => {
            openModal(img.src, img.alt);
        });
    });
    
    // Close modal events
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    
    // Close with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
})();

// Initialize carousels
document.querySelectorAll('.carousel').forEach(carousel => {
    // Add navigation buttons in production
    // This is a placeholder for more advanced carousel functionality
});