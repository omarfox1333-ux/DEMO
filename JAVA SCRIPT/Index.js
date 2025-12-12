class RealLoadingSystem {
    constructor() {
        this.loadingScreen = document.getElementById('loadingScreen');
        this.mainContent = document.getElementById('mainContent');
        this.progressFill = document.querySelector('.progress-fill');
        this.progressPercent = document.querySelector('.progress-percent');
        this.progressText = document.querySelector('.progress-text');
        this.tipText = document.getElementById('tipText');
        this.detailItems = document.querySelectorAll('.detail-item');
        this.tipDots = document.querySelectorAll('.tip-dot');

        this.loadingState = {
            totalResources: 0,
            loadedResources: 0,
            isStylesLoaded: false,
            isFontsLoaded: false,
            isImagesLoaded: false,
            isContentLoaded: false,
            isPageInteractive: false
        };

        this.loadingTips = [
            "جاري تحضير المحتوى التعليمي...",
            "تحميل المواد التفاعلية...",
            "إعداد بيئة التعلم...",
            "تحضير الفيديوهات التعليمية...",
            "جاري تحميل التمارين...",
            "تهيئة نظام التقييم..."
        ];

        this.currentTip = 0;
        this.tipsInterval = null;
    }

    initialize() {
        console.log('بدء نظام التحميل الحقيقي...');

        this.mainContent.style.opacity = '0';
        this.mainContent.style.visibility = 'hidden';

        this.startRealLoading();
        this.setupEventListeners();
        this.startTipsRotation();
    }

    startRealLoading() {
        this.calculateTotalResources();
        this.simulateInitialProgress();
    }

    calculateTotalResources() {
        const images = document.querySelectorAll('img');
        const stylesheets = document.querySelectorAll('link[rel="stylesheet"]');
        const scripts = document.querySelectorAll('script[src]');

        this.loadingState.totalResources =
            images.length +
            stylesheets.length +
            scripts.length +
            3;

        console.log(`إجمالي الموارد للتحميل: ${this.loadingState.totalResources}`);
    }

    simulateInitialProgress() {
        let initialProgress = 10;
        this.updateProgress(initialProgress, "بدء التحميل...");
        this.updateDetailItem(0, "تحميل الأنماط...", "active");

        const initialInterval = setInterval(() => {
            initialProgress += 5;
            this.updateProgress(initialProgress, "جاري تهيئة النظام...");

            if (initialProgress >= 25) {
                clearInterval(initialInterval);
                this.checkRealProgress();
            }
        }, 200);
    }

    checkRealProgress() {
        this.checkStylesLoading();
        this.checkFontsLoading();
        this.checkImagesLoading();
        this.checkContentLoading();
        this.checkPageInteractivity();
    }

    checkStylesLoading() {
        const stylesheets = Array.from(document.querySelectorAll('link[rel="stylesheet"]'));

        if (stylesheets.length === 0) {
            this.loadingState.isStylesLoaded = true;
            this.updateDetailItem(0, "لا توجد أنماط للتحميل", "completed");
            this.incrementProgress();
            return;
        }

        let loadedStyles = 0;

        stylesheets.forEach(stylesheet => {
            if (stylesheet.sheet) {
                loadedStyles++;
                console.log(`تم تحميل ملف CSS: ${stylesheet.href}`);
            } else {
                stylesheet.addEventListener('load', () => {
                    loadedStyles++;
                    console.log(`تم تحميل ملف CSS: ${stylesheet.href}`);

                    if (loadedStyles === stylesheets.length) {
                        this.loadingState.isStylesLoaded = true;
                        this.updateDetailItem(0, `الأنماط محملة ✓ (${stylesheets.length})`, "completed");
                        this.incrementProgress();
                    }
                });

                stylesheet.addEventListener('error', () => {
                    loadedStyles++;
                    console.warn(`فشل تحميل ملف CSS: ${stylesheet.href}`);

                    if (loadedStyles === stylesheets.length) {
                        this.loadingState.isStylesLoaded = true;
                        this.updateDetailItem(0, `اكتمل تحميل الأنماط ✓ (${stylesheets.length})`, "completed");
                        this.incrementProgress();
                    }
                });
            }
        });

        if (loadedStyles === stylesheets.length) {
            this.loadingState.isStylesLoaded = true;
            this.updateDetailItem(0, `جميع الأنماط محملة ✓ (${stylesheets.length})`, "completed");
            this.incrementProgress();
        }
    }

    checkFontsLoading() {
        this.updateDetailItem(1, "تحميل الخطوط...", "active");

        if (typeof document.fonts !== 'undefined') {
            document.fonts.ready.then(() => {
                this.loadingState.isFontsLoaded = true;
                this.updateDetailItem(1, "الخطوط محملة ✓", "completed");
                this.incrementProgress();
            }).catch(() => {
                setTimeout(() => {
                    this.loadingState.isFontsLoaded = true;
                    this.updateDetailItem(1, "الخطوط محملة ✓", "completed");
                    this.incrementProgress();
                }, 1500);
            });
        } else {
            setTimeout(() => {
                this.loadingState.isFontsLoaded = true;
                this.updateDetailItem(1, "الخطوط محملة ✓", "completed");
                this.incrementProgress();
            }, 2000);
        }
    }

    checkImagesLoading() {
        const images = Array.from(document.querySelectorAll('img'));
        this.updateDetailItem(2, `تحميل الصور (0/${images.length})...`, "active");

        if (images.length === 0) {
            this.loadingState.isImagesLoaded = true;
            this.updateDetailItem(2, "لا توجد صور للتحميل", "completed");
            this.incrementProgress();
            return;
        }

        let loadedImages = 0;

        images.forEach((img) => {
            if (img.complete && img.naturalHeight !== 0) {
                loadedImages++;
                img.classList.add('loaded');
                console.log(`تم تحميل الصورة: ${img.src || img.alt}`);
            } else {
                img.addEventListener('load', () => {
                    loadedImages++;
                    img.classList.add('loaded');
                    console.log(`تم تحميل الصورة: ${img.src || img.alt}`);

                    this.updateDetailItem(2, `تحميل الصور (${loadedImages}/${images.length})...`, "active");

                    if (loadedImages === images.length) {
                        this.loadingState.isImagesLoaded = true;
                        this.updateDetailItem(2, `جميع الصور محملة ✓ (${images.length})`, "completed");
                        this.incrementProgress();
                    }
                });

                img.addEventListener('error', () => {
                    loadedImages++;
                    console.warn(`فشل تحميل الصورة: ${img.src || img.alt}`);

                    this.updateDetailItem(2, `تحميل الصور (${loadedImages}/${images.length})...`, "active");

                    if (loadedImages === images.length) {
                        this.loadingState.isImagesLoaded = true;
                        this.updateDetailItem(2, `اكتمل تحميل الصور ✓ (${images.length})`, "completed");
                        this.incrementProgress();
                    }
                });
            }
        });

        this.updateDetailItem(2, `تحميل الصور (${loadedImages}/${images.length})...`, "active");

        if (loadedImages === images.length) {
            this.loadingState.isImagesLoaded = true;
            this.updateDetailItem(2, `جميع الصور محملة ✓ (${images.length})`, "completed");
            this.incrementProgress();
        }

        setTimeout(() => {
            if (!this.loadingState.isImagesLoaded && loadedImages < images.length) {
                console.warn(`لم يتم تحميل جميع الصور. محملة: ${loadedImages}/${images.length}`);
                this.loadingState.isImagesLoaded = true;
                this.updateDetailItem(2, `تم تحميل ${loadedImages}/${images.length} صورة`, "completed");
                this.incrementProgress();
            }
        }, 5000);
    }

    checkContentLoading() {
        this.updateDetailItem(3, "تحميل المحتوى النصي...", "active");

        const observer = new MutationObserver(() => {
            if (document.body && document.body.children.length > 0) {
                observer.disconnect();
                this.loadingState.isContentLoaded = true;
                this.updateDetailItem(3, "المحتوى النصي محمل ✓", "completed");
                this.incrementProgress();
                this.updateProgress(75, "جاري تجهيز الواجهة...");
            }
        });

        observer.observe(document.documentElement, {
            childList: true,
            subtree: true
        });

        setTimeout(() => {
            if (!this.loadingState.isContentLoaded) {
                this.loadingState.isContentLoaded = true;
                this.updateDetailItem(3, "المحتوى النصي محمل ✓", "completed");
                this.incrementProgress();
                this.updateProgress(75, "جاري تجهيز الواجهة...");
            }
        }, 3000);
    }

    checkPageInteractivity() {
        const checkReadyState = () => {
            if (document.readyState === 'complete') {
                this.handlePageReady();
            } else {
                window.addEventListener('load', () => {
                    setTimeout(() => {
                        this.handlePageReady();
                    }, 500);
                });
            }
        };

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                setTimeout(checkReadyState, 100);
            });
        } else {
            checkReadyState();
        }

        setTimeout(() => {
            if (!this.loadingState.isPageInteractive) {
                console.warn('تم الوصول إلى الحد الزمني للتحميل، جارٍ إكمال العملية...');
                this.handlePageReady();
            }
        }, 10000);
    }

    handlePageReady() {
        if (this.loadingState.isPageInteractive) return;

        this.loadingState.isPageInteractive = true;
        this.updateProgress(95, "جاري التهيئة النهائية...");

        setTimeout(() => {
            this.updateProgress(100, "جاهز للبدء!");

            setTimeout(() => {
                this.completeLoading();
            }, 800);
        }, 500);
    }

    incrementProgress() {
        this.loadingState.loadedResources++;
        const progress = 25 + (this.loadingState.loadedResources / this.loadingState.totalResources) * 65;
        this.updateProgress(Math.min(95, Math.round(progress)), this.getProgressMessage());
    }

    getProgressMessage() {
        const messages = [
            "جاري تحميل المحتوى...",
            "جاري معالجة البيانات...",
            "جاري تجهيز الواجهة...",
            "جاري تحميل الوسائط...",
            "جاري التهيئة النهائية..."
        ];

        const progress = parseInt(this.progressPercent.textContent) || 0;

        if (progress < 30) return messages[0];
        if (progress < 50) return messages[1];
        if (progress < 70) return messages[2];
        if (progress < 90) return messages[3];
        return messages[4];
    }

    updateProgress(percent, message) {
        if (this.progressFill) {
            this.progressFill.style.width = percent + '%';
        }

        if (this.progressPercent) {
            this.progressPercent.textContent = percent + '%';
        }

        if (message && this.progressText) {
            this.progressText.textContent = message;
        }

        if (percent === 25 || percent === 50 || percent === 75) {
            this.createProgressEffect();
        }

        console.log(`التقدم: ${percent}% - ${message}`);
    }

    updateDetailItem(index, text, status) {
        if (this.detailItems && this.detailItems[index]) {
            const item = this.detailItems[index];
            const span = item.querySelector('span');
            const icon = item.querySelector('i');

            if (span) span.textContent = text;

            item.classList.remove('active', 'completed');

            if (status) {
                item.classList.add(status);

                if (status === 'completed' && icon) {
                    icon.className = 'fas fa-check-circle';
                    icon.style.color = '#2ecc71';
                }
            }
        }
    }

    startTipsRotation() {
        this.tipsInterval = setInterval(() => {
            this.currentTip = (this.currentTip + 1) % this.loadingTips.length;
            this.updateTip(this.currentTip);
        }, 3000);
    }

    updateTip(index) {
        if (!this.tipText) return;

        this.tipText.style.opacity = '0';
        this.tipText.style.transform = 'translateY(10px)';

        setTimeout(() => {
            this.tipText.textContent = this.loadingTips[index];
            this.tipText.style.opacity = '1';
            this.tipText.style.transform = 'translateY(0)';

            if (this.tipDots) {
                this.tipDots.forEach((dot, i) => {
                    dot.classList.toggle('active', i === index);
                });
            }
        }, 300);
    }

    createProgressEffect() {
        if (!this.progressBar) return;

        const effect = document.createElement('div');
        effect.className = 'progress-effect';
        effect.style.cssText = `
            position: absolute;
            top: 50%;
            right: 50%;
            width: 100%;
            height: 100%;
            background: radial-gradient(circle, rgba(74, 111, 255, 0.1) 0%, transparent 70%);
            transform: translate(50%, -50%);
            animation: progressPulse 0.6s ease-out;
            pointer-events: none;
            z-index: 1;
        `;

        const progressBar = document.querySelector('.progress-bar');
        if (progressBar) {
            progressBar.appendChild(effect);

            setTimeout(() => {
                effect.remove();
            }, 600);
        }
    }

    setupEventListeners() {
        const sidebarCloseBtn = document.getElementById('sidebarCloseBtn');
        if (sidebarCloseBtn) {
            sidebarCloseBtn.addEventListener('click', () => {
                document.querySelector('.sidebar').classList.remove('active');
            });
        }

        document.querySelectorAll('.sidebar-nav .nav-item').forEach(item => {
            item.addEventListener('click', () => {
                if (window.innerWidth <= 992) {
                    document.querySelector('.sidebar').classList.remove('active');
                }
            });
        });

        const style = document.createElement('style');
        style.textContent = `
            @keyframes progressPulse {
                0% { transform: translate(50%, -50%) scale(0.8); opacity: 1; }
                100% { transform: translate(50%, -50%) scale(1.5); opacity: 0; }
            }
        `;
        document.head.appendChild(style);

        window.addEventListener('error', (e) => {
            console.warn('حدث خطأ أثناء التحميل:', e.message);
            this.forceContinueIfStuck();
        });
    }

    forceContinueIfStuck() {
        setTimeout(() => {
            const currentProgress = parseInt(this.progressPercent.textContent) || 0;
            if (currentProgress < 100 && currentProgress > 10) {
                console.log('جارٍ تجاوز المشكلات والمتابعة...');
                const newProgress = Math.min(100, currentProgress + 10);
                this.updateProgress(newProgress, "جارٍ تجاوز المشكلات...");
            }
        }, 3000);
    }

    completeLoading() {
        console.log('اكتمل التحميل، جارٍ إظهار المحتوى...');

        if (this.tipsInterval) {
            clearInterval(this.tipsInterval);
        }

        document.body.classList.add('page-ready');

        setTimeout(() => {
            if (this.loadingScreen) {
                this.loadingScreen.style.display = 'none';
            }

            if (this.mainContent) {
                this.mainContent.style.opacity = '1';
                this.mainContent.style.visibility = 'visible';
                this.mainContent.style.display = 'block';
            }

            this.initPageEffects();
            this.dispatchLoadingComplete();

            console.log('تم تحميل الصفحة بنجاح!');
        }, 800);
    }

    dispatchLoadingComplete() {
        const event = new CustomEvent('pageLoaded', {
            detail: {
                loadTime: performance.now(),
                resourcesLoaded: this.loadingState.loadedResources,
                totalResources: this.loadingState.totalResources
            }
        });
        document.dispatchEvent(event);
    }

    initPageEffects() {
        this.initScrollAnimations();
        this.initMobileMenu();
        this.initButtonEffects();
        this.initParallaxEffects();

        const heroSection = document.querySelector('.hero');
        if (heroSection) {
            setTimeout(() => {
                heroSection.classList.add('visible');
            }, 300);
        }

        this.initNumberAnimations();
        this.initCardEffects();
        this.initButtonClickEffects();
    }

    initScrollAnimations() {
        const fadeElements = document.querySelectorAll('.fade-in');

        function checkVisibility() {
            fadeElements.forEach(element => {
                const elementTop = element.getBoundingClientRect().top;
                const elementBottom = element.getBoundingClientRect().bottom;
                const windowHeight = window.innerHeight;

                if (elementTop < windowHeight * 0.85 && elementBottom > 0) {
                    element.classList.add('visible');
                }
            });
        }

        window.addEventListener('load', checkVisibility);
        window.addEventListener('scroll', checkVisibility);

        setTimeout(checkVisibility, 100);
    }

    initMobileMenu() {
        const hamburgerBtn = document.querySelector('.hamburger-menu');
        const mobileMenu = document.querySelector('.mobile-menu');
        const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

        if (!hamburgerBtn || !mobileMenu) return;

        function toggleMobileMenu() {
            hamburgerBtn.classList.toggle('active');
            mobileMenu.classList.toggle('active');

            if (mobileMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
                mobileNavLinks.forEach((link, index) => {
                    link.style.animationDelay = `${index * 0.1}s`;
                    link.classList.add('animate-in');
                });
            } else {
                document.body.style.overflow = '';
                mobileNavLinks.forEach(link => {
                    link.classList.remove('animate-in');
                });
            }
        }

        function closeMobileMenu() {
            hamburgerBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
            mobileNavLinks.forEach(link => {
                link.classList.remove('animate-in');
            });
        }

        hamburgerBtn.addEventListener('click', toggleMobileMenu);

        mobileNavLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });

        document.addEventListener('click', function(event) {
            const isClickInsideMenu = mobileMenu.contains(event.target);
            const isClickOnHamburger = hamburgerBtn.contains(event.target);
            const isClickOnLogo = document.querySelector('.logo')?.contains(event.target);
            const isClickOnMobileLogin = document.querySelector('.btn-login-mobile')?.contains(event.target);

            if (!isClickInsideMenu && !isClickOnHamburger && !isClickOnLogo && !isClickOnMobileLogin && mobileMenu.classList.contains('active')) {
                closeMobileMenu();
            }
        });

        window.addEventListener('resize', function() {
            if (window.innerWidth > 780 && mobileMenu.classList.contains('active')) {
                closeMobileMenu();
            }
        });
    }

    initButtonEffects() {
        const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-login');

        buttons.forEach(button => {
            button.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-3px)';
            });

            button.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });
    }

    initParallaxEffects() {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.hero-image, .about-image');

            parallaxElements.forEach(element => {
                const speed = 0.3;
                const yPos = -(scrolled * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    }

    initNumberAnimations() {
        const statNumbers = document.querySelectorAll('.stat-number');

        statNumbers.forEach(stat => {
            const originalText = stat.textContent;
            stat.textContent = '0';

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.animateNumber(stat, originalText);
                        observer.unobserve(entry.target);
                    }
                });
            });

            observer.observe(stat);
        });
    }

    animateNumber(element, target) {
        const targetNum = parseInt(target.replace(/[^0-9]/g, ''));
        const suffix = target.replace(/[0-9]/g, '');
        let current = 0;
        const increment = targetNum / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= targetNum) {
                current = targetNum;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current) + suffix;
        }, 30);
    }

    initCardEffects() {
        const cards = document.querySelectorAll('.feature-card, .step, .text-section');
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px)';
            });

            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });
    }

    initButtonClickEffects() {
        const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-login, .btn-login-mobile');

        buttons.forEach(button => {
            button.addEventListener('click', function(e) {
                const wave = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;

                wave.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    background: rgba(255, 255, 255, 0.4);
                    border-radius: 50%;
                    top: ${y}px;
                    left: ${x}px;
                    transform: scale(0);
                    animation: wave 0.6s linear;
                    pointer-events: none;
                `;

                this.appendChild(wave);

                setTimeout(() => {
                    wave.remove();
                }, 600);
            });
        });

        const style = document.createElement('style');
        style.textContent = `
            @keyframes wave {
                to {
                    transform: scale(2);
                    opacity: 0;
                }
            }
            
            @keyframes slideIn {
                from {
                    opacity: 0;
                    transform: translateX(20px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
            
            .animate-in {
                animation: slideIn 0.3s ease forwards;
            }
        `;
        document.head.appendChild(style);
    }
}

function initializePage() {
    console.log('تهيئة الصفحة...');

    if (!('querySelector' in document) || !('addEventListener' in window)) {
        console.error('المتصفح لا يدعم الميزات المطلوبة');
        const loadingScreen = document.getElementById('loadingScreen');
        const mainContent = document.getElementById('mainContent');

        if (loadingScreen) loadingScreen.style.display = 'none';
        if (mainContent) {
            mainContent.style.opacity = '1';
            mainContent.style.visibility = 'visible';
            mainContent.style.display = 'block';
        }
        return;
    }

    try {
        const loadingSystem = new RealLoadingSystem();
        loadingSystem.initialize();

        window.addEventListener('error', function(e) {
            console.error('حدث خطأ عام:', e.message);

            const loadingScreen = document.getElementById('loadingScreen');
            const mainContent = document.getElementById('mainContent');

            if (loadingScreen && mainContent) {
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                    mainContent.style.opacity = '1';
                    mainContent.style.visibility = 'visible';
                    mainContent.style.display = 'block';
                    console.log('تم تجاوز الخطأ وإظهار المحتوى');
                }, 1000);
            }
        });

    } catch (error) {
        console.error('فشل في تهيئة نظام التحميل:', error);

        setTimeout(() => {
            const loadingScreen = document.getElementById('loadingScreen');
            const mainContent = document.getElementById('mainContent');

            if (loadingScreen) loadingScreen.style.display = 'none';
            if (mainContent) {
                mainContent.style.opacity = '1';
                mainContent.style.visibility = 'visible';
                mainContent.style.display = 'block';
            }
            console.log('تم تطبيق خطة الطوارئ وإظهار المحتوى');
        }, 3000);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializePage);
} else {
    initializePage();
}

window.addEventListener('load', function() {
    setTimeout(function() {
        const loadingScreen = document.getElementById('loadingScreen');
        const mainContent = document.getElementById('mainContent');

        if (loadingScreen && loadingScreen.style.display !== 'none') {
            console.log('تم الوصول إلى الحد الزمني النهائي، إظهار المحتوى...');
            loadingScreen.style.display = 'none';

            if (mainContent) {
                mainContent.style.opacity = '1';
                mainContent.style.visibility = 'visible';
                mainContent.style.display = 'block';
            }
        }
    }, 12000);
});

const loadingScreen = document.getElementById('loadingScreen');
if (!document.getElementById('loadingSpinner')) {
    const spinner = document.createElement('div');
    spinner.id = 'loadingSpinner';
    spinner.className = 'loading-spinner';
    loadingScreen.appendChild(spinner);
}