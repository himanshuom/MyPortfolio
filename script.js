document.addEventListener("DOMContentLoaded", () => {
    // --- Preloader ---
    const preloader = document.getElementById("preloader");
    setTimeout(() => {
        preloader.style.opacity = "0";
        setTimeout(() => {
            preloader.style.display = "none";
        }, 500);
    }, 1200);

    // --- Scroll Progress & Header Scroll ---
    const scrollProgress = document.getElementById("scroll-progress");
    const header = document.getElementById("header");
    
    window.addEventListener("scroll", () => {
        // Progress bar
        const totalHeight = document.body.scrollHeight - window.innerHeight;
        const progress = (window.scrollY / totalHeight) * 100;
        scrollProgress.style.width = progress + "%";
        
        // Sticky Header
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // --- Mobile Menu Toggle ---
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const mobileNav = document.getElementById("mobile-nav");
    const mobileLinks = document.querySelectorAll(".mobile-link");

    function toggleMenu() {
        mobileMenuBtn.classList.toggle("active");
        mobileNav.classList.toggle("active");
        
        // Prevent body scrolling when menu is open
        if (mobileNav.classList.contains("active")) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
    }

    mobileMenuBtn.addEventListener("click", toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener("click", () => {
            mobileMenuBtn.classList.remove("active");
            mobileNav.classList.remove("active");
            document.body.style.overflow = "auto";
        });
    });

    // --- Intersection Observer for Reveal Animations ---
    const revealElements = document.querySelectorAll(".reveal");
    
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    // --- Scroll Spy for Active Navigation Link ---
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${current}`) {
                link.classList.add("active");
            }
        });
    });

    // --- Lightbox Functionality ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.lightbox-close');
    const creativeImages = document.querySelectorAll('.creative-img');

    if (lightbox && creativeImages.length > 0) {
        creativeImages.forEach(img => {
            img.addEventListener('click', function() {
                const bgImage = window.getComputedStyle(this).backgroundImage;
                const url = bgImage.slice(4, -1).replace(/["']/g, "");
                lightboxImg.src = url;
                lightbox.style.display = 'flex';
            });
        });

        closeBtn.addEventListener('click', () => {
            lightbox.style.display = 'none';
        });

        lightbox.addEventListener('click', (e) => {
            if (e.target !== lightboxImg) {
                lightbox.style.display = 'none';
            }
        });
    }

    // --- Typewriter Effect ---
    const typedTextSpan = document.querySelector(".typed-text");
    const cursorSpan = document.querySelector(".cursor");
    
    if (typedTextSpan && cursorSpan) {
        const textToType = "Himanshu Kumar";
        const typingDelay = 150;
        let charIndex = 0;
        
        function type() {
            if (charIndex < textToType.length) {
                if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
                
                let char = textToType.charAt(charIndex);
                if (char === ' ' && textToType.substring(charIndex + 1) === 'Kumar') {
                     typedTextSpan.innerHTML += '<br>K';
                     charIndex += 2;
                } else {
                     typedTextSpan.innerHTML += char;
                     charIndex++;
                }
                setTimeout(type, typingDelay);
            } else {
                cursorSpan.classList.remove("typing");
            }
        }
        
        // Start typing after the preloader and reveal animation
        setTimeout(type, 1800);
    }
});
