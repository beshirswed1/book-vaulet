// ============================================
// قبو الكتب - ملف السكربتات المشتركة
// ============================================

// تهيئة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeAnimations();
    initializeScrollEffects();
    initializeLazyLoading();
});

// ============================================
// الناف بار والتنقل
// ============================================
function initializeNavigation() {
    // إنشاء الناف بار الموحد
    const navbarHTML = `
        <nav class="navbar">
            <div class="navbar-container">
                <a href="index.html" class="navbar-brand">
                    <i class="fas fa-book-open"></i>
                    <span>قبو الكتب</span>
                </a>
                
                <ul class="navbar-nav">
                    <li><a href="index.html">الصفحة الرئيسية</a></li>
                    <li><a href="moallifin.html">المؤلفون</a></li>
                    <li><a href="dar.html">دور النشر</a></li>
                    <li><a href="#about">من نحن</a></li>
                    <li><a href="#contact-us">اتصل بنا</a></li>
                </ul>
                
                <button class="mobile-menu-btn" id="mobileMenuBtn">
                    <i class="fas fa-bars"></i>
                </button>
            </div>
            
            <div class="mobile-menu" id="mobileMenu">
                <ul>
                    <li><a href="index.html">الصفحة الرئيسية</a></li>
                    <li><a href="moallifin.html">المؤلفون</a></li>
                    <li><a href="dar.html">دور النشر</a></li>
                    <li><a href="#about">من نحن</a></li>
                    <li><a href="#contact-us">اتصل بنا</a></li>
                </ul>
            </div>
        </nav>
    `;

    // إضافة الناف بار إلى جميع الصفحات
    if (!document.querySelector('.navbar')) {
        document.body.insertAdjacentHTML('afterbegin', navbarHTML);
    }

    // تفعيل القائمة الجوال
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
        });

        // إغلاق القائمة عند النقر خارجها
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.navbar')) {
                mobileMenu.classList.remove('active');
            }
        });
    }
}

// ============================================
// الحركات والتأثيرات
// ============================================
function initializeAnimations() {
    // تفعيل حركات الظهور عند التمرير
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // مراقبة العناصر للحركات
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    animatedElements.forEach(el => observer.observe(el));

    // تأثير التمرير
    window.addEventListener('scroll', handleScroll);
}

// ============================================
// تأثيرات التمرير
// ============================================
function handleScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / scrollHeight) * 100;

    // تحديث شريط التمرير
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.style.transform = `scaleX(${scrollPercent}%)`;
    }

    // تأثير شفافية الناف بار
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (scrollTop > 100) {
            navbar.style.background = 'rgba(13, 17, 23, 0.95)';
        } else {
            navbar.style.background = 'rgba(13, 17, 23, 0.8)';
        }
    }
}

// ============================================
// تحميل الكسول (Lazy Loading)
// ============================================
function initializeLazyLoading() {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// حركات الكروت
// ============================================
function initializeCardAnimations() {
    const cards = document.querySelectorAll('.book-card');
    
    cards.forEach(card => {
        // تأثير التحويم
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.3)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        });

        // تأثير الميل 3D
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.02)`;
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
        });
    });
}

// ============================================
// أدوات مساعدة
// ============================================

// إنشاء تأثير النبض
function pulseEffect(element) {
    element.style.animation = 'pulse 0.6s ease-in-out';
    setTimeout(() => {
        element.style.animation = '';
    }, 600);
}

// إظهار رسائل التحميل
function showLoading() {
    const loadingHTML = `
        <div class="loading-overlay" id="loadingOverlay">
            <div class="loading-spinner"></div>
        </div>
    `;
    
    if (!document.getElementById('loadingOverlay')) {
        document.body.insertAdjacentHTML('afterbegin', loadingHTML);
    }
}

function hideLoading() {
    const loadingOverlay = document.getElementById('loadingOverlay');
    if (loadingOverlay) {
        loadingOverlay.style.opacity = '0';
        setTimeout(() => {
            loadingOverlay.remove();
        }, 500);
    }
}

// تمرير سلس للصفحات
function smoothScrollTo(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// ============================================
// إضافة التأثيرات للروابط
// ============================================
document.addEventListener('click', function(e) {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        smoothScrollTo(e.target.getAttribute('href'));
    }
});

// ============================================
// إضافة المؤثرات الصوتية (اختياري)
// ============================================
function playHoverSound() {
    // يمكن إضافة صوت تحويم هنا
    // const audio = new Audio('path/to/sound.mp3');
    // audio.play();
}

// تصدير الوظائف للاستخدام الخارجي
window.SharedScripts = {
    initializeNavigation,
    initializeAnimations,
    smoothScrollTo,
    showLoading,
    hideLoading
};
