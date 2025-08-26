// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Hamburger animasyonu
        const spans = this.querySelectorAll('span');
        if (this.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
    
    // Smooth Scrolling for Navigation Links
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
            
            // Close mobile menu if open
            if (navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                
                // Hamburger animasyonunu sıfırla
                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    });
    
    // Ekran boyutu değiştiğinde menü durumunu kontrol et
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            
            // Hamburger animasyonunu sıfırla
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Header Background on Scroll
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    });

    // Scroll Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.service-card, .gallery-item, .stat-card, .about-text, .contact-info');
    animateElements.forEach(el => {
        el.classList.add('scroll-animate');
        observer.observe(el);
    });

    // Form Submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const subject = this.querySelector('input[placeholder="Konu"]').value;
            const message = this.querySelector('textarea').value;
            
            // Simple validation
            if (!name || !email || !subject || !message) {
                showNotification('Lütfen tüm alanları doldurun!', 'error');
                return;
            }
            
            // Simulate form submission
            showNotification('Mesajınız gönderildi! Teşekkürler! 🎉', 'success');
            this.reset();
        });
    }

    // Notification System
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.2);
            z-index: 10000;
            transform: translateX(400px);
            transition: transform 0.3s ease;
            max-width: 300px;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        });
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (document.body.contains(notification)) {
                notification.style.transform = 'translateX(400px)';
                setTimeout(() => {
                    if (document.body.contains(notification)) {
                        document.body.removeChild(notification);
                    }
                }, 300);
            }
        }, 5000);
    }

    // Fun Interactive Elements
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        heroTitle.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }

    // Floating Elements Animation
    const floatingElements = document.querySelectorAll('.floating-card, .service-card, .gallery-item');
    floatingElements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.2}s`;
    });

    // Parallax Effect for Hero Section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        }
    });

    // Typing Effect for Hero Subtitle
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        const text = heroSubtitle.textContent;
        heroSubtitle.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroSubtitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        
        // Start typing effect after a delay
        setTimeout(typeWriter, 1000);
    }

    // Counter Animation for Stats
    const statNumbers = document.querySelectorAll('.stat-card h4');
    const animateCounters = () => {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.textContent);
            const increment = target / 100;
            let current = 0;
            
            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    stat.textContent = Math.ceil(current) + '+';
                    requestAnimationFrame(updateCounter);
                } else {
                    stat.textContent = target + '+';
                }
            };
            
            updateCounter();
        });
    };

    // Trigger counter animation when stats section is visible
    const statsSection = document.querySelector('.about-stats');
    if (statsSection) {
        const statsObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        statsObserver.observe(statsSection);
    }

    // Fun Easter Egg - Konami Code
    let konamiCode = [];
    const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA
    
    document.addEventListener('keydown', function(e) {
        konamiCode.push(e.keyCode);
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }
        
        if (konamiCode.join(',') === konamiSequence.join(',')) {
            // Konami code activated!
            showNotification('🎉 Konami Code Aktif! Hatasız kul olma gücü kazandınız! ✨', 'success');
            
            // Add some fun effects
            document.body.style.animation = 'rainbow 2s infinite';
            setTimeout(() => {
                document.body.style.animation = '';
            }, 5000);
            
            konamiCode = [];
        }
    });

    // Add rainbow animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(style);

    // Fun Hover Effects for Service Cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) rotate(2deg)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotate(0deg)';
        });
    });

    // Add some fun emojis randomly
    const addRandomEmojis = () => {
        const emojis = ['✨', '🎭', '🎪', '🎨', '🎭', '🎪', '🎨', '🎭', '🎪', '🎨'];
        const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
        
        const emojiElement = document.createElement('div');
        emojiElement.textContent = randomEmoji;
        emojiElement.style.cssText = `
            position: fixed;
            left: ${Math.random() * window.innerWidth}px;
            top: -50px;
            font-size: 2rem;
            pointer-events: none;
            z-index: 9999;
            animation: fallDown 3s linear forwards;
        `;
        
        document.body.appendChild(emojiElement);
        
        setTimeout(() => {
            if (document.body.contains(emojiElement)) {
                document.body.removeChild(emojiElement);
            }
        }, 3000);
    };

    // Add falling animation CSS
    const fallingStyle = document.createElement('style');
    fallingStyle.textContent = `
        @keyframes fallDown {
            to {
                transform: translateY(${window.innerHeight + 100}px) rotate(360deg);
            }
        }
    `;
    document.head.appendChild(fallingStyle);

    // Randomly add emojis every few seconds
    setInterval(addRandomEmojis, 8000);

    // Fun loading animation
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 1s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });

    // Çağla Fotoğraf Otomatik Yükleme Özelliği
    const photoPlaceholder = document.querySelector('.cagla-photo-placeholder');
    
    if (photoPlaceholder) {
        // Sayfa yüklendiğinde klasördeki fotoğrafı otomatik yükle
        function loadPhotoFromFolder() {
            // Klasördeki fotoğrafı bul ve yükle
            const photoPath = './cagla-photo.jpg'; // Ana fotoğraf dosyası
            const photoAlt = './cagla-photo.png'; // Alternatif format
            
            // Fotoğrafı yükle
            const img = new Image();
            img.onload = function() {
                photoPlaceholder.innerHTML = `
                    <img src="${this.src}" alt="Çağla" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">
                `;
                console.log('📸 Çağla\'nın fotoğrafı otomatik olarak yüklendi!');
            };
            
            img.onerror = function() {
                // Ana dosya bulunamazsa alternatif dosyayı dene
                const imgAlt = new Image();
                imgAlt.onload = function() {
                    photoPlaceholder.innerHTML = `
                        <img src="${this.src}" alt="Çağla" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">
                    `;
                    console.log('📸 Çağla\'nın fotoğrafı alternatif formatta yüklendi!');
                };
                
                imgAlt.onerror = function() {
                    // Hiçbir fotoğraf bulunamazsa placeholder'ı koru
                    console.log('📁 Çağla klasöründe fotoğraf bulunamadı. Lütfen "cagla-photo.jpg" veya "cagla-photo.png" dosyasını ekleyin.');
                };
                
                imgAlt.src = photoAlt;
            };
            
            img.src = photoPath;
        }
        
        // Sayfa yüklendiğinde fotoğrafı yükle
        loadPhotoFromFolder();
        
        // Her 5 saniyede bir klasörü kontrol et (yeni fotoğraf eklenip eklenmediğini)
        setInterval(loadPhotoFromFolder, 5000);
    }

    // İhsan Fotoğraf Otomatik Yükleme Özelliği
    const ihsanPhotoPlaceholder = document.querySelector('.ihsan-photo-placeholder');
    
    if (ihsanPhotoPlaceholder) {
        // Sayfa yüklendiğinde klasördeki fotoğrafı otomatik yükle
        function loadIhsanPhotoFromFolder() {
            // Klasördeki fotoğrafı bul ve yükle
            const photoPath = './ihsan-photo.jpg'; // Ana fotoğraf dosyası
            const photoAlt = './ihsan-photo.png'; // Alternatif format
            
            // Fotoğrafı yükle
            const img = new Image();
            img.onload = function() {
                ihsanPhotoPlaceholder.innerHTML = `
                    <img src="${this.src}" alt="İhsan" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">
                `;
                console.log('📸 İhsan\'ın fotoğrafı otomatik olarak yüklendi!');
            };
            
            img.onerror = function() {
                // Ana dosya bulunamazsa alternatif dosyayı dene
                const imgAlt = new Image();
                imgAlt.onload = function() {
                    ihsanPhotoPlaceholder.innerHTML = `
                        <img src="${this.src}" alt="İhsan" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">
                    `;
                    console.log('📸 İhsan\'ın fotoğrafı alternatif formatta yüklendi!');
                };
                
                imgAlt.onerror = function() {
                    // Hiçbir fotoğraf bulunamazsa placeholder'ı koru
                    console.log('📁 İhsan fotoğrafı bulunamadı. Lütfen "ihsan-photo.jpg" veya "ihsan-photo.png" dosyasını ekleyin.');
                };
                
                imgAlt.src = photoAlt;
            };
            
            img.src = photoPath;
        }
        
        // Sayfa yüklendiğinde fotoğrafı yükle
        loadIhsanPhotoFromFolder();
        
        // Her 5 saniyede bir klasörü kontrol et
        setInterval(loadIhsanPhotoFromFolder, 5000);
    }

    console.log('🎭 Çağla ile Hatasız Kul Yetiştirme Derneği web sitesi yüklendi! ✨');
    console.log('💡 Konami Code: ↑↑↓↓←→←→BA');
    console.log('📁 Çağla fotoğrafı otomatik yükleme aktif!');
    console.log('📸 Fotoğrafı "Çağla" klasörüne "cagla-photo.jpg" veya "cagla-photo.png" olarak ekleyin');
    console.log('⚠️ İhsan fotoğrafı otomatik yükleme aktif!');
    console.log('📸 İhsan fotoğrafını "ihsan-photo.jpg" veya "ihsan-photo.png" olarak ekleyin');
}); 