document.addEventListener('DOMContentLoaded', function() {
    
    const typewriterElement = document.querySelector('.typewriter');
    const words = ['Building Modern Web Experiences', 'Creating Beautiful UI Designs', 'Solving Complex Problems'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingTimeout;

    function typeWriter() {
        if (!typewriterElement) return;
        
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            typingTimeout = setTimeout(() => {
                isDeleting = true;
                typeWriter();
            }, 2000);
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }

        const typingSpeed = isDeleting ? 50 : 100;
        typingTimeout = setTimeout(typeWriter, typingSpeed);
    }

    if (typewriterElement) {
        typeWriter();
    }


    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    }


    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#contact' || href === '#get-in-touch') {
                return;
            }
            
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('header')?.offsetHeight || 0;
                const targetPosition = target.offsetTop - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });


    document.getElementById('contactForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        try {
            const response = await fetch(this.action, {
                method: 'POST',
                headers: { 'Accept': 'application/json' },
                body: new FormData(this)
            });

            if (response.ok) {
                alert('Terima kasih! Pesan Anda telah terkirim. Saya akan menghubungi Anda segera.');
                this.reset();
            } else {
                const errorMsg = await response.text();
                console.error('Formspree error:', errorMsg);
                alert('Terjadi kesalahan pengiriman. Harap periksa koneksi internet Anda atau coba lagi nanti.');
            }
        } catch (error) {
            console.error('Network error:', error);
            alert('Gagal terhubung ke server. Pastikan koneksi internet Anda aktif.');
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });


    const cards = document.querySelectorAll('.skill-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            cards.forEach(c => {
                if (c !== card) {
                    c.style.opacity = '0.5';
                }
            });
        });

        card.addEventListener('mouseleave', function() {
            cards.forEach(c => {
                c.style.opacity = '1';
            });
        });
    });

});
