/**
 * student.js - المنطق الرئيسي لصفحة الطالب
 */
// في بداية الكلاس ModernStudentDashboard
class ModernStudentDashboard {
    constructor() {
        this.currentPage = 'dashboard';
        this.userData = null;
        this.experimentalData = this.generateExperimentalData();
        this.currentVideoId = null;
        this.currentVideoPrice = 0;
        this.videoPlayer = null;
        this.screenProtectionEnabled = false;
        this.videoWatchTimer = null;
        this.protectionEvents = {};
        this.drmEnabled = true; // تفعيل DRM
        this.forensicWatermark = true; // العلامة المائية الدلالية
        this.customPlayer = true; // مشغل مخصص
        this.init();
            this.userPoints = 100;
    this.watchedVideosCount = 38;
    this.purchasedVideosCount = 8;
    this.userAvatar = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80";
    this.userRank = 100;
    }






    
 generateDemoStats() {
    return {
        totalViews: this.watchedVideosCount, // من المتغير
        totalPoints: this.userPoints, // من المتغير
        purchasedVideos: this.purchasedVideosCount, // من المتغير
        rank: this.userRank // من المتغير
    };
}
    // إنشاء بيانات تجريبية
    generateExperimentalData() {
        return {
     // استبدل مصفوفة الفيديوهات الحالية بهذه الفيديوهات التجريبية:
videos: [
    {
        id: 1,
        title: "الدرس الأول: مقدمة في التفاضل",
        description: "شرح مفاهيم التفاضل الأساسية مع أمثلة تطبيقية",
        thumbnail_url: "https://picsum.photos/seed/math1/400/225",
        video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        duration: 634, // 10:34 دقيقة
        grade: "first_secondary",
        price_type: "free",
        price: 0,
        views_count: 245,
        likes: 120,
        upload_date: "2024-01-15",
        is_purchased: true,
        teacher: "محمد فواد",
        category: "رياضيات"
    },
    {
        id: 2,
        title: "الدرس الثاني: قوانين التفاضل",
        description: "شرح تفصيلي لقوانين التفاضل مع تمارين عملية",
        thumbnail_url: "https://picsum.photos/seed/math2/400/225",
        video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        duration: 653, // 10:53 دقيقة
        grade: "first_secondary",
        price_type: "paid",
        price: 50,
        views_count: 180,
        likes: 95,
        upload_date: "2024-01-20",
        is_purchased: false,
        teacher: "محمد فواد",
        category: "رياضيات"
    },
    {
        id: 3,
        title: "الدرس الثالث: التكامل المحدد",
        description: "شرح مفهوم التكامل المحدد وتطبيقاته",
        thumbnail_url: "https://picsum.photos/seed/math3/400/225",
        video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        duration: 609, // 10:09 دقيقة
        grade: "second_secondary",
        price_type: "paid",
        price: 75,
        views_count: 156,
        likes: 80,
        upload_date: "2024-01-25",
        is_purchased: true,
        teacher: "محمد فواد",
        category: "رياضيات"
    },
    {
        id: 4,
        title: "الدرس الرابع: الهندسة الفراغية",
        description: "مقدمة في الهندسة الفراغية والأشكال ثلاثية الأبعاد",
        thumbnail_url: "https://picsum.photos/seed/geo1/400/225",
        video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
        duration: 615, // 10:15 دقيقة
        grade: "third_secondary",
        price_type: "free",
        price: 0,
        views_count: 312,
        likes: 145,
        upload_date: "2024-02-01",
        is_purchased: false,
        teacher: "محمد فواد",
        category: "هندسة"
    },
    {
        id: 5,
        title: "الدرس الخامس: علم الجبر المتقدم",
        description: "شرح المعادلات الجبرية ذات الدرجة الثانية والثالثة",
        thumbnail_url: "https://picsum.photos/seed/algebra1/400/225",
        video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
        duration: 592, // 9:52 دقيقة
        grade: "second_secondary",
        price_type: "free",
        price: 0,
        views_count: 198,
        likes: 87,
        upload_date: "2024-02-10",
        is_purchased: true,
        teacher: "أحمد السيد",
        category: "رياضيات"
    },
    {
        id: 6,
        title: "الدرس السادس: التفاضل والتكامل",
        description: "التطبيقات العملية للتفاضل والتكامل في الحياة اليومية",
        thumbnail_url: "https://picsum.photos/seed/calc1/400/225",
        video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
        duration: 720, // 12:00 دقيقة
        grade: "third_secondary",
        price_type: "paid",
        price: 100,
        views_count: 167,
        likes: 92,
        upload_date: "2024-02-15",
        is_purchased: false,
        teacher: "محمد فواد",
        category: "رياضيات"
    },
    {
        id: 7,
        title: "الدرس السابع: الإحصاء والاحتمالات",
        description: "مقدمة شاملة للإحصاء وتطبيقات الاحتمالات",
        thumbnail_url: "https://picsum.photos/seed/stats1/400/225",
        video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
        duration: 545, // 9:05 دقيقة
        grade: "first_secondary",
        price_type: "free",
        price: 0,
        views_count: 225,
        likes: 110,
        upload_date: "2024-02-20",
        is_purchased: true,
        teacher: "سارة محمد",
        category: "رياضيات"
    },
    {
        id: 8,
        title: "الدرس الثامن: الهندسة التحليلية",
        description: "دراسة الأشكال الهندسية باستخدام الإحداثيات",
        thumbnail_url: "https://picsum.photos/seed/geo2/400/225",
        video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
        duration: 888, // 14:48 دقيقة
        grade: "second_secondary",
        price_type: "paid",
        price: 60,
        views_count: 143,
        likes: 78,
        upload_date: "2024-02-25",
        is_purchased: false,
        teacher: "محمد فواد",
        category: "هندسة"
    },
    {
        id: 9,
        title: "الدرس التاسع: المثلثات المتطابقة",
        description: "شرح حالات تطابق المثلثات مع أمثلة عملية",
        thumbnail_url: "https://picsum.photos/seed/triangles/400/225",
        video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
        duration: 480, // 8:00 دقيقة
        grade: "first_secondary",
        price_type: "free",
        price: 0,
        views_count: 189,
        likes: 95,
        upload_date: "2024-03-01",
        is_purchased: true,
        teacher: "أحمد السيد",
        category: "هندسة"
    },
    {
        id: 10,
        title: "الدرس العاشر: المتجهات في الفراغ",
        description: "دراسة المتجهات وتطبيقاتها في الهندسة الفراغية",
        thumbnail_url: "https://picsum.photos/seed/vectors/400/225",
        video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
        duration: 888, // 14:48 دقيقة
        grade: "third_secondary",
        price_type: "paid",
        price: 120,
        views_count: 112,
        likes: 65,
        upload_date: "2024-03-05",
        is_purchased: false,
        teacher: "محمد فواد",
        category: "رياضيات"
    }
],
     leaderboard: [
    { id: 1, full_name: "أحمد محمد", grade: "first_secondary", points: 1250, videos_watched: 45, videos_purchased: 12 },
    { id: 2, full_name: "سارة علي", grade: "second_secondary", points: 1180, videos_watched: 42, videos_purchased: 10 },
    { id: 3, full_name: "محمد أحمد", grade: "first_secondary", points: 980, videos_watched: 38, videos_purchased: 8 },
    { id: 4, full_name: "فاطمة حسن", grade: "third_secondary", points: 920, videos_watched: 35, videos_purchased: 9 },
    { id: 5, full_name: "علي محمود", grade: "second_secondary", points: 890, videos_watched: 32, videos_purchased: 7 },
    { id: 6, full_name: "مريم عبدالله", grade: "first_secondary", points: 850, videos_watched: 30, videos_purchased: 6 },
    { id: 7, full_name: "خالد سعيد", grade: "third_secondary", points: 810, videos_watched: 28, videos_purchased: 8 },
    { id: 8, full_name: "نورة راشد", grade: "second_secondary", points: 780, videos_watched: 27, videos_purchased: 5 },
    { id: 9, full_name: "عمر كمال", grade: "first_secondary", points: 750, videos_watched: 25, videos_purchased: 6 },
    { id: 10, full_name: "هدى وليد", grade: "third_secondary", points: 720, videos_watched: 24, videos_purchased: 4 }
],
            achievements: [
                { id: 1, title: "المشاهد النشط", description: "شاهد 10 حصص", icon: "fas fa-eye", progress: 100, required: 10, unlocked: true },
                { id: 2, title: "المتعلم المتميز", description: "أكمل 5 حصص مدفوعة", icon: "fas fa-graduation-cap", progress: 60, required: 5, unlocked: false },
                { id: 3, title: "جامع النقاط", description: "احصل على 500 نقطة", icon: "fas fa-star", progress: 100, required: 500, unlocked: true }
            ],
            notifications: [
                { id: 1, title: "حصص جديدة متاحة", message: "تم إضافة 3 حصص جديدة في الرياضيات", type: "info", time: "منذ ساعة", read: false },
                { id: 2, title: "تهانينا! لقد ربحت 50 نقطة", message: "لقد كسبت 50 نقطة لمشاهدتك 5 حصص هذا الأسبوع", type: "success", time: "منذ يومين", read: false },
                { id: 3, title: "تذكير: حصة قادمة", message: "حصة الهندسة الفراغية تبدأ غداً الساعة 4 مساءً", type: "warning", time: "منذ 3 أيام", read: true },
                
            ]
        };
    }
 
     enableScreenProtection() {
        // 1. منع التقاط الشاشة باستخدام CSS
        const videoContainer = document.querySelector('.video-player-container');
        if (videoContainer) {
            // CSS لمنع التقاط الشاشة
            const antiCaptureStyle = document.createElement('style');
            antiCaptureStyle.textContent = `
                .video-player-container {
                    -webkit-user-select: none;
                    -moz-user-select: none;
                    -ms-user-select: none;
                    user-select: none;
                }
                
                .video-player-container video {
                    -webkit-touch-callout: none;
                    -webkit-user-drag: none;
                    -khtml-user-drag: none;
                    -moz-user-drag: none;
                    -o-user-drag: none;
                    user-drag: none;
                }
                
                /* حجب محتوى الشاشة عند اكتشاف التسجيل */
                .anti-capture-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.9);
                    z-index: 99999;
                    display: none;
                    justify-content: center;
                    align-items: center;
                    color: white;
                    font-size: 1.5rem;
                    text-align: center;
                    padding: 20px;
                }
            `;
            document.head.appendChild(antiCaptureStyle);
            
            // إضافة طبقة حماية
            if (!document.querySelector('.anti-capture-overlay')) {
                const overlay = document.createElement('div');
                overlay.className = 'anti-capture-overlay';
                overlay.innerHTML = `
                    <div>
                        <i class="fas fa-shield-alt" style="font-size: 3rem; margin-bottom: 20px;"></i>
                        <h3>التسجيل غير مسموح</h3>
                        <p>تم اكتشاف محاولة تسجيل الشاشة</p>
                        <small>للمتابعة، يرجى إيقاف أي برنامج تسجيل</small>
                    </div>
                `;
                videoContainer.appendChild(overlay);
            }
        }
        
        // 2. كشف محاولات مشاركة الشاشة
        this.detectScreenSharing();
        
        // 3. تشويش الفيديو عند التبديل بين النوافذ
        this.blurOnWindowSwitch();
    }
    
    // كشف محاولات مشاركة الشاشة
    detectScreenSharing() {
        // كشف إذا كان المستخدم يحاول مشاركة الشاشة
        if (navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) {
            const originalGetDisplayMedia = navigator.mediaDevices.getDisplayMedia;
            
            navigator.mediaDevices.getDisplayMedia = async function(constraints) {
                console.warn('تم اكتشاف محاولة مشاركة الشاشة');
                
                // عرض رسالة تحذير
                const overlay = document.querySelector('.anti-capture-overlay');
                if (overlay) {
                    overlay.style.display = 'flex';
                    overlay.innerHTML = `
                        <div>
                            <i class="fas fa-ban" style="font-size: 3rem; color: #ff6b6b; margin-bottom: 20px;"></i>
                            <h3 style="color: #ff6b6b;">مشاركة الشاشة غير مسموحة</h3>
                            <p>لا يمكن مشاركة هذا الفيديو بسبب حقوق الملكية</p>
                            <button onclick="this.parentElement.parentElement.style.display='none'" 
                                    style="margin-top: 20px; padding: 10px 20px; background: #ff6b6b; color: white; border: none; border-radius: 5px; cursor: pointer;">
                                فهمت
                            </button>
                        </div>
                    `;
                }
                
                throw new Error('Screen sharing is not allowed for protected content');
            };
        }
        
        // كشف تغييرات حالة النافذة
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                // المستخدم غير نشط أو انتقل لنافذة أخرى
                this.showProtectionOverlay();
            }
        });
        
        // كشف تغيير تبويب المتصفح
        window.addEventListener('blur', () => {
            this.showProtectionOverlay();
        });
        
        window.addEventListener('focus', () => {
            this.hideProtectionOverlay();
        });
    }
    
    // تشويش الفيديو عند التبديل بين النوافذ
    blurOnWindowSwitch() {
        let blurTimeout;
        
        window.addEventListener('blur', () => {
            blurTimeout = setTimeout(() => {
                const videoElement = document.querySelector('.video-player-container video');
                if (videoElement) {
                    videoElement.style.filter = 'blur(20px)';
                    videoElement.style.transition = 'filter 0.3s';
                }
                this.showProtectionOverlay();
            }, 100); // تأخير 100ms
        });
        
        window.addEventListener('focus', () => {
            if (blurTimeout) clearTimeout(blurTimeout);
            const videoElement = document.querySelector('.video-player-container video');
            if (videoElement) {
                videoElement.style.filter = 'none';
            }
            this.hideProtectionOverlay();
        });
    }
    
    // عرض طبقة الحماية
    showProtectionOverlay() {
        const overlay = document.querySelector('.anti-capture-overlay');
        if (overlay) {
            overlay.style.display = 'flex';
            overlay.innerHTML = `
                <div>
                    <i class="fas fa-eye-slash" style="font-size: 3rem; margin-bottom: 20px;"></i>
                    <h3>تم إيقاف الفيديو مؤقتاً</h3>
                    <p>للمتابعة، يرجى العودة للنافذة الحالية</p>
                </div>
            `;
        }
        
        // إيقاف الفيديو مؤقتاً
        const player = videojs.getPlayers()['videoPlayerInstance'];
        if (player && !player.paused()) {
            player.pause();
        }
    }
    
    // إخفاء طبقة الحماية
    hideProtectionOverlay() {
        const overlay = document.querySelector('.anti-capture-overlay');
        if (overlay) {
            overlay.style.display = 'none';
        }
    }
    
    // منع التقاط الشاشة من خلال HTML5 Video API
    preventScreenCapture(player) {
        if (!player) return;
        
        // منع النسخ عبر سياق القائمة
        const videoElement = player.el();
        videoElement.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            this.showAlert('غير مسموح بنسخ الفيديو', 'warning');
            return false;
        });
        
        // منع اختصارات لوحة المفاتيح للتصوير
        document.addEventListener('keydown', (e) => {
            // اختصارات Print Screen و Windows + Shift + S
            if (e.key === 'PrintScreen' || 
                (e.key === 's' && e.shiftKey && (e.metaKey || e.ctrlKey))) {
                e.preventDefault();
                this.showAlert('التصوير غير مسموح أثناء العرض', 'warning');
            }
        });
        
        // تشويش الفيديو عند تغيير الحجم (لتفادي التقاط أجزاء من الشاشة)
        let resizeTimer;
        window.addEventListener('resize', () => {
            const videoElement = document.querySelector('.video-player-container video');
            if (videoElement) {
                videoElement.style.filter = 'blur(10px)';
                
                if (resizeTimer) clearTimeout(resizeTimer);
                resizeTimer = setTimeout(() => {
                    videoElement.style.filter = 'none';
                }, 500);
            }
        });
    }
    
    // إغلاق نافذة الفيديو مع تنظيف الحماية

    async init() {
        this.showLoadingScreen();
        await this.simulateLoading();
        this.loadUserData();
        this.setupEventListeners();
        this.loadPage('dashboard');
        this.updateUserInterface();
        this.hideLoadingScreen();
        this.initAvatarUpload();
        this.checkResponsive();
    }

    showLoadingScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        if (!loadingScreen) return;
        
        loadingScreen.classList.remove('hidden');
        
        let progress = 0;
        const progressFill = document.getElementById('progressFill');
        const progressPercent = document.getElementById('progressPercent');
        const loadingDetails = document.getElementById('loadingDetails');
        const tipText = document.getElementById('tipText');
        
        const tips = [
            "يمكنك استخدام الأكواد لفتح الحصص المدفوعة مجاناً",
            "شاهد حصة يومياً لتحصل على نقاط إضافية",
            "شارك الحصص مع أصدقائك لتحصل على مكافآت",
            "أكمل جميع إنجازاتك لترتفع مستوى حسابك"
        ];
        
        const details = [
            { icon: 'fas fa-user', text: 'جاري تحميل بيانات الملف الشخصي...' },
            { icon: 'fas fa-video', text: 'جاري تحميل الحصص المتاحة...' },
            { icon: 'fas fa-chart-line', text: 'جاري تحميل الإحصائيات...' },
            { icon: 'fas fa-trophy', text: 'جاري تحميل نظام النقاط...' }
        ];
        
        if (loadingDetails) {
            loadingDetails.innerHTML = details.map((detail, index) => `
                <div class="detail-item ${index === 0 ? 'active' : ''}" id="detail-${index}">
                    <i class="${detail.icon}"></i>
                    <span>${detail.text}</span>
                </div>
            `).join('');
        }
        
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress > 100) progress = 100;
            
            if (progressFill) progressFill.style.width = `${progress}%`;
            if (progressPercent) progressPercent.textContent = `${Math.round(progress)}%`;
            
            if (tipText && progress % 25 === 0) {
                const tipIndex = Math.floor(progress / 25) % tips.length;
                tipText.textContent = tips[tipIndex];
                
                const dots = document.querySelectorAll('.tip-dot');
                dots.forEach((dot, i) => {
                    dot.classList.toggle('active', i === tipIndex);
                });
            }
            
            const detailIndex = Math.floor(progress / 25);
            if (loadingDetails && detailIndex < details.length) {
                document.querySelectorAll('.detail-item').forEach((item, i) => {
                    item.classList.toggle('active', i === detailIndex);
                });
            }
            
            if (progress >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    this.hideLoadingScreen();
                }, 500);
            }
        }, 200);
    }

    async simulateLoading() {
        return new Promise(resolve => {
            setTimeout(resolve, 1500);
        });
    }

    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
        }
    }

loadUserData() {
    this.userData = {
        id: 3,
        full_name: "محمد أحمد",
        email: "mohamed@example.com",
        phone: "01234567890",
        grade: "first_secondary",
        points: this.userPoints, // من المتغير
        videos_watched: this.watchedVideosCount, // من المتغير
        videos_purchased: this.purchasedVideosCount, // من المتغير
        avatar_url: this.userAvatar, // من المتغير
        rank: this.userRank, // من المتغير
        level: 1,
        level_progress: 1,
        join_date: "2024-01-01",
        last_login: "2024-03-15",
        subscription: "active",
        achievements: [1, 3]
    };
}
 
    setupEventListeners() {
        // تنقل الشريط الجانبي
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const page = item.getAttribute('data-page');
                if (page) {
                    this.loadPage(page);
                    this.setActiveNav(item);
                    this.closeSidebarMobile();
                }
            });
        });

        // تنقل الجوال
        document.querySelectorAll('.mobile-nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const page = item.getAttribute('data-page');
                if (page) {
                    this.loadPage(page);
                    this.setActiveMobileNav(item);
                    this.closeSidebarMobile();
                }
            });
        });

        // زر القائمة المتحركة
        const menuToggle = document.getElementById('menuToggle');
        if (menuToggle) {
            menuToggle.addEventListener('click', () => {
                this.toggleSidebar();
            });
        }

        // زر إغلاق الشريط الجانبي
        const sidebarCloseBtn = document.getElementById('sidebarCloseBtn');
        if (sidebarCloseBtn) {
            sidebarCloseBtn.addEventListener('click', () => {
                this.closeSidebar();
            });
        }

        // زر الإشعارات
        const notificationsBtn = document.getElementById('notificationsBtn');
        if (notificationsBtn) {
            notificationsBtn.addEventListener('click', () => {
                this.showNotificationsModal();
            });
        }

        // إغلاق النماذج المنبثقة
        document.getElementById('closeVideoModal')?.addEventListener('click', () => this.closeVideoModal());
        document.getElementById('closeNotifications')?.addEventListener('click', () => this.closeModal('notificationsModal'));
        document.getElementById('cancelCode')?.addEventListener('click', () => this.closeModal('codeModal'));
        document.getElementById('cancelPurchase')?.addEventListener('click', () => this.closeModal('confirmModal'));

        // إدخال الكود
        document.getElementById('submitCode')?.addEventListener('click', () => this.submitCode());

        // تأكيد الشراء
        document.getElementById('confirmPurchase')?.addEventListener('click', () => this.confirmPurchase());

        // تغيير حجم الشاشة
        window.addEventListener('resize', () => this.checkResponsive());

        // تسجيل الخروج
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.logout();
            });
        }

        // إغلاق النماذج بالنقر خارجها
        document.addEventListener('click', (e) => {
            const modals = ['avatarModal', 'videoModal', 'codeModal', 'notificationsModal', 'confirmModal'];
            modals.forEach(modalId => {
                const modal = document.getElementById(modalId);
                if (modal && e.target === modal) {
                    this.closeModal(modalId);
                }
            });
        });
    }

    initAvatarUpload() {
        const changeAvatarBtn = document.getElementById('changeAvatarBtn');
        const selectAvatarBtn = document.getElementById('selectAvatarBtn');
        const saveAvatarBtn = document.getElementById('saveAvatarBtn');
        const cancelAvatarBtn = document.getElementById('cancelAvatarBtn');
        const closeAvatarModal = document.getElementById('closeAvatarModal');
        const avatarInput = document.getElementById('avatarInput');
        const avatarPreview = document.getElementById('avatarPreview');

        if (changeAvatarBtn) {
            changeAvatarBtn.addEventListener('click', () => {
                this.showModal('avatarModal');
            });
        }

        if (selectAvatarBtn) {
            selectAvatarBtn.addEventListener('click', () => {
                if (avatarInput) avatarInput.click();
            });
        }

        if (avatarInput && avatarPreview) {
            avatarInput.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    if (file.size > 2 * 1024 * 1024) {
                        this.showAlert('حجم الصورة كبير جداً. الحد الأقصى هو 2MB.', 'error');
                        return;
                    }

                    if (!file.type.match('image/jpeg') && !file.type.match('image/png') && !file.type.match('image/gif')) {
                        this.showAlert('الصيغة غير مدعومة. يرجى اختيار صورة بصيغة JPG أو PNG أو GIF.', 'error');
                        return;
                    }

                    const reader = new FileReader();
                    reader.onload = (e) => {
                        avatarPreview.src = e.target.result;
                    };
                    reader.readAsDataURL(file);
                }
            });
        }

        if (saveAvatarBtn) {
            saveAvatarBtn.addEventListener('click', () => {
                const newAvatarSrc = avatarPreview.src;
                const userAvatar = document.getElementById('userAvatar');
                
                if (userAvatar) userAvatar.src = newAvatarSrc;
                this.userData.avatar_url = newAvatarSrc;
                this.closeModal('avatarModal');
                this.showAlert('تم تحديث الصورة الشخصية بنجاح!', 'success');
            });
        }

        if (cancelAvatarBtn) {
            cancelAvatarBtn.addEventListener('click', () => {
                this.closeModal('avatarModal');
            });
        }

        if (closeAvatarModal) {
            closeAvatarModal.addEventListener('click', () => {
                this.closeModal('avatarModal');
            });
        }
    }

    toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        sidebar?.classList.toggle('active');
    }

    closeSidebar() {
        const sidebar = document.getElementById('sidebar');
        sidebar?.classList.remove('active');
    }

    closeSidebarMobile() {
        if (window.innerWidth <= 992) {
            this.closeSidebar();
        }
    }

    async loadPage(page) {
        this.currentPage = page;
        
        const pageTitle = document.getElementById('pageTitle');
        if (pageTitle) pageTitle.textContent = this.getPageTitle(page);
        
        const contentWrapper = document.getElementById('contentWrapper');
        if (!contentWrapper) return;
        
        contentWrapper.innerHTML = '<div class="initial-loading"><div class="loading-spinner-small"><div class="spinner-circle"></div><div class="spinner-circle"></div><div class="spinner-circle"></div></div><p>جاري تحميل البيانات...</p></div>';
        
        try {
            let html = '';
            
            switch(page) {
                case 'dashboard':
                    html = this.loadDashboard();
                    break;
                case 'profile':
                    html = this.loadProfile();
                    break;
                case 'available-videos':
                    html = this.loadAvailableVideos();
                    break;
                case 'purchased-videos':
                    html = this.loadPurchasedVideos();
                    break;
                case 'points':
                    html = this.loadPointsSystem();
                    break;
                case 'achievements':
                    html = this.loadAchievements();
                    break;
                default:
                    html = this.loadDashboard();
            }

            setTimeout(() => {
                contentWrapper.innerHTML = html;
                this.attachPageEvents(page);
                contentWrapper.classList.add('fade-in');
                setTimeout(() => {
                    contentWrapper.classList.remove('fade-in');
                }, 600);
            }, 300);
            
        } catch (error) {
            console.error(`فشل في تحميل الصفحة ${page}:`, error);
            this.showAlert('حدث خطأ في تحميل الصفحة', 'error');
        }
    }

    loadDashboard() {
const stats = this.generateDemoStats();
const userGrade = this.userData?.grade || 'first_secondary';

// الحصول على الفيديوهات الموصى بها
const getRecommendedVideos = () => {
    const allVideos = this.experimentalData.videos;
    
    // محاولة 1: فيديوهات مجانية أو مشتراة من نفس الصف
    let videos = allVideos.filter(v => 
        (v.is_purchased || v.price_type === 'free') && 
        v.grade === userGrade
    );
    
    // إذا لم نجد، محاولة 2: فيديوهات مجانية فقط من نفس الصف
    if (videos.length < 4) {
        const freeVideos = allVideos.filter(v => 
            v.price_type === 'free' && 
            v.grade === userGrade
        );
        videos = [...videos, ...freeVideos.filter(v => !videos.includes(v))];
    }
    
    // إذا لم نجد، محاولة 3: أي فيديوهات من نفس الصف
    if (videos.length < 4) {
        const gradeVideos = allVideos.filter(v => v.grade === userGrade);
        videos = [...videos, ...gradeVideos.filter(v => !videos.includes(v))];
    }
    
    // إذا لم نجد، محاولة 4: فيديوهات مجانية من أي صف
    if (videos.length < 4) {
        const freeAllVideos = allVideos.filter(v => v.price_type === 'free');
        videos = [...videos, ...freeAllVideos.filter(v => !videos.includes(v))];
    }
    
    // إذا لم نجد، نأخذ أي فيديوهات
    if (videos.length < 4) {
        const remainingVideos = allVideos.filter(v => !videos.includes(v));
        videos = [...videos, ...remainingVideos];
    }
    
    // إرجاع 4 فيديوهات عشوائية
    return videos
        .sort(() => Math.random() - 0.5)
        .slice(0, 4);
};

const recommendedVideos = getRecommendedVideos();
        
        return `
            <div class="dashboard-content">
                <div class="welcome-card card">
                    <div class="welcome-header">
                        <h2><i class="fas fa-graduation-cap"></i> مرحباً بعودتك، ${this.userData?.full_name || 'طالب'}</h2>
                        <p>استمر في رحلتك التعليمية مع المعلم محمد فواد</p>
                    </div>
                    
                    <div class="stats-grid">
                        <div class="stat-card">
                            <div class="stat-icon">
                                <i class="fas fa-video"></i>
                            </div>
                            <div class="stat-content">
                                <h3>${stats.totalViews || 0}</h3>
                                <p>فيديو تم مشاهدته</p>
                            </div>
                        </div>
                        
                        <div class="stat-card">
                            <div class="stat-icon">
                                <i class="fas fa-star"></i>
                            </div>
                            <div class="stat-content">
                                <h3>${stats.totalPoints || 0}</h3>
                                <p>نقطة مكتسبة</p>
                            </div>
                        </div>
                        
                        <div class="stat-card">
                            <div class="stat-icon">
                                <i class="fas fa-shopping-cart"></i>
                            </div>
                            <div class="stat-content">
                                <h3>${stats.purchasedVideos || 0}</h3>
                                <p>حصص مشتراة</p>
                            </div>
                        </div>
                        
                        <div class="stat-card">
                            <div class="stat-icon">
                                <i class="fas fa-trophy"></i>
                            </div>
                            <div class="stat-content">
                                <h3>${stats.rank || 'N/A'}</h3>
                                <p>التصنيف العام</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="row">
                    <div class="col-md-8">
                        <div class="card">
                            <div class="card-title">
                                <i class="fas fa-fire"></i>
                                <span>الحصص الموصى بها</span>
                            </div>
                            <div class="videos-grid">
                                ${recommendedVideos.map(video => this.createVideoCard(video)).join('')}
                            </div>
                        </div>
                    </div>
                    
                    <div class="col-md-4">
                        <div class="card">
                            <div class="card-title">
                                <i class="fas fa-bullhorn"></i>
                                <span>آخر الإشعارات</span>
                            </div>
                            <div class="recent-notifications">
                                ${this.getRecentNotifications()}
                            </div>
                        </div>
                        
                        <div class="card">
                            <div class="card-title">
                                <i class="fas fa-medal"></i>
                                <span>آخر الإنجازات</span>
                            </div>
                            <div class="recent-achievements">
                                ${this.getRecentAchievements()}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }



    getRecentNotifications() {
        const recentNotifications = this.experimentalData.notifications.slice(0, 2);
        
        return recentNotifications.map(notification => `
            <div class="notification-item ${notification.read ? '' : 'unread'}">
                <div class="notification-icon ${notification.type}">
                    <i class="fas fa-${this.getNotificationIcon(notification.type)}"></i>
                </div>
                <div class="notification-content">
                    <div class="notification-title">${notification.title}</div>
                    <div class="notification-message">${notification.message}</div>
                    <div class="notification-time">${notification.time}</div>
                </div>
            </div>
        `).join('');
    }

    getRecentAchievements() {
        const recentAchievements = this.experimentalData.achievements.filter(a => a.unlocked).slice(0, 2);
        
        if (recentAchievements.length === 0) {
            return '<div class="empty-state"><p>لا توجد إنجازات بعد</p></div>';
        }
        
        return recentAchievements.map(achievement => `
            <div class="achievement-item-small">
                <div class="achievement-icon-small">
                    <i class="${achievement.icon}"></i>
                </div>
                <div class="achievement-info-small">
                    <h5>${achievement.title}</h5>
                    <p>${achievement.description}</p>
                </div>
            </div>
        `).join('');
    }

    getNotificationIcon(type) {
        const icons = {
            info: 'info-circle',
            success: 'check-circle',
            warning: 'exclamation-triangle',
            danger: 'exclamation-circle'
        };
        return icons[type] || 'bell';
    }

loadAvailableVideos() {
    const videos = this.experimentalData.videos;
    const userGrade = this.userData?.grade || 'first_secondary';
    const userGradeName = this.getGradeName(userGrade);
    
    if (!videos || videos.length === 0) {
        return `
            <div class="empty-state">
                <i class="fas fa-video-slash"></i>
                <h3>لا توجد حصص متاحة حالياً</h3>
                <p>سيتم إضافة حصص جديدة قريباً</p>
            </div>
        `;
    }

    // تصفية الفيديوهات حسب صف الطالب - هذا هو التغيير الرئيسي
    const filteredVideos = videos.filter(video => video.grade === userGrade);

    return `
        <div class="videos-section">
            <div class="filter-bar">
                <div class="user-grade-badge">
                    <i class="fas fa-graduation-cap"></i>
                    <span> ${userGradeName}</span>
                </div>
                
                <select id="typeFilter" class="form-select">
                    <option value="all">جميع الأنواع</option>
                    <option value="free">مجاني</option>
                    <option value="paid">مدفوع</option>
                </select>
                
                <!-- إضافة فلتر للصف الدراسي -->

                
                <div class="search-container">
                    <input type="text" id="searchInput" class="search-input" placeholder="ابحث عن حصة...">
                </div>
            </div>
            
            <div class="videos-grid" id="videosGrid">
                ${filteredVideos.map(video => this.createVideoCard(video)).join('')}
            </div>
        </div>
    `;
}

createVideoCard(video) {
    const isPurchased = video.is_purchased || video.price_type === 'free';
    const buttonText = isPurchased ? 'شاهد الآن' : 'إدخال كود';
    const buttonClass = isPurchased ? 'watch-btn' : 'code-btn';
    const buttonAction = isPurchased ? 'watchVideo' : 'enterCode';
    
    return `
        <div class="video-card" data-video-id="${video.id}">
            <div class="video-thumbnail">
                <img src="${video.thumbnail_url}" 
                     alt="${video.title}" 
                     loading="lazy">
                <div class="video-badge ${video.price_type}">
                    ${video.price_type === 'free' ? 'مجاني' : `مدفوع`}
                </div>
                <div class="video-grade">${this.getGradeName(video.grade)}</div>
                <div class="video-duration">${this.formatDuration(video.duration)}</div>
            </div>
            
            <div class="video-content">
                <h3 class="video-title">${video.title}</h3>
                <p class="video-description">${video.description}</p>
                
                <div class="video-meta">
                    <span><i class="fas fa-eye"></i> ${video.views_count}</span>
                    <span><i class="fas fa-heart"></i> ${video.likes}</span>
                    <span><i class="fas fa-calendar"></i> ${video.upload_date}</span>
                </div>
                
                <div class="video-actions">
                    <button class="${buttonClass}" data-action="${buttonAction}" data-video-id="${video.id}" data-video-price="${video.price}">
                        ${isPurchased ? '<i class="fas fa-play-circle"></i>' : '<i class="fas fa-key"></i>'}
                        ${buttonText}
                    </button>
                </div>
            </div>
        </div>
    `;
}

    loadPurchasedVideos() {
        const purchasedVideos = this.experimentalData.videos.filter(v => v.is_purchased);
        
        if (purchasedVideos.length === 0) {
            return `
                <div class="empty-state">
                    <i class="fas fa-video-slash"></i>
                    <h3>لا توجد حصص مشتراة حالياً</h3>
                    <p>يمكنك شراء حصص من قسم "الحصص المتاحة"</p>
                </div>
            `;
        }

        return `
            <div class="purchased-videos-section">
                <div class="card">
                    <div class="card-title">
                        <i class="fas fa-shopping-bag"></i>
                        <span>الحصص المشتراة (${purchasedVideos.length})</span>
                    </div>
                    
                    <div class="videos-grid">
                        ${purchasedVideos.map(video => this.createVideoCard(video)).join('')}
                    </div>
                </div>
            </div>
        `;
    }

loadPointsSystem() {
    // تحديث الترتيب أولاً
    this.updateRank();
    
    const leaderboard = this.experimentalData.leaderboard;
    const currentUserRank = this.userRank;

    return `
        <div class="points-section">
            <div class="card">
                <div class="card-title">
                    <i class="fas fa-trophy"></i>
                    <span>نظام النقاط والترتيب</span>
                </div>
                
                <div class="user-points-summary">
                    <div class="points-card">
                        <h3><i class="fas fa-star"></i> نقاطك الحالية</h3>
                        <p class="points-value">${this.userPoints}</p>
                        <p class="points-info">تحتل المركز ${currentUserRank} من ${leaderboard.length}</p>
                        <div style="margin-top: 15px; font-size: 0.85rem; color: rgba(0, 0, 0, 0.9);">
                            <i class="fas fa-crown"></i> ${this.getRankTitle(currentUserRank)}
                        </div>
                    </div>
                    
                    <div class="points-rules">
                        <h4><i class="fas fa-info-circle"></i> كيفية الحصول على النقاط:</h4>
                        <ul>
                            <li>
                                <i class="fas fa-check-circle"></i>
                                <span>10 نقاط لكل فيديو مجاني تشاهده</span>
                            </li>
                            <li>
                                <i class="fas fa-check-circle"></i>
                                <span>20 نقطة لكل فيديو مدفوع تشاهده</span>
                            </li>
                            <li>
                                <i class="fas fa-check-circle"></i>
                                <span>5 نقاط لكل يوم تسجيل دخول متتالي</span>
                            </li>
                            <li>
                                <i class="fas fa-check-circle"></i>
                                <span>50 نقطة لكل إنجاز تكسبه</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            
            <!-- إحصائيات إضافية -->
            <div class="card">
                <div class="card-title">
                    <i class="fas fa-chart-line"></i>
                    <span>إحصائيات تقدمك</span>
                </div>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-top: 20px;">
                    <div style="background: var(--gray-100); padding: 20px; border-radius: var(--radius); text-align: center;">
                        <div style="font-size: 2rem; color: var(--primary-color); font-weight: 700;">${this.watchedVideosCount}</div>
                        <div style="color: var(--light-text); margin-top: 5px;">حصص مشاهدتها</div>
                    </div>
                    <div style="background: var(--gray-100); padding: 20px; border-radius: var(--radius); text-align: center;">
                        <div style="font-size: 2rem; color: var(--success-color); font-weight: 700;">${this.purchasedVideosCount}</div>
                        <div style="color: var(--light-text); margin-top: 5px;">حصص مشتراة</div>
                    </div>
                    <div style="background: var(--gray-100); padding: 20px; border-radius: var(--radius); text-align: center;">
                        <div style="font-size: 2rem; color: var(--warning-color); font-weight: 700;">${this.calculateDailyStreak()}</div>
                        <div style="color: var(--light-text); margin-top: 5px;">يوم متتالي</div>
                    </div>
                    <div style="background: var(--gray-100); padding: 20px; border-radius: var(--radius); text-align: center;">
                        <div style="font-size: 2rem; color: var(--danger-color); font-weight: 700;">${this.calculateRankProgress(currentUserRank, leaderboard.length)}%</div>
                        <div style="color: var(--light-text); margin-top: 5px;">تقدم نحو المركز الأول</div>
                    </div>
                </div>
            </div>
            
            <!-- جدول الترتيب -->
            <div class="card">
                <div class="card-title">
                    <i class="fas fa-chart-bar"></i>
                    <span>ترتيب الطلاب</span>
                </div>
                
                <div class="leaderboard-table-container">
                    <table class="leaderboard-table">
                        <thead>
                            <tr>
                                <th>الترتيب</th>
                                <th>اسم الطالب</th>
                                <th>الصف</th>
                                <th>النقاط</th>
                                <th>الحصص المشاهدات</th>
                                <th>الحصص المشتراة</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${leaderboard.map((student, index) => {
                                const rank = index + 1;
                                const rankClass = rank === 1 ? 'rank-1' : 
                                                rank === 2 ? 'rank-2' : 
                                                rank === 3 ? 'rank-3' : 'rank-other';
                                const isCurrentUser = student.id === this.userData?.id;
                                const rowClass = isCurrentUser ? 'current-user' : '';
                                
                                // تحديد الصورة الشخصية
                                let avatarUrl;
                                if (isCurrentUser) {
                                    // للمستخدم الحالي: استخدم الصورة الشخصية الحقيقية
                                    avatarUrl = this.userAvatar || this.userData?.avatar_url || 
                                                'https://ui-avatars.com/api/?name=' + encodeURIComponent(student.full_name) + '&background=random&color=fff&size=100';
                                } else {
                                    // للطلاب الآخرين: صور عشوائية
                                    const avatarSeed = 100 + student.id;
                                    avatarUrl = `https://images.unsplash.com/photo-${avatarSeed}?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80`;
                                }
                                
                                return `
                                    <tr class="${rowClass}">
                                        <td>
                                            <div class="rank-badge ${rankClass}">${rank}</div>
                                        </td>
                                        <td>
                                            <div class="student-info">
                                                <div class="student-avatar">
                                                    <img src="${avatarUrl}" 
                                                         alt="${student.full_name}" 
                                                         onerror="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(student.full_name)}&background=random&color=fff&size=100'"
                                                         style="${isCurrentUser ? 'border: 3px solid #3182ce;' : ''}">
                                                </div>
                                                <div>
                                                    <div class="student-name">
                                                        ${isCurrentUser ? '<i class="fas fa-user-circle" style="color: #3182ce; margin-left: 5px;"></i>' : ''}
                                                        ${student.full_name}
                                                        ${isCurrentUser ? '<span style="color: #3182ce; font-size: 0.8rem; margin-right: 10px;">(أنت)</span>' : ''}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>${this.getGradeName(student.grade)}</td>
                                        <td><strong style="color: var(--primary-color);">${student.points.toLocaleString()}</strong></td>
                                        <td>${student.videos_watched}</td>
                                        <td>${student.videos_purchased}</td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
                
                <!-- معلومات إضافية أسفل الجدول -->
                <div style="margin-top: 20px; padding: 15px; background: var(--gray-100); border-radius: var(--radius);">
                    <div style="display: flex; align-items: center; gap: 10px; color: var(--text-color);">
                        <i class="fas fa-info-circle" style="color: var(--primary-color);"></i>
                        <span>يتم تحديث الترتيب كل 24 ساعة. للمنافسة على المركز الأول، شاهد المزيد من الحصص وأكمل الإنجازات!</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// أضف هذه الدوال المساعدة في الكلاس
getRankTitle(rank) {
    if (rank === 1) return "المتصدر الأول 🥇";
    if (rank === 2) return "المركز الثاني 🥈";
    if (rank === 3) return "المركز الثالث 🥉";
    if (rank <= 10) return "أعلى 10 متصدرين ⭐";
    if (rank <= 50) return "متصدر متميز ✨";
    return "طالب نشط 👍";
}

calculateDailyStreak() {
 
    // يمكنك ربطها بتاريخ آخر تسجيل دخول في userData
    return Math.floor(Math.random() * 30) + 1;
}

calculateRankProgress(currentRank, totalStudents) {
    if (currentRank === 1) return 100;
    const progress = ((totalStudents - currentRank + 1) / totalStudents) * 100;
    return Math.round(progress);
}

    loadAchievements() {
        const achievements = this.experimentalData.achievements;
        const unlockedCount = achievements.filter(a => a.unlocked).length;
        
        return `
            <div class="achievements-section">
                <div class="card">
                    <div class="card-title">
                        <i class="fas fa-medal"></i>
                        <span>الإنجازات (${unlockedCount}/${achievements.length})</span>
                    </div>
                    
                    <div class="achievements-grid">
                        ${achievements.map(achievement => `
                            <div class="achievement-card ${achievement.unlocked ? '' : 'locked'}">
                                <div class="achievement-icon">
                                    <i class="${achievement.icon}"></i>
                                </div>
                                <h3>${achievement.title}</h3>
                                <p>${achievement.description}</p>
                                <div class="achievement-progress">
                                    <div class="achievement-progress-fill" style="width: ${achievement.progress}%"></div>
                                </div>
                                <div class="achievement-status ${achievement.unlocked ? 'unlocked' : 'locked'}">
                                    ${achievement.unlocked ? 'مكتمل' : `${achievement.progress}%`}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }

 loadProfile() {
    const unlockedAchievements = this.experimentalData.achievements.filter(a => a.unlocked);
    const recentActivity = this.experimentalData.notifications.slice(0, 3);
    
    return `
        <div class="profile-section">
            <!-- البطاقة الرئيسية للملف الشخصي -->
            <div class="profile-card">
                <!-- الهيدر -->
                <div class="profile-header">
                    <div class="profile-avatar-container">
                        <img id="profileAvatar" 
                             src="${this.userData?.avatar_url || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'}" 
                             alt="صورة الملف الشخصي">
                        <div class="profile-avatar-overlay" onclick="studentDashboard.showModal('avatarModal')">
                            <i class="fas fa-camera"></i>
                            <span>تغيير الصورة</span>
                        </div>
                    </div>
                    
                    <div class="profile-info">
                        <h1 class="profile-name">${this.userData?.full_name || 'طالب'}</h1>
                        <div class="profile-email">
                            <i class="fas fa-envelope"></i>
                            <span>${this.userData?.email || 'لا يوجد بريد إلكتروني'}</span>
                        </div>
                        
                        <div class="achievement-badges">
                            <span class="header-badge">
                                <i class="fas fa-graduation-cap"></i>
                                ${this.getGradeName(this.userData?.grade)}
                            </span>
                            <span class="header-badge">
                                <i class="fas fa-star"></i>
                                المستوى ${this.userData?.level || 1}
                            </span>
                            <span class="header-badge">
                                <i class="fas fa-trophy"></i>
                                الترتيب ${this.userData?.rank || 'N/A'}
                            </span>
                        </div>
                    </div>
                    
                    <div class="profile-stats">
                        <div class="profile-stat">
                            <span class="stat-number">${this.userData?.points || 0}</span>
                            <span class="stat-label">نقطة</span>
                        </div>
                        <div class="profile-stat">
                            <span class="stat-number">${this.userData?.videos_watched || 0}</span>
                            <span class="stat-label">حصص مشاهدتها</span>
                        </div>
                        <div class="profile-stat">
                            <span class="stat-number">${this.userData?.videos_purchased || 0}</span>
                            <span class="stat-label">حصص مشتراة</span>
                        </div>
                    </div>
                </div>
                
                <!-- محتوى الملف الشخصي -->
                <div class="profile-body">
                    <!-- المعلومات الشخصية -->
                    <div class="profile-details-section">
                        <h3 class="profile-section-title">
                            <i class="fas fa-user-circle"></i>
                            <span>المعلومات الشخصية</span>
                        </h3>
                        
                        <div class="profile-details-grid">
                            <!-- معلومات الحساب -->
                            <div class="detail-card">
                                <div class="detail-header">
                                    <div class="detail-icon">
                                        <i class="fas fa-user-tie"></i>
                                    </div>
                                    <div class="detail-title">معلومات الحساب</div>
                                </div>
                                <div class="detail-content">
                                    <div class="detail-item">
                                        <span class="detail-label">
                                            <i class="fas fa-id-card"></i>
                                            <span>اسم المستخدم:</span>
                                        </span>
                                        <span class="detail-value">${this.userData?.full_name || 'غير محدد'}</span>
                                    </div>
                                    <div class="detail-item">
                                        <span class="detail-label">
                                            <i class="fas fa-envelope"></i>
                                            <span>البريد الإلكتروني:</span>
                                        </span>
                                        <span class="detail-value">${this.userData?.email || 'غير محدد'}</span>
                                    </div>
                                    <div class="detail-item">
                                        <span class="detail-label">
                                            <i class="fas fa-phone"></i>
                                            <span>رقم الهاتف:</span>
                                        </span>
                                        <span class="detail-value">${this.userData?.phone || 'غير محدد'}</span>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- المعلومات الدراسية -->
                            <div class="detail-card">
                                <div class="detail-header">
                                    <div class="detail-icon">
                                        <i class="fas fa-graduation-cap"></i>
                                    </div>
                                    <div class="detail-title">المعلومات الدراسية</div>
                                </div>
                                <div class="detail-content">
                                    <div class="detail-item">
                                        <span class="detail-label">
                                            <i class="fas fa-school"></i>
                                            <span>الصف الدراسي:</span>
                                        </span>
                                        <span class="detail-value">${this.getGradeName(this.userData?.grade)}</span>
                                    </div>
                                    <div class="detail-item">
                                        <span class="detail-label">
                                            <i class="fas fa-calendar-alt"></i>
                                            <span>تاريخ الانضمام:</span>
                                        </span>
                                        <span class="detail-value">${this.userData?.join_date || 'غير محدد'}</span>
                                    </div>
                                    <div class="detail-item">
                                        <span class="detail-label">
                                            <i class="fas fa-sign-in-alt"></i>
                                            <span>آخر تسجيل دخول:</span>
                                        </span>
                                        <span class="detail-value">${this.userData?.last_login || 'غير محدد'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- الإنجازات -->
                    <div class="profile-badges-section">
                        <h3 class="profile-section-title">
                            <i class="fas fa-medal"></i>
                            <span>الإنجازات</span>
                            <span class="badge-count">(${unlockedAchievements.length}/${this.experimentalData.achievements.length})</span>
                        </h3>
                        
                        <div class="badges-container">
                            ${unlockedAchievements.map(achievement => `
                                <div class="badge-card">
                                    <div class="badge-icon">
                                        <i class="${achievement.icon}"></i>
                                    </div>
                                    <div class="badge-info">
                                        <h4>${achievement.title}</h4>
                                        <p>${achievement.description}</p>
                                    </div>
                                </div>
                            `).join('')}
                            
                            ${unlockedAchievements.length === 0 ? `
                                <div class="empty-state" style="width: 100%;">
                                    <i class="fas fa-medal" style="font-size: 3rem; color: var(--gray-300);"></i>
                                    <h3 style="color: var(--text-color); margin: 15px 0 10px;">لا توجد إنجازات بعد</h3>
                                    <p style="color: var(--gray-600);">ابدأ في مشاهدة الحصص لإكمال الإنجازات!</p>
                                </div>
                            ` : ''}
                        </div>
                    </div>
                    
                    <!-- النشاط الأخير -->
                    <div class="profile-activity">
                        <h3 class="profile-section-title">
                            <i class="fas fa-history"></i>
                            <span>النشاط الأخير</span>
                        </h3>
                        
                        <div class="activity-list">
                            ${recentActivity.map(activity => `
                                <div class="activity-item">
                                    <div class="activity-icon">
                                        <i class="fas fa-${this.getNotificationIcon(activity.type)}"></i>
                                    </div>
                                    <div class="activity-content">
                                        <h4>${activity.title}</h4>
                                        <p>${activity.message}</p>
                                        <div class="activity-time">
                                            <i class="far fa-clock"></i>
                                            <span>${activity.time}</span>
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                            
                            ${recentActivity.length === 0 ? `
                                <div class="empty-state" style="width: 100%;">
                                    <i class="fas fa-history" style="font-size: 3rem; color: var(--gray-300);"></i>
                                    <h3 style="color: var(--text-color); margin: 15px 0 10px;">لا يوجد نشاط حديث</h3>
                                </div>
                            ` : ''}
                        </div>
                    </div>
                    
                    <!-- أزرار الإجراءات -->
                    <div class="profile-actions">
                        <button class="action-btn edit-profile-btn" onclick="studentDashboard.showModal('avatarModal')">
                            <i class="fas fa-camera"></i>
                            <span>تغيير الصورة الشخصية</span>
                        </button>
                      
                    </div>
                </div>
            </div>
        </div>
    `;
}
shareProfile() {
    const profileUrl = window.location.href;
    const profileName = this.userData?.full_name || 'طالب';
    const profileRank = this.userData?.rank || 'N/A';
    const profilePoints = this.userData?.points || 0;
    
    const shareText = `👤 ملف الطالب: ${profileName}
🏆 الترتيب: ${profileRank}
⭐ النقاط: ${profilePoints}
🔗 ${profileUrl}`;
    
    if (navigator.share) {
        navigator.share({
            title: `ملف ${profileName} الشخصي`,
            text: shareText,
            url: profileUrl
        }).catch(console.error);
    } else {
        navigator.clipboard.writeText(shareText)
            .then(() => {
                this.showAlert('تم نسخ معلومات الملف الشخصي', 'success');
            })
            .catch(console.error);
    }
}

// تحديث دالة attachProfileEvents (إزالة استماع لـ profileForm):
attachProfileEvents() {
    // إزالة جميع أوامر تعديل الملف الشخصي
    // الاحتفاظ فقط بأزرار الإجراءات مثل تغيير الصورة ومشاركة الملف
    
    // زر تغيير الصورة الشخصية
    document.querySelectorAll('.edit-profile-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            this.showModal('avatarModal');
        });
    });
    
    // زر مشاركة الملف الشخصي
    document.querySelectorAll('.share-profile-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            this.shareProfile();
        });
    });
    
    // زر تغيير الصورة من الهيدر
    document.querySelectorAll('.profile-avatar-overlay').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            this.showModal('avatarModal');
        });
    });
}



    attachPageEvents(page) {
        switch(page) {
            case 'available-videos':
            case 'purchased-videos':
            case 'dashboard':
                this.attachVideoEvents();
                this.attachFilterEvents();
                break;
            case 'profile':
                this.attachProfileEvents();
                break;
        }
    }

    attachVideoEvents() {
        // مشاهدة الفيديو
        document.querySelectorAll('[data-action="watchVideo"]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const videoId = e.target.getAttribute('data-video-id') || 
                              e.target.closest('[data-video-id]').getAttribute('data-video-id');
                this.playVideo(videoId);
            });
        });

        // شراء الفيديو
        document.querySelectorAll('[data-action="purchaseVideo"]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const videoId = e.target.getAttribute('data-video-id') || 
                              e.target.closest('[data-video-id]').getAttribute('data-video-id');
                const videoPrice = e.target.getAttribute('data-video-price') || 
                                 e.target.closest('[data-video-price]').getAttribute('data-video-price');
                this.purchaseVideo(videoId, videoPrice);
            });
        });

        // إدخال الكود
        document.querySelectorAll('[data-action="enterCode"]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const videoId = e.target.getAttribute('data-video-id') || 
                              e.target.closest('[data-video-id]').getAttribute('data-video-id');
                this.showCodeModal(videoId);
            });
        });
    }

attachFilterEvents() {
    const typeFilter = document.getElementById('typeFilter');
    const searchInput = document.getElementById('searchInput');
    const gradeFilter = document.getElementById('gradeFilter'); // تم إضافته

    if (typeFilter) {
        typeFilter.addEventListener('change', () => this.filterVideos());
    }

    if (searchInput) {
        searchInput.addEventListener('input', () => this.filterVideos());
    }
    
    if (gradeFilter) {
        gradeFilter.addEventListener('change', () => this.filterVideos());
    }
    
    // زر عرض جميع الصفوف
    document.querySelectorAll('[onclick*="filterAllVideos"]').forEach(btn => {
        btn.onclick = () => this.filterAllVideos();
    });
}
    attachProfileEvents() {
        const profileForm = document.getElementById('profileForm');
        if (profileForm) {
            profileForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.updateProfile();
            });
        }
    }
async playVideo(videoId) {
    try {
        const video = this.experimentalData.videos.find(v => v.id == videoId);
        
        if (!video) {
            this.showAlert('الفيديو غير موجود', 'error');
            return;
        }

        // التحقق من صلاحية المشاهدة - أضيف هذا الشرط
        if (!video.is_purchased && video.price_type !== 'free') {
            this.showAlert('يجب شراء هذه الحصة أولاً', 'warning');
            this.showCodeModal(videoId);
            return;
        }

        // إظهار الـ modal
        this.showModal('videoModal');
        
        // تفعيل حماية الشاشة
        this.enableScreenProtection();
        
        // إعداد مشغل الفيديو
        await this.initializeVideoPlayer(video);
        
        // تحديث معلومات الفيديو
        this.updateVideoInfo(video);
        
        // إخفاء الإحصائيات بعد 3 ثواني
        this.hideStatsAfterDelay();
        
        // تتبع وقت المشاهدة
        this.startVideoTracking(videoId);
        
    } catch (error) {
        console.error('فشل في تشغيل الفيديو:', error);
        this.showAlert('فشل في تشغيل الفيديو', 'error');
    }
}


closeVideoModal() {
    // إيقاف تتبع الوقت
    if (this.videoWatchTimer) {
        clearInterval(this.videoWatchTimer);
        this.videoWatchTimer = null;
    }
    
    // إيقاف وإزالة مشغل الفيديو
    if (this.videoPlayer) {
        this.videoPlayer.pause();
        this.videoPlayer.dispose();
        this.videoPlayer = null;
    }
    
    // تنظيف الأحداث
    this.removeProtectionEvents();
    
    // إعادة إظهار الإحصائيات
    const statsOverlay = document.getElementById('statsOverlay');
    if (statsOverlay) {
        statsOverlay.classList.remove('hidden');
    }
    
    // إزالة طبقة الحماية
    const protectionOverlay = document.getElementById('protectionOverlay');
    if (protectionOverlay) {
        protectionOverlay.remove();
    }
    
    // إزالة أنماط الحماية
    const protectionStyle = document.getElementById('screenProtectionStyle');
    if (protectionStyle) {
        protectionStyle.remove();
    }
    
    this.screenProtectionEnabled = false;
    this.closeModal('videoModal');
}

// دالة لإزالة أحداث الحماية
removeProtectionEvents() {
    document.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('blur', this.handleWindowBlur);
    window.removeEventListener('focus', this.handleWindowFocus);
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);
}
createVideoCard(video) {
    const isPurchased = video.is_purchased || video.price_type === 'free';
    const buttonText = isPurchased ? 'شاهد الآن' : '';
    const buttonClass = isPurchased ? 'watch-btn' : '';
    const buttonAction = isPurchased ? 'watchVideo' : '';
    
    return `
        <div class="video-card" data-video-id="${video.id}">
            <div class="video-thumbnail">
                <img src="${video.thumbnail_url}" 
                     alt="${video.title}" 
                     loading="lazy">
                <div class="video-badge ${video.price_type}">
                    ${video.price_type === 'free' ? 'مجاني' : `مدفوع`}
                </div>
                <div class="video-grade">${this.getGradeName(video.grade)}</div>
                <div class="video-duration">${this.formatDuration(video.duration)}</div>
            </div>
            
            <div class="video-content">
                <h3 class="video-title">${video.title}</h3>
                <p class="video-description">${video.description}</p>
                
     
                
                <div class="video-actions">
                    ${isPurchased ? `
                        <button class="${buttonClass}" data-action="${buttonAction}" data-video-id="${video.id}">
                            <i class="fas fa-play-circle"></i> ${buttonText}
                        </button>
                    ` : `
                        <button class="code-btn" data-action="enterCode" data-video-id="${video.id}">
                            <i class="fas fa-key"></i> إدخال كود
                        </button>
                    `}
                    ${!isPurchased && video.price_type === 'paid' ? `
                        <button class="not-available-message">
                            <i class="fas fa-lock"></i> غير متاح
                        </button>
                    ` : ''}
                </div>
            </div>
        </div>
    `;
}

    async purchaseVideo(videoId, videoPrice) {
        const video = this.experimentalData.videos.find(v => v.id == videoId);
        
        if (!video) {
            this.showAlert('الفيديو غير موجود', 'error');
            return;
        }

        this.currentVideoId = videoId;
        this.currentVideoPrice = videoPrice;

        const confirmMessage = document.getElementById('confirmMessage');
        const confirmDetails = document.getElementById('confirmDetails');
        
        if (confirmMessage) confirmMessage.textContent = `هل تريد شراء الحصة "${video.title}"؟`;
        if (confirmDetails) {
            confirmDetails.innerHTML = `
                <div class="detail-row">
                    <span>سعر الحصة:</span>
                    <span>${videoPrice} ج.م</span>
                </div>
                <div class="detail-row">
                    <span>رصيدك الحالي:</span>
                    <span>${this.userData?.points || 0} نقطة</span>
                </div>
            `;
        }

        this.showModal('confirmModal');
    }

async confirmPurchase() {
    try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // تحديث المتغيرات
        this.userPoints -= this.currentVideoPrice * 10;
        this.purchasedVideosCount += 1;
        
        // تحديث الـ experimentalData
        const videoIndex = this.experimentalData.videos.findIndex(v => v.id == this.currentVideoId);
        if (videoIndex !== -1) {
            this.experimentalData.videos[videoIndex].is_purchased = true;
        }
        
        this.showAlert('تم شراء الحصة بنجاح!', 'success');
        this.closeModal('confirmModal');
        this.loadPage(this.currentPage);
        
    } catch (error) {
        console.error('فشل في شراء الفيديو:', error);
        this.showAlert('حدث خطأ أثناء الشراء', 'error');
    }
}

    showCodeModal(videoId) {
        this.currentVideoId = videoId;
        this.showModal('codeModal');
        
        const codeInput = document.getElementById('codeInput');
        if (codeInput) codeInput.focus();
    }

    async submitCode() {
        const codeInput = document.getElementById('codeInput');
        if (!codeInput) return;
        
        const code = codeInput.value.trim().toUpperCase();
        
        if (!code) {
            this.showAlert('يرجى إدخال الكود', 'error');
            return;
        }

        const validCodes = ['FLEX2024', 'MATHS50', 'VIDEO100', 'STUDENT25'];
        
        try {
            if (validCodes.includes(code)) {
                const videoIndex = this.experimentalData.videos.findIndex(v => v.id == this.currentVideoId);
                if (videoIndex !== -1) {
                    this.experimentalData.videos[videoIndex].is_purchased = true;
                }
                
                this.showAlert('تم تفعيل الكود بنجاح! يمكنك الآن مشاهدة الحصة', 'success');
                this.closeModal('codeModal');
                this.loadPage(this.currentPage);
            } else {
                this.showAlert('الكود غير صالح أو منتهي الصلاحية', 'error');
            }
        } catch (error) {
            console.error('فشل في تفعيل الكود:', error);
            this.showAlert('حدث خطأ أثناء تفعيل الكود', 'error');
        }
    }

    showNotificationsModal() {
        const notificationsList = document.getElementById('notificationsList');
        if (notificationsList) {
            notificationsList.innerHTML = this.experimentalData.notifications.map(notification => `
                <div class="notification-item ${notification.read ? '' : 'unread'}">
                    <div class="notification-icon ${notification.type}">
                        <i class="fas fa-${this.getNotificationIcon(notification.type)}"></i>
                    </div>
                    <div class="notification-content">
                        <div class="notification-title">${notification.title}</div>
                        <div class="notification-message">${notification.message}</div>
                        <div class="notification-time">${notification.time}</div>
                    </div>
                </div>
            `).join('');
        }
        
        this.showModal('notificationsModal');
        const unreadCount = this.experimentalData.notifications.filter(n => !n.read).length;
        const notificationCount = document.getElementById('notificationCount');
        if (notificationCount) notificationCount.textContent = unreadCount;
    }

    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    }

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }
    }

trackVideoView(videoId) {
    try {
        // زيادة العداد من المتغير
        this.watchedVideosCount += 1;
        this.userPoints += 10;
        
        // تحديث الـ experimentalData
        const videoIndex = this.experimentalData.videos.findIndex(v => v.id == videoId);
        if (videoIndex !== -1) {
            this.experimentalData.videos[videoIndex].views_count += 1;
        }
        
        // تحديث الترتيب
        this.updateRank();
        
        // تحديث الواجهة
        this.updateUserInterface();
        
    } catch (error) {
        console.error('فشل في تتبع المشاهدة:', error);
    }
}

    downloadVideo(videoId) {
        this.showAlert('جاري تحضير رابط التحميل...', 'info');
    }

    shareVideo(video) {
        const shareUrl = window.location.href;
        const shareText = `شاهد "${video.title}" على منصة المعلم محمد فواد`;
        
        if (navigator.share) {
            navigator.share({
                title: video.title,
                text: shareText,
                url: shareUrl
            });
        } else {
            navigator.clipboard.writeText(shareUrl);
            this.showAlert('تم نسخ رابط المشاركة', 'success');
        }
    }

    async updateProfile() {
        const fullName = document.getElementById('fullName');
        const email = document.getElementById('email');
        const phone = document.getElementById('phone');
        const grade = document.getElementById('grade');

        const formData = {
            full_name: fullName ? fullName.value : this.userData.full_name,
            email: email ? email.value : this.userData.email,
            phone: phone ? phone.value : this.userData.phone,
            grade: grade ? grade.value : this.userData.grade
        };

        try {
            await new Promise(resolve => setTimeout(resolve, 1000));
            Object.assign(this.userData, formData);
            this.showAlert('تم تحديث الملف الشخصي بنجاح', 'success');
            this.updateUserInterface();
            
        } catch (error) {
            console.error('فشل في تحديث الملف الشخصي:', error);
            this.showAlert('حدث خطأ أثناء تحديث الملف الشخصي', 'error');
        }
    }

filterVideos() {
    const typeFilter = document.getElementById('typeFilter');
    const searchInput = document.getElementById('searchInput');
    const gradeFilter = document.getElementById('gradeFilter'); // تم إضافته
    
    const typeValue = typeFilter ? typeFilter.value : 'all';
    const searchValue = searchInput ? searchInput.value.toLowerCase() : '';
    const gradeValue = gradeFilter ? gradeFilter.value : this.userData?.grade; // القيمة الافتراضية هي صف الطالب
    
    let filteredVideos = this.experimentalData.videos;
    
    // التصفية حسب الصف (الافتراضي هو صف الطالب)
    if (gradeValue !== 'all') {
        filteredVideos = filteredVideos.filter(video => video.grade === gradeValue);
    }
    
    // تصفية حسب النوع
    if (typeValue !== 'all') {
        filteredVideos = filteredVideos.filter(video => video.price_type === typeValue);
    }
    
    // تصفية حسب البحث
    if (searchValue) {
        filteredVideos = filteredVideos.filter(video => 
            video.title.toLowerCase().includes(searchValue) ||
            video.description.toLowerCase().includes(searchValue) ||
            video.category.toLowerCase().includes(searchValue) ||
            this.getGradeName(video.grade).toLowerCase().includes(searchValue)
        );
    }
    
    // باقي الكود كما هو...

    
    const videosGrid = document.getElementById('videosGrid');
    if (videosGrid) {
        if (filteredVideos.length === 0) {
            videosGrid.innerHTML = `
                <div class="no-videos-message" style="grid-column: 1/-1;">
                    <div class="no-videos-content">
                        <i class="fas fa-search"></i>
                        <h3>لا توجد نتائج</h3>
                        <p>لم يتم العثور على فيديوهات تطابق معايير البحث</p>
                        <button class="btn-secondary" onclick="studentDashboard.resetFilters()">
                            <i class="fas fa-redo"></i> إعادة تعيين الفلاتر
                        </button>
                    </div>
                </div>
            `;
        } else {
            videosGrid.innerHTML = filteredVideos.map(video => this.createVideoCard(video)).join('');
            this.attachVideoEvents();
        }
    }
}

// دالة إضافية لإعادة تعيين الفلاتر
resetFilters() {
    const typeFilter = document.getElementById('typeFilter');
    const searchInput = document.getElementById('searchInput');
    const gradeFilter = document.getElementById('gradeFilter'); // تم إضافته
    
    if (typeFilter) typeFilter.value = 'all';
    if (searchInput) searchInput.value = '';
    if (gradeFilter) gradeFilter.value = this.userData?.grade || 'all'; // العودة لصف الطالب الافتراضي
    
    this.filterVideos();
}

    // وظائف مساعدة
    getPageTitle(page) {
        const titles = {
            'dashboard': 'الرئيسية',
            'profile': 'الملف الشخصي',
            'available-videos': 'الحصص المتاحة',
            'purchased-videos': 'الحصص المشتراة',
            'points': 'نظام النقاط',
            'achievements': 'الإنجازات'
        };
        return titles[page] || 'لوحة الطالب';
    }

    getGradeName(grade) {
        const grades = {
            'first_secondary': 'أول ثانوي',
            'second_secondary': 'ثاني ثانوي',
            'third_secondary': 'ثالث ثانوي'
        };
        return grades[grade] || grade;
    }

    formatDuration(seconds) {
        if (!seconds) return '0:00';
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const remainingSeconds = seconds % 60;
        
        if (hours > 0) {
            return `${hours}:${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
        }
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }

    setActiveNav(activeItem) {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        activeItem.classList.add('active');
    }

    setActiveMobileNav(activeItem) {
        document.querySelectorAll('.mobile-nav-item').forEach(item => {
            item.classList.remove('active');
        });
        activeItem.classList.add('active');
    }

    updateUserInterface() {
        if (this.userData) {
           const userName = document.getElementById('userName');
        const userGrade = document.getElementById('userGrade');
        const userPoints = document.getElementById('userPoints');
        const videosWatched = document.getElementById('videosWatched');
        const videosPurchased = document.getElementById('videosPurchased');
        const headerUserName = document.getElementById('headerUserName');
                if (userName) userName.textContent = `مرحباً، ${this.userData.full_name}`;
        if (userGrade) userGrade.textContent = `الصف: ${this.getGradeName(this.userData.grade)}`;   if (userPoints) userPoints.textContent = this.userData.points || 0;
           if (userPoints) userPoints.textContent = this.userPoints; // من المتغير
        if (videosWatched) videosWatched.textContent = this.watchedVideosCount; // من المتغير
        if (videosPurchased) videosPurchased.textContent = this.purchasedVideosCount; // من المتغير
        if (headerUserName) headerUserName.textContent = this.userData.full_name;
            const unreadCount = this.experimentalData.notifications.filter(n => !n.read).length;
            const notificationCount = document.getElementById('notificationCount');
            if (notificationCount) notificationCount.textContent = unreadCount;
            
        const userAvatar = document.getElementById('userAvatar');
        if (userAvatar) {
            userAvatar.src = this.userAvatar; // من المتغير
        }
        

        }
    }

    checkResponsive() {
        if (window.innerWidth > 992) {
            const sidebar = document.getElementById('sidebar');
            if (sidebar) {
                sidebar.classList.remove('active');
            }
        }
    }
showAlert(message, type = 'info') {
    // إنشاء عنصر التنبيه
    const alertDiv = document.createElement('div');
    alertDiv.className = `top-alert alert-${type}`;
    alertDiv.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%) translateY(-100px);
        z-index: 9999;
        padding: 16px 24px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        gap: 12px;
        font-family: inherit;
        font-weight: 500;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
        min-width: 300px;
        max-width: 500px;
        text-align: center;
        opacity: 0;
        transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.2);
    `;
    
    // تحديد الألوان حسب النوع
    const colors = {
        'success': {
            bg: 'rgba(72, 187, 120, 0.95)',
            color: '#ffffff',
            icon: 'check-circle',
            border: '1px solid rgba(72, 187, 120, 0.3)'
        },
        'error': {
            bg: 'rgba(245, 101, 101, 0.95)',
            color: '#ffffff',
            icon: 'exclamation-circle',
            border: '1px solid rgba(245, 101, 101, 0.3)'
        },
        'warning': {
            bg: 'rgba(251, 189, 35, 0.95)',
            color: '#ffffff',
            icon: 'exclamation-triangle',
            border: '1px solid rgba(251, 189, 35, 0.3)'
        },
        'info': {
            bg: 'rgba(66, 153, 225, 0.95)',
            color: '#ffffff',
            icon: 'info-circle',
            border: '1px solid rgba(66, 153, 225, 0.3)'
        }
    };
    
    const alertConfig = colors[type] || colors.info;
    
    // تطبيق الأنماط
    Object.assign(alertDiv.style, {
        backgroundColor: alertConfig.bg,
        color: alertConfig.color,
        border: alertConfig.border
    });
    
    // إضافة المحتوى
    alertDiv.innerHTML = `
        <i class="fas fa-${alertConfig.icon}" style="font-size: 1.2rem;"></i>
        <span style="flex: 1;">${message}</span>
    `;
    
    // إضافة إلى body
    document.body.appendChild(alertDiv);
    
    // إظهار التنبيه مع تأثير من الأعلى
    setTimeout(() => {
        alertDiv.style.opacity = '1';
        alertDiv.style.transform = 'translateX(-50%) translateY(0)';
    }, 10);
    
    // إخفاء التنبيه بعد 2 ثوانٍ مع تأثير
    setTimeout(() => {
        alertDiv.style.opacity = '0';
        alertDiv.style.transform = 'translateX(-50%) translateY(-100px)';
        
        // إزالة العنصر بعد انتهاء الانتقال
        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.parentNode.removeChild(alertDiv);
            }
        }, 400);
    }, 2000); // 2 ثوانٍ بدلاً من 5
    
    // إضافة إمكانية الإغلاق بالنقر
    alertDiv.addEventListener('click', () => {
        alertDiv.style.opacity = '0';
        alertDiv.style.transform = 'translateX(-50%) translateY(-100px)';
        
        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.parentNode.removeChild(alertDiv);
            }
        }, 400);
    });
}

    getAlertIcon(type) {
        const icons = {
            'success': 'check-circle',
            'error': 'exclamation-circle',
            'warning': 'exclamation-triangle',
            'info': 'info-circle'
        };
        return icons[type] || 'info-circle';
    }

    logout() {
        if (confirm('هل تريد تسجيل الخروج؟')) {
            this.showAlert('جاري تسجيل الخروج...', 'info');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        }
    }
// بعد initializeVideoPlayer مباشرة
async initializeVideoPlayer(video) {
    const videoPlayerElement = document.getElementById('videoPlayer');
    if (!videoPlayerElement) return;

    // تنظيف أي مشغل سابق
    if (this.videoPlayer) {
        this.videoPlayer.dispose();
        this.videoPlayer = null;
    }

    // إنشاء عنصر الفيديو الأساسي
    videoPlayerElement.innerHTML = `
        <div class="video-player-container" id="videoContainer">
            <!-- تثبيت معلومات الطالب في الأعلى -->
            <div class="student-info-overlay fixed-header">
                <div class="student-details fixed-details">
                    <span><i class="fas fa-user"></i> ${this.userData?.full_name || 'طالب'}</span>
                    <span><i class="fas fa-phone"></i> ${this.userData?.phone || 'غير متاح'}</span>
                    <span><i class="fas fa-id-card"></i> ID: ${this.userData?.id || 'N/A'}</span>
                    <span><i class="fas fa-graduation-cap"></i> ${this.getGradeName(this.userData?.grade)}</span>
                </div>
            </div>
            
            <div class="video-wrapper">
                <video
                    id="videoPlayerInstance"
                    class="video-js vjs-default-skin vjs-big-play-centered"
                    controls
                    preload="auto"
                    playsinline
                    webkit-playsinline
                    poster="${video.thumbnail_url}"
                >
                    <source src="${video.video_url}" type="video/mp4">
                    <p class="vjs-no-js">
                        يجب تفعيل JavaScript لمشاهدة هذا الفيديو
                    </p>
                </video>
            </div>
            
            <!-- علامة مائية مبسطة -->
            <div class="simple-watermark" id="watermark">
                ${this.userData?.full_name || 'طالب'} | ${this.userData?.phone || '000-000-0000'}
            </div>
            
            <!-- طبقة حماية مبسطة -->
            <div class="protection-overlay" id="protectionOverlay" style="display:none;">
                <div class="protection-content">
                    <i class="fas fa-shield-alt"></i>
                    <h3>محتوى محمي</h3>
                    <p>يرجى العودة إلى هذه النافذة للمتابعة</p>
                </div>
            </div>
            
            <!-- إحصائيات الفيديو -->
            <div class="video-info-overlay" id="statsOverlay">
                <div class="video-meta">
                    <h3>${video.title}</h3>
                    <div class="meta-details">
                        <span><i class="fas fa-user-tie"></i> ${video.teacher}</span>
                        <span><i class="fas fa-graduation-cap"></i> ${this.getGradeName(video.grade)}</span>
                        <span><i class="fas fa-calendar"></i> ${video.upload_date}</span>
                    </div>
                </div>
                
                <div class="video-stats">
                    <div class="stat-item">
                        <i class="fas fa-eye"></i>
                        <span>${video.views_count + 1} مشاهدات</span>
                    </div>
                    <div class="stat-item">
                        <i class="fas fa-heart"></i>
                        <span>${video.likes} إعجاب</span>
                    </div>
                    <div class="stat-item">
                        <i class="fas fa-clock"></i>
                        <span>${this.formatDuration(video.duration)}</span>
                    </div>
                </div>
            </div>
        </div>
    `;

    // تهيئة Video.js بإعدادات مبسطة
    try {
        // تأخير تهيئة Video.js لضمان تحميل DOM أولاً
        await new Promise(resolve => setTimeout(resolve, 100));
        
        this.videoPlayer = videojs('videoPlayerInstance', {
            autoplay: false,
            controls: true,
            responsive: true,
            fluid: true,
            playbackRates: [0.5, 0.75, 1, 1.25, 1.5, 2],
            controlBar: {
                remainingTimeDisplay: true,
                playToggle: {},
                progressControl: {},
                volumePanel: { inline: false },
                fullscreenToggle: {},
                pictureInPictureToggle: false
            },
            html5: {
                nativeCaptions: false,
                nativeTextTracks: false,
                vhs: {
                    overrideNative: true
                }
            },
            userActions: {
                hotkeys: function(event) {
                    // السماح فقط بمسافة للتحكم
                    if (event.key === ' ') {
                        return true;
                    }
                    return false;
                },
                doubleClick: true
            }
        });

        // إضافة حدث عندما يكون الفيديو جاهزاً
        this.videoPlayer.ready(() => {
            // إضافة الأحداث الأساسية
            this.addBasicProtectionEvents();
            
            // بدء تتبع المشاهدة
            this.startVideoTracking(video.id);
            
            // زيادة عدد المشاهدات
            this.trackVideoView(video.id);
            
            console.log('تم تهيئة مشغل الفيديو بنجاح');
        });
        
        // إخفاء الإحصائيات بعد 5 ثواني
        setTimeout(() => {
            const statsOverlay = document.getElementById('statsOverlay');
            if (statsOverlay) {
                statsOverlay.classList.add('hidden');
            }
        }, 5000);
        
    } catch (error) {
        console.error('خطأ في تهيئة مشغل الفيديو:', error);
        this.showAlert('حدث خطأ في تشغيل الفيديو', 'error');
        
        // عرض بديل في حالة الفشل
        this.showFallbackVideoPlayer(video);
    }
}
// دالة للحماية الأساسية
addBasicProtectionEvents() {
    if (!this.videoPlayer) return;

    const videoElement = this.videoPlayer.el();
    
    // منع النقر بزر الماوس الأيمن
    videoElement.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        this.showAlert('غير مسموح بنسخ أو تحميل الفيديو', 'warning');
        return false;
    });

    // منع اختصارات النسخ
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && 
            (e.key === 'c' || e.key === 's' || e.key === 'p')) {
            e.preventDefault();
            this.showAlert('هذا الإجراء غير مسموح', 'warning');
        }
    });

    // مراقبة تغيير النافذة
    this.setupWindowMonitoring();
}

// مراقبة النافذة
setupWindowMonitoring() {
    let isWindowBlurred = false;
    
    window.addEventListener('blur', () => {
        if (this.videoPlayer && !this.videoPlayer.paused()) {
            isWindowBlurred = true;
            this.showProtectionOverlay();
            this.videoPlayer.pause();
        }
    });
    
    window.addEventListener('focus', () => {
        if (isWindowBlurred) {
            this.hideProtectionOverlay();
            isWindowBlurred = false;
        }
    });
    
    document.addEventListener('visibilitychange', () => {
        if (document.hidden && this.videoPlayer && !this.videoPlayer.paused()) {
            this.showProtectionOverlay();
            this.videoPlayer.pause();
        }
    });
}

// عرض طبقة الحماية
showProtectionOverlay() {
    const overlay = document.getElementById('protectionOverlay');
    if (overlay) {
        overlay.style.display = 'flex';
    }
}

// إخفاء طبقة الحماية
hideProtectionOverlay() {
    const overlay = document.getElementById('protectionOverlay');
    if (overlay) {
        overlay.style.display = 'none';
    }
}

// بديل في حالة فشل Video.js
showFallbackVideoPlayer(video) {
    const videoPlayerElement = document.getElementById('videoPlayer');
    if (!videoPlayerElement) return;
    
    videoPlayerElement.innerHTML = `
        <div class="fallback-player">
            <div class="player-header">
                <h3>${video.title}</h3>
                <div class="student-info">
                    <span><i class="fas fa-user"></i> ${this.userData?.full_name || 'طالب'}</span>
                    <span><i class="fas fa-phone"></i> ${this.userData?.phone || 'غير متاح'}</span>
                </div>
            </div>
            
            <video 
                controls 
                style="width:100%;max-height:70vh;"
                poster="${video.thumbnail_url}"
            >
                <source src="${video.video_url}" type="video/mp4">
                متصفحك لا يدعم تشغيل الفيديو
            </video>
            
            <div class="fallback-watermark">
                ${this.userData?.full_name} | ${this.userData?.phone}
            </div>
            
            <div class="video-details">
                <p><strong>المعلم:</strong> ${video.teacher}</p>
                <p><strong>الصف:</strong> ${this.getGradeName(video.grade)}</p>
                <p><strong>تاريخ النشر:</strong> ${video.upload_date}</p>
            </div>
        </div>
    `;
    
    // إضافة حماية أساسية للفيديو البديل
    const fallbackVideo = videoPlayerElement.querySelector('video');
    if (fallbackVideo) {
        fallbackVideo.addEventListener('contextmenu', (e) => e.preventDefault());
    }
}




// دالة لإضافة أحداث حماية الفيديو
addVideoProtectionEvents() {
    if (!this.videoPlayer) return;

    // منع النقر بزر الماوس الأيمن
    const videoElement = this.videoPlayer.el();
    videoElement.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        this.showAlert('غير مسموح بنسخ الفيديو', 'warning');
        return false;
    });

    // منع اختصارات لوحة المفاتيح
    document.addEventListener('keydown', (e) => {
        if (!this.videoPlayer) return;
        
        const blockedKeys = [
            'PrintScreen',
            'F12',
            'c',
            's',
            'v',
            'p'
        ];
        
        // التحقق من اختصارات النسخ واللقطة
        if (
            blockedKeys.includes(e.key) ||
            (e.ctrlKey && (e.key === 'c' || e.key === 's' || e.key === 'v')) ||
            (e.key === 's' && e.shiftKey && (e.metaKey || e.ctrlKey))
        ) {
            if (this.videoPlayer.isFullscreen() || document.pictureInPictureElement) {
                e.preventDefault();
                this.showAlert('هذا الإجراء غير مسموح أثناء تشغيل الفيديو', 'warning');
            }
        }
    });

    // اكتشاف محاولات التقاط الشاشة
    this.detectScreenCaptureAttempts();
}

// دالة لمنع التحميل والنسخ
preventDownloadAndCopy() {
    // منع سحب الفيديو
    const videoElement = document.querySelector('#videoPlayerInstance');
    if (videoElement) {
        videoElement.addEventListener('dragstart', (e) => {
            e.preventDefault();
            return false;
        });
    }

    // منع فتح الفيديو في نافذة جديدة
    window.addEventListener('beforeunload', (e) => {
        if (this.videoPlayer && !this.videoPlayer.paused()) {
            e.preventDefault();
            e.returnValue = 'يتم تشغيل فيديو حالياً. هل تريد المغادرة؟';
        }
    });

    // تشويش الفيديو عند فقدان التركيز
    let blurTimeout;
    window.addEventListener('blur', () => {
        if (this.videoPlayer && !this.videoPlayer.paused()) {
            blurTimeout = setTimeout(() => {
                this.showProtectionOverlay();
                this.videoPlayer.pause();
            }, 1000);
        }
    });

    window.addEventListener('focus', () => {
        if (blurTimeout) clearTimeout(blurTimeout);
        this.hideProtectionOverlay();
    });
}

// دالة لكشف محاولات التقاط الشاشة
detectScreenCaptureAttempts() {
    // كشف أدوات المطور (F12)
    let devtoolsOpen = false;
    setInterval(() => {
        const threshold = 160;
        const widthThreshold = window.outerWidth - window.innerWidth > threshold;
        const heightThreshold = window.outerHeight - window.innerHeight > threshold;
        
        if ((widthThreshold || heightThreshold) && !devtoolsOpen) {
            devtoolsOpen = true;
            this.showProtectionOverlay();
            if (this.videoPlayer) this.videoPlayer.pause();
            this.showAlert('تم اكتشاف فتح أدوات المطور', 'warning');
        }
    }, 1000);

    // كشف التبديل بين النوافذ
    document.addEventListener('visibilitychange', () => {
        if (document.hidden && this.videoPlayer && !this.videoPlayer.paused()) {
            this.showProtectionOverlay();
            this.videoPlayer.pause();
        }
    });
}

// دالة لمراقبة تركيز النافذة
monitorWindowFocus() {
    let isBlurred = false;
    
    window.addEventListener('blur', () => {
        if (this.videoPlayer && !this.videoPlayer.paused()) {
            isBlurred = true;
            setTimeout(() => {
                if (isBlurred) {
                    this.showProtectionOverlay();
                    this.videoPlayer.pause();
                }
            }, 1000);
        }
    });

    window.addEventListener('focus', () => {
        isBlurred = false;
        this.hideProtectionOverlay();
    });
}

// دالة لتحديث معلومات الفيديو
updateVideoInfo(video) {
    const videoTitle = document.getElementById('videoTitle');
    const videoTeacher = document.getElementById('videoTeacher');
    const videoGrade = document.getElementById('videoGrade');
    
    if (videoTitle) videoTitle.textContent = video.title;
    if (videoTeacher) videoTeacher.textContent = `المعلم: ${video.teacher}`;
    if (videoGrade) videoGrade.textContent = `الصف: ${this.getGradeName(video.grade)}`;
}

// دالة لإخفاء الإحصائيات بعد تأخير
hideStatsAfterDelay() {
    setTimeout(() => {
        const statsOverlay = document.getElementById('statsOverlay');
        if (statsOverlay) {
            statsOverlay.classList.add('hidden');
        }
    }, 3000);
}

// دالة لبدء تتبع وقت المشاهدة
startVideoTracking(videoId) {
    if (this.videoWatchTimer) clearInterval(this.videoWatchTimer);
    
    this.videoWatchTimer = setInterval(() => {
        if (this.videoPlayer && !this.videoPlayer.paused()) {
            this.trackVideoView(videoId);
        }
    }, 30000); // تحديث كل 30 ثانية
}

// دالة لعرض طبقة الحماية
showProtectionOverlay() {
    const overlay = document.getElementById('protectionOverlay');
    if (overlay) {
        overlay.style.display = 'flex';
    }
}

// دالة لإخفاء طبقة الحماية
hideProtectionOverlay() {
    const overlay = document.getElementById('protectionOverlay');
    if (overlay) {
        overlay.style.display = 'none';
    }
}
// سجل الأحداث الأمنية
logSecurityEvent(eventType, data) {
    const securityLog = {
        eventType,
        userId: this.userData?.id,
        videoId: this.currentVideoId,
        userAgent: navigator.userAgent,
        timestamp: new Date().toISOString(),
        ip: '192.168.1.1', // يمكن استبدالها بـ IP حقيقي
        ...data
    };
    
    console.warn('🔒 حدث أمني:', securityLog);
    
    // يمكن إرسال البيانات للخادم
    this.sendSecurityLog(securityLog);
}

// إرسال سجل الأمان للخادم
async sendSecurityLog(logData) {
    try {
        // محاكاة إرسال البيانات للخادم
        if (navigator.sendBeacon) {
            const blob = new Blob([JSON.stringify(logData)], { type: 'application/json' });
            navigator.sendBeacon('/api/security/log', blob);
        }
    } catch (error) {
        console.error('فشل إرسال سجل الأمان:', error);
    }
}
// إضافة أحداث حماية DRM
addDRMProtectionEvents() {
    if (!this.videoPlayer) return;

    const videoElement = this.videoPlayer.el();
    
    // منع النقر بزر الماوس الأيمن
    videoElement.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        this.showAlert('الحماية: غير مسموح بنسخ الفيديو', 'warning');
        return false;
    });

    // كشف أدوات المطور
    this.detectDevTools();
    
    // منع Screen Capture API
    this.preventScreenCaptureAPI();
    
    // كشف محاولات التسجيل
    this.detectRecordingAttempts();
    
    // مراقبة تغييرات الشاشة
    this.monitorScreenChanges();
}

// كشف أدوات المطور
detectDevTools() {
    const threshold = 160;
    
    setInterval(() => {
        const widthDiff = window.outerWidth - window.innerWidth;
        const heightDiff = window.outerHeight - window.innerHeight;
        
        if (widthDiff > threshold || heightDiff > threshold) {
            console.warn('تم اكتشاف أدوات المطور');
            this.showProtectionOverlay();
            if (this.videoPlayer) this.videoPlayer.pause();
            this.logSecurityEvent('devtools_detected', {
                widthDiff,
                heightDiff,
                timestamp: new Date().toISOString()
            });
        }
    }, 1000);
}

// منع Screen Capture API
preventScreenCaptureAPI() {
    if (navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) {
        const originalGetDisplayMedia = navigator.mediaDevices.getDisplayMedia;
        
        navigator.mediaDevices.getDisplayMedia = async function(constraints) {
            this.logSecurityEvent('screen_capture_attempt', {
                constraints,
                timestamp: new Date().toISOString()
            });
            
            throw new Error('SCREEN_CAPTURE_BLOCKED: لا يمكن تسجيل الشاشة مع المحتوى المحمي');
        }.bind(this);
    }
}

// كشف محاولات التسجيل
detectRecordingAttempts() {
    // كشف تغييرات في Canvas (مؤشر على التسجيل)
    const originalGetContext = HTMLCanvasElement.prototype.getContext;
    
    HTMLCanvasElement.prototype.getContext = function(contextType, contextAttributes) {
        const context = originalGetContext.call(this, contextType, contextAttributes);
        
        if (contextType === '2d' || contextType === 'webgl') {
            this.logSecurityEvent('canvas_access_attempt', {
                contextType,
                timestamp: new Date().toISOString()
            });
        }
        
        return context;
    };
}

// مراقبة تغييرات الشاشة
monitorScreenChanges() {
    let lastScreenState = {
        width: window.innerWidth,
        height: window.innerHeight,
        orientation: window.screen.orientation.type
    };
    
    setInterval(() => {
        const currentState = {
            width: window.innerWidth,
            height: window.innerHeight,
            orientation: window.screen.orientation.type
        };
        
        if (JSON.stringify(lastScreenState) !== JSON.stringify(currentState)) {
            this.logSecurityEvent('screen_change_detected', {
                previous: lastScreenState,
                current: currentState,
                timestamp: new Date().toISOString()
            });
            
            if (this.videoPlayer && !this.videoPlayer.paused()) {
                this.showProtectionOverlay();
                setTimeout(() => {
                    this.hideProtectionOverlay();
                }, 2000);
            }
        }
        
        lastScreenState = currentState;
    }, 1000);
}
// دالة لإنشاء علامة مائية ديناميكية
generateDynamicWatermark() {
    const timestamp = new Date().toISOString();
    const userIP = '192.168.1.1'; // يمكن الحصول على IP حقيقي
    const deviceId = this.generateDeviceFingerprint();
    const sessionId = this.generateSessionId();
    
    return `
        <div class="watermark-segment" style="opacity: 0.15;">
            <div>${this.userData?.full_name || 'طالب'}</div>
            <div>ID: ${this.userData?.id || 'N/A'}</div>
            <div>${timestamp}</div>
            <div>${sessionId}</div>
            <div>${deviceId}</div>
        </div>
    `;
}

// تفعيل العلامة المائية الديناميكية
enableForensicWatermark() {
    const watermarkContainer = document.querySelector('.forensic-watermark .watermark-content');
    if (!watermarkContainer) return;
    
    let position = 0;
    const positions = [
        { top: '10%', left: '5%' },
        { top: '10%', right: '5%' },
        { bottom: '10%', left: '5%' },
        { bottom: '10%', right: '5%' },
        { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' },
        { top: '20%', left: '20%' },
        { top: '20%', right: '20%' },
        { bottom: '20%', left: '20%' },
        { bottom: '20%', right: '20%' }
    ];
    
    // تحريك العلامة المائية كل 30 ثانية
    setInterval(() => {
        watermarkContainer.style.transition = 'all 1s ease-in-out';
        position = (position + 1) % positions.length;
        const pos = positions[position];
        
        Object.keys(pos).forEach(key => {
            watermarkContainer.style[key] = pos[key];
        });
        
        // تحديث الوقت في العلامة المائية
        const timeElement = watermarkContainer.querySelector('div:nth-child(3)');
        if (timeElement) {
            timeElement.textContent = new Date().toLocaleString('ar-EG');
        }
    }, 30000);
}

// توليد بصمة الجهاز
generateDeviceFingerprint() {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const txt = 'abz12#@';
    
    ctx.textBaseline = "top";
    ctx.font = "14px 'Arial'";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "#f60";
    ctx.fillRect(125,1,62,20);
    ctx.fillStyle = "#069";
    ctx.fillText(txt, 2, 15);
    ctx.fillStyle = "rgba(102, 204, 0, 0.7)";
    ctx.fillText(txt, 4, 17);
    
    const fingerprint = canvas.toDataURL();
    return btoa(fingerprint).substring(0, 16);
}

// توليد معرف الجلسة
generateSessionId() {
    return 'SID-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
}
updateRank() {
    // تحديث الترتيب بناءً على النقاط
    const allStudents = [...this.experimentalData.leaderboard];
    
    // تحديث نقاط المستخدم في القائمة
    const currentUser = allStudents.find(s => s.id === 3); // ID المستخدم
    if (currentUser) {
        currentUser.points = this.userPoints;
        currentUser.videos_watched = this.watchedVideosCount;
        currentUser.videos_purchased = this.purchasedVideosCount;
    }
    
    // إعادة الترتيب تنازلياً حسب النقاط
    allStudents.sort((a, b) => b.points - a.points);
    
    // تحديث الترتيب الحالي
    const rankIndex = allStudents.findIndex(s => s.id === 3) + 1;
    this.userRank = rankIndex;
    
    // تحديث المتصدرين (أول 10 فقط)
    this.experimentalData.leaderboard = allStudents.slice(0, 10);
}
}

// تهيئة لوحة الطالب عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    window.studentDashboard = new ModernStudentDashboard();
});
// بيانات الطلاب (محاكاة)
const studentsData = {
    // بيانات المستخدم الحالي
    currentUser: {
        id: 1001,
        full_name: "أحمد محمد",
        grade: 10,
        points: 4500,
        videos_watched: 120,
        videos_purchased: 45,
        avatar_url: null
    },
    
    // بيانات الطلاب
    students: [
        { id: 1, full_name: "محمد علي", grade: 12, points: 5200, videos_watched: 145, videos_purchased: 50 },
        { id: 2, full_name: "فاطمة حسن", grade: 11, points: 5100, videos_watched: 138, videos_purchased: 48 },
        { id: 3, full_name: "خالد أحمد", grade: 10, points: 4800, videos_watched: 125, videos_purchased: 46 },
        { id: 4, full_name: "سارة عبدالله", grade: 12, points: 4750, videos_watched: 130, videos_purchased: 42 },
        { id: 5, full_name: "عمر محمد", grade: 11, points: 4600, videos_watched: 122, videos_purchased: 44 },
        { id: 6, full_name: "نورة خالد", grade: 10, points: 4550, videos_watched: 118, videos_purchased: 40 },
        { id: 7, full_name: "يوسف سعيد", grade: 12, points: 4400, videos_watched: 115, videos_purchased: 38 },
        { id: 8, full_name: "لمى فارس", grade: 11, points: 4300, videos_watched: 112, videos_purchased: 36 },
        { id: 9, full_name: "زيد عمر", grade: 10, points: 4200, videos_watched: 110, videos_purchased: 35 },
        { id: 10, full_name: "هديل وائل", grade: 12, points: 4100, videos_watched: 108, videos_purchased: 34 }
    ],
    
    // طلبات التسجيل
    registrationRequests: [
        { id: 1, full_name: "ريماس نواف", grade: 10, email: "reemas@example.com", phone: "0501234567", date: "2023-10-15", status: "pending" },
        { id: 2, full_name: "تركي فهد", grade: 11, email: "turki@example.com", phone: "0557654321", date: "2023-10-14", status: "pending" },
        { id: 3, full_name: "الجوهرة محمد", grade: 12, email: "aljohara@example.com", phone: "0569876543", date: "2023-10-13", status: "pending" },
        { id: 4, full_name: "فيصل ناصر", grade: 10, email: "faisal@example.com", phone: "0543210987", date: "2023-10-12", status: "pending" }
    ]
};

// كائن التطبيق الرئيسي
const StudentsApp = {
    // تهيئة التطبيق
    init: function() {
        this.currentYearFilter = 'all';
        this.currentView = 'table';
        
        // تحميل البيانات
        this.loadStudentsData();
        this.setupEventListeners();
        this.renderLeaderboard();
        this.renderRegistrationRequests();
        
        // إضافة المستخدم الحالي لقائمة الطلاب إذا لم يكن موجودًا
        this.addCurrentUserToLeaderboard();
    },
    
    // تحميل بيانات الطلاب
    loadStudentsData: function() {
        // ترتيب الطلاب حسب النقاط (تنازليًا)
        this.allStudents = [...studentsData.students].sort((a, b) => b.points - a.points);
        
        // إضافة المستخدم الحالي إذا لم يكن موجودًا
        const currentUserExists = this.allStudents.some(student => student.id === studentsData.currentUser.id);
        if (!currentUserExists) {
            this.allStudents.push(studentsData.currentUser);
            this.allStudents.sort((a, b) => b.points - a.points);
        }
        
        this.registrationRequests = [...studentsData.registrationRequests];
    },
    
    // إعداد مستمعي الأحداث
    setupEventListeners: function() {
        // أزرار التبويب
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tabId = e.target.dataset.tab;
                this.switchTab(tabId);
            });
        });
        
        // فلترة السنوات
        document.querySelectorAll('.year-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const year = e.target.dataset.year;
                this.filterByYear(year);
            });
        });
        
        // أزرار عرض الجدول/البطاقات
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const viewType = e.target.dataset.view;
                this.switchView(viewType);
            });
        });
        
        // أزرار طلبات التسجيل
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-accept')) {
                const requestId = parseInt(e.target.closest('.request-card').dataset.id);
                this.handleRequest(requestId, 'accepted');
            }
            
            if (e.target.classList.contains('btn-reject')) {
                const requestId = parseInt(e.target.closest('.request-card').dataset.id);
                this.handleRequest(requestId, 'rejected');
            }
            
            if (e.target.classList.contains('btn-show-table')) {
                const requestId = parseInt(e.target.closest('.request-card').dataset.id);
                this.showRequestInTable(requestId);
            }
        });
        
        // زر العودة للأعلى
        const backToTopBtn = document.querySelector('.back-to-top');
        if (backToTopBtn) {
            backToTopBtn.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
            
            window.addEventListener('scroll', () => {
                if (window.scrollY > 300) {
                    backToTopBtn.classList.add('visible');
                } else {
                    backToTopBtn.classList.remove('visible');
                }
            });
        }
        
        // زر الإعدادات في الجدول
        document.addEventListener('click', (e) => {
            if (e.target.closest('.settings-btn')) {
                const studentId = parseInt(e.target.closest('tr').dataset.id);
                this.showStudentSettings(studentId);
            }
        });
    },
    
    // تبديل التبويب
    switchTab: function(tabId) {
        // تحديد الأزرار النشطة
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        document.querySelector(`.tab-btn[data-tab="${tabId}"]`).classList.add('active');
        
        // إظهار/إخفاء المحتوى
        document.querySelectorAll('.tab-content').forEach(content => {
            content.style.display = 'none';
        });
        
        document.getElementById(`${tabId}-tab`).style.display = 'block';
        
        // إذا كان التبويب هو "طلبات التسجيل"، قم بتحديث القائمة
        if (tabId === 'requests') {
            this.renderRegistrationRequests();
        }
    },
    
    // تصفية حسب السنة
    filterByYear: function(year) {
        this.currentYearFilter = year;
        
        // تحديد الأزرار النشطة
        document.querySelectorAll('.year-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        document.querySelector(`.year-btn[data-year="${year}"]`).classList.add('active');
        
        // إعادة عرض جدول التصنيف
        this.renderLeaderboard();
    },
    
    // تبديل طريقة العرض
    switchView: function(viewType) {
        this.currentView = viewType;
        
        // تحديد الأزرار النشطة
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        document.querySelector(`.view-btn[data-view="${viewType}"]`).classList.add('active');
        
        // تغيير طريقة العرض
        const tableBody = document.querySelector('.leaderboard-table tbody');
        if (viewType === 'cards') {
            // تحويل الجدول إلى بطاقات (للتوسع المستقبلي)
            console.log('تغيير العرض إلى البطاقات');
        } else {
            // التأكد من أن الجدول معروض
            tableBody.style.display = '';
        }
    },
    
    // إضافة المستخدم الحالي لقائمة الطلاب
    addCurrentUserToLeaderboard: function() {
        // التأكد من وجود المستخدم الحالي في القائمة
        const userIndex = this.allStudents.findIndex(s => s.id === studentsData.currentUser.id);
        if (userIndex === -1) {
            this.allStudents.push(studentsData.currentUser);
            this.allStudents.sort((a, b) => b.points - a.points);
        }
    },
    
    // عرض جدول التصنيف
    renderLeaderboard: function() {
        const leaderboardContainer = document.querySelector('.leaderboard-table tbody');
        if (!leaderboardContainer) return;
        
        // تصفية الطلاب حسب السنة المحددة
        let filteredStudents = [...this.allStudents];
        if (this.currentYearFilter !== 'all') {
            filteredStudents = filteredStudents.filter(student => 
                student.grade.toString() === this.currentYearFilter
            );
        }
        
        // ترتيب الطلاب حسب النقاط
        filteredStudents.sort((a, b) => b.points - a.points);
        
        // إنشاء الصفوف
        const rowsHtml = filteredStudents.map((student, index) => {
            const rank = index + 1;
            const rankClass = rank === 1 ? 'rank-1' : 
                            rank === 2 ? 'rank-2' : 
                            rank === 3 ? 'rank-3' : 'rank-other';
            
            const isCurrentUser = student.id === studentsData.currentUser.id;
            const rowClass = isCurrentUser ? 'current-user' : '';
            
            // تحديد صورة الطالب
            let avatarUrl;
            if (isCurrentUser && studentsData.currentUser.avatar_url) {
                avatarUrl = studentsData.currentUser.avatar_url;
            } else {
                // صور افتراضية مختلفة لكل طالب
                const avatarSeed = 1000 + student.id;
                avatarUrl = `https://i.pravatar.cc/100?img=${avatarSeed % 70}`;
            }
            
            // اسم الصف الدراسي
            const gradeName = this.getGradeName(student.grade);
            
            return `
                <tr class="${rowClass}" data-id="${student.id}">
                    <td>
                        <div class="rank-badge ${rankClass}">${rank}</div>
                    </td>
                    <td>
                        <div class="student-info">
                            <div class="student-avatar">
                                <img src="${avatarUrl}" 
                                     alt="${student.full_name}"
                                     onerror="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(student.full_name)}&background=random&color=fff&size=100'"
                                     style="${isCurrentUser ? 'border: 3px solid #3498db;' : ''}">
                            </div>
                            <div>
                                <div class="student-name">
                                    ${isCurrentUser ? '<i class="fas fa-user-circle" style="color: #3498db; margin-left: 5px;"></i>' : ''}
                                    ${student.full_name}
                                    ${isCurrentUser ? '<span style="color: #3498db; font-size: 0.8rem; margin-right: 10px;">(أنت)</span>' : ''}
                                </div>
                                <div style="font-size: 0.9rem; color: #666;">
                                    ${student.email || 'student@example.com'}
                                </div>
                            </div>
                        </div>
                    </td>
                    <td>${gradeName}</td>
                    <td><strong style="color: var(--primary-color);">${student.points.toLocaleString()}</strong></td>
                    <td>${student.videos_watched}</td>
                    <td>${student.videos_purchased}</td>
                    <td>
                        <button class="settings-btn" title="إعدادات الطالب">
                            <i class="fas fa-cog"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
        
        leaderboardContainer.innerHTML = rowsHtml;
        
        // تحديث عدد الطلاب المعروضين
        const countElement = document.querySelector('.students-count');
        if (countElement) {
            countElement.textContent = `(${filteredStudents.length} طالب)`;
        }
    },
    
    // عرض طلبات التسجيل
    renderRegistrationRequests: function() {
        const requestsContainer = document.querySelector('.requests-grid');
        if (!requestsContainer) return;
        
        // تصفية الطلبات المعلقة فقط
        const pendingRequests = this.registrationRequests.filter(request => request.status === 'pending');
        
        if (pendingRequests.length === 0) {
            requestsContainer.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #666;">
                    <i class="fas fa-inbox" style="font-size: 48px; margin-bottom: 15px; color: #ddd;"></i>
                    <h3>لا توجد طلبات تسجيل جديدة</h3>
                    <p>جميع طلبات التسجيل تمت معالجتها</p>
                </div>
            `;
            return;
        }
        
        const requestsHtml = pendingRequests.map(request => {
            const gradeName = this.getGradeName(request.grade);
            const dateFormatted = new Date(request.date).toLocaleDateString('ar-SA');
            
            return `
                <div class="request-card" data-id="${request.id}">
                    <div class="request-header">
                        <div>
                            <h3 style="color: var(--primary-color); margin-bottom: 5px;">${request.full_name}</h3>
                            <div style="color: #666; font-size: 0.9rem;">${gradeName}</div>
                        </div>
                        <div class="request-date">${dateFormatted}</div>
                    </div>
                    
                    <div class="request-student-info">
                        <div style="flex: 1;">
                            <div style="margin-bottom: 8px;">
                                <i class="fas fa-envelope" style="color: #666; margin-left: 8px;"></i>
                                ${request.email}
                            </div>
                            <div>
                                <i class="fas fa-phone" style="color: #666; margin-left: 8px;"></i>
                                ${request.phone}
                            </div>
                        </div>
                    </div>
                    
                    <div style="margin-top: 15px; padding-top: 15px; border-top: 1px solid #eee;">
                        <h4 style="margin-bottom: 10px; color: #555;">معلومات إضافية:</h4>
                        <p style="color: #666; font-size: 0.9rem;">
                            قدم الطالب طلب الانضمام إلى المنصة. يرجى مراجعة المعلومات وقبول أو رفض الطلب.
                        </p>
                    </div>
                    
                    <div class="request-actions">
                        <button class="btn btn-show-table">
                            <i class="fas fa-table"></i> عرض في جدول
                        </button>
                        <button class="btn btn-reject">
                            <i class="fas fa-times"></i> رفض
                        </button>
                        <button class="btn btn-accept">
                            <i class="fas fa-check"></i> قبول
                        </button>
                    </div>
                </div>
            `;
        }).join('');
        
        requestsContainer.innerHTML = requestsHtml;
        
        // تحديث عدد الطلبات
        const countElement = document.querySelector('.requests-count');
        if (countElement) {
            countElement.textContent = `(${pendingRequests.length} طلب)`;
        }
    },
    
    // معالجة طلب التسجيل
    handleRequest: function(requestId, action) {
        const requestIndex = this.registrationRequests.findIndex(req => req.id === requestId);
        if (requestIndex === -1) return;
        
        // تحديث حالة الطلب
        this.registrationRequests[requestIndex].status = action;
        
        // إذا تم القبول، أضف الطالب إلى قائمة الطلاب
        if (action === 'accepted') {
            const request = this.registrationRequests[requestIndex];
            const newStudent = {
                id: 1000 + requestId, // ID جديد
                full_name: request.full_name,
                grade: request.grade,
                points: Math.floor(Math.random() * 1000) + 1000, // نقاط عشوائية
                videos_watched: 0,
                videos_purchased: 0
            };
            
            this.allStudents.push(newStudent);
            this.allStudents.sort((a, b) => b.points - a.points);
            
            // عرض رسالة نجاح
            this.showNotification(`تم قبول طلب التسجيل لـ ${request.full_name} بنجاح`, 'success');
            
            // تحديث جدول التصنيف
            this.renderLeaderboard();
        } else {
            // عرض رسالة رفض
            this.showNotification(`تم رفض طلب التسجيل لـ ${this.registrationRequests[requestIndex].full_name}`, 'error');
        }
        
        // إعادة عرض طلبات التسجيل
        this.renderRegistrationRequests();
        
        // إزالة البطاقة من الواجهة
        const requestCard = document.querySelector(`.request-card[data-id="${requestId}"]`);
        if (requestCard) {
            requestCard.style.opacity = '0.5';
            requestCard.style.pointerEvents = 'none';
            
            setTimeout(() => {
                if (requestCard.parentNode) {
                    requestCard.parentNode.removeChild(requestCard);
                }
            }, 500);
        }
    },
    
    // عرض الطلب في جدول
    showRequestInTable: function(requestId) {
        const request = this.registrationRequests.find(req => req.id === requestId);
        if (!request) return;
        
        // الانتقال لتبويب الطلاب
        this.switchTab('students');
        
        // تمييز صف معين (للتوسع المستقبلي)
        this.showNotification(`تم فتح معلومات ${request.full_name} في قسم الطلاب`, 'info');
    },
    
    // عرض إعدادات الطالب
    showStudentSettings: function(studentId) {
        const student = this.allStudents.find(s => s.id === studentId);
        if (!student) return;
        
        // في التطبيق الحقيقي، يمكن فتح نافذة منبثقة أو صفحة إعدادات
        this.showNotification(`فتح إعدادات الطالب: ${student.full_name}`, 'info');
        
        // عرض معلومات الطالب في نافذة منبثقة (محاكاة)
        const settingsHtml = `
            <div style="padding: 20px; max-width: 500px;">
                <h3 style="color: var(--primary-color); margin-bottom: 20px; border-bottom: 1px solid #eee; padding-bottom: 10px;">
                    <i class="fas fa-user-cog" style="margin-left: 10px;"></i>
                    إعدادات الطالب: ${student.full_name}
                </h3>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 20px;">
                    <div>
                        <label style="display: block; margin-bottom: 5px; color: #666;">الاسم الكامل</label>
                        <input type="text" value="${student.full_name}" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px;">
                    </div>
                    
                    <div>
                        <label style="display: block; margin-bottom: 5px; color: #666;">الصف الدراسي</label>
                        <select style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px;">
                            <option value="10" ${student.grade === 10 ? 'selected' : ''}>الصف العاشر</option>
                            <option value="11" ${student.grade === 11 ? 'selected' : ''}>الصف الحادي عشر</option>
                            <option value="12" ${student.grade === 12 ? 'selected' : ''}>الصف الثاني عشر</option>
                        </select>
                    </div>
                </div>
                
                <div style="margin-bottom: 20px;">
                    <label style="display: block; margin-bottom: 5px; color: #666;">البريد الإلكتروني</label>
                    <input type="email" value="${student.email || 'student@example.com'}" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px;">
                </div>
                
                <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 30px;">
                    <button onclick="StudentsApp.closeSettings()" style="padding: 10px 20px; border: 1px solid #ddd; background: #f5f5f5; border-radius: 5px; cursor: pointer;">
                        إلغاء
                    </button>
                    <button onclick="StudentsApp.saveStudentSettings(${studentId})" style="padding: 10px 20px; background: var(--secondary-color); color: white; border: none; border-radius: 5px; cursor: pointer;">
                        حفظ التغييرات
                    </button>
                </div>
            </div>
        `;
        
        // إنشاء نافذة منبثقة
        this.createModal(settingsHtml, 'إعدادات الطالب');
    },
    
    // إنشاء نافذة منبثقة
    createModal: function(content, title) {
        // إزالة أي نافذة منبثقة سابقة
        const existingModal = document.getElementById('student-settings-modal');
        if (existingModal) {
            existingModal.remove();
        }
        
        // إنشاء النافذة المنبثقة
        const modalHtml = `
            <div id="student-settings-modal" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000;">
                <div style="background: white; border-radius: 10px; max-width: 90%; max-height: 90%; overflow-y: auto; box-shadow: 0 10px 30px rgba(0,0,0,0.2);">
                    ${content}
                </div>
            </div>
        `;
        
        // إضافة النافذة للصفحة
        document.body.insertAdjacentHTML('beforeend', modalHtml);
        
        // إغلاق النافذة عند النقر خارجها
        const modal = document.getElementById('student-settings-modal');
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeSettings();
            }
        });
    },
    
    // إغلاق إعدادات الطالب
    closeSettings: function() {
        const modal = document.getElementById('student-settings-modal');
        if (modal) {
            modal.remove();
        }
    },
    
    // حفظ إعدادات الطالب
    saveStudentSettings: function(studentId) {
        // في التطبيق الحقيقي، هنا يتم حفظ التغييرات في قاعدة البيانات
        const student = this.allStudents.find(s => s.id === studentId);
        if (student) {
            this.showNotification(`تم حفظ إعدادات الطالب ${student.full_name} بنجاح`, 'success');
        }
        
        this.closeSettings();
        this.renderLeaderboard(); // تحديث الجدول
    },
    
    // عرض الإشعارات
    showNotification: function(message, type) {
        // إنشاء عنصر الإشعار
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            left: 20px;
            padding: 15px 20px;
            border-radius: 5px;
            color: white;
            font-weight: 600;
            z-index: 9999;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            animation: slideIn 0.3s ease;
        `;
        
        // تحديد اللون حسب نوع الإشعار
        if (type === 'success') {
            notification.style.background = 'var(--success-color)';
        } else if (type === 'error') {
            notification.style.background = 'var(--accent-color)';
        } else {
            notification.style.background = 'var(--secondary-color)';
        }
        
        notification.textContent = message;
        
        // إضافة الإشعار للصفحة
        document.body.appendChild(notification);
        
        // إزالة الإشعار بعد 3 ثوان
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
        
        // إضافة أنيميشن إذا لم يكن موجودًا
        if (!document.getElementById('notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideIn {
                    from { transform: translateX(-100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOut {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(-100%); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
    },
    
    // الحصول على اسم الصف الدراسي
    getGradeName: function(grade) {
        const grades = {
            10: "الصف العاشر",
            11: "الصف الحادي عشر", 
            12: "الصف الثاني عشر"
        };
        return grades[grade] || `الصف ${grade}`;
    }
};

// تهيئة التطبيق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    StudentsApp.init();
});

// تصدير الكائن للتجريب في وحدة التحكم
window.StudentsApp = StudentsApp;