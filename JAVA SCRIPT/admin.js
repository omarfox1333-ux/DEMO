document.addEventListener('DOMContentLoaded', function() {
    // ===== متغيرات النظام =====
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const mainContent = document.getElementById('mainContent');
    const mobileNav = document.getElementById('mobileNav');
    
    // المراجع للـ Modals
    const codeModal = document.getElementById('codeModal');
    const deleteModal = document.getElementById('deleteModal');
    const videoModal = document.getElementById('videoModal');
    const studentSettingsModal = document.getElementById('studentSettingsModal');
    const confirmActionModal = document.getElementById('confirmActionModal');
    
    // ===== بيانات النظام =====
    
    // بيانات الفيديوهات
    const sampleVideos = [
        {
            id: 1,
            title: "الرياضيات - الجبر المتقدم",
            description: "شرح مفصل لأسس الجبر المتقدم مع أمثلة تطبيقية",
            thumbnail: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
            grade: "الصف الأول الثانوي",
            views: 1247,
            date: "2023-10-15",
            status: "public",
            type: "free",
            duration: "45:30",
            size: "245 MB"
        },
        {
            id: 2,
            title: "الفيزياء - القوى والحركة",
            description: "دراسة شاملة لمبادئ القوى والحركة في الفيزياء الكلاسيكية",
            thumbnail: "https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
            grade: "الصف الثاني الثانوي",
            views: 892,
            date: "2023-10-10",
            status: "private",
            type: "code",
            accessCode: "PHYS2023",
            duration: "38:15",
            size: "198 MB"
        },
        {
            id: 3,
            title: "الكيمياء - التفاعلات الكيميائية",
            description: "شرح أنواع التفاعلات الكيميائية وتطبيقاتها العملية",
            thumbnail: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
            grade: "الصف الثالث الثانوي",
            views: 1563,
            date: "2023-10-05",
            status: "public",
            type: "free",
            duration: "52:45",
            size: "312 MB"
        },
        {
            id: 4,
            title: "الأحياء - الخلية الحية",
            description: "دراسة متعمقة لمكونات الخلية الحية ووظائفها",
            thumbnail: "https://images.unsplash.com/photo-1530021232320-687d8e3dba54?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
            grade: "الصف الأول الثانوي",
            views: 743,
            date: "2023-10-01",
            status: "private",
            type: "code",
            accessCode: "BIO101",
            duration: "41:20",
            size: "223 MB"
        },
        {
            id: 5,
            title: "اللغة العربية - النحو والصرف",
            description: "قواعد النحو والصرف مع تدريبات عملية",
            thumbnail: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
            grade: "الصف الثاني الثانوي",
            views: 1025,
            date: "2023-09-28",
            status: "public",
            type: "free",
            duration: "36:50",
            size: "189 MB"
        },
        {
            id: 6,
            title: "اللغة الإنجليزية - Grammar Advanced",
            description: "Advanced English grammar lessons with practical exercises",
            thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
            grade: "الصف الثالث الثانوي",
            views: 934,
            date: "2023-09-25",
            status: "private",
            type: "code",
            accessCode: "ENG2023",
            duration: "48:10",
            size: "267 MB"
        }
    ];
    
    // بيانات الطلاب
  // بيانات الطلاب (محدثة بإضافة نظام التعليم)
const sampleStudents = [
    {
        id: 1,
        name: "أحمد محمد علي",
        phone: "01012345678",
        parentPhone: "01123456789",
        email: "ahmed.mohamed@example.com",
        grade: "الصف الأول الثانوي",
        educationType: "مركز",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        password: "Ahmed@2023",
        videosPurchased: 15,
        points: 1250,
        rank: "المستوى الذهبي",
        watchedVideos: 42,
        totalVideos: 50,
        status: "active",
        registrationDate: "2023-09-01",
        lastLogin: "2023-10-20 14:30"
    },
    {
        id: 2,
        name: "سارة خالد حسن",
        phone: "01234567890",
        parentPhone: "01098765432",
        email: "sara.khaled@example.com",
        grade: "الصف الثاني الثانوي",
        educationType: "أونلاين",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b786d4d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        password: "Sara@2023",
        videosPurchased: 22,
        points: 1850,
        rank: "المستوى الماسي",
        watchedVideos: 38,
        totalVideos: 40,
        status: "active",
        registrationDate: "2023-08-15",
        lastLogin: "2023-10-19 10:15"
    },
    {
        id: 3,
        name: "عمر إبراهيم سعيد",
        phone: "01111223344",
        parentPhone: "01222333444",
        email: "omar.ibrahim@example.com",
        grade: "الصف الثالث الثانوي",
        educationType: "مركز",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        password: "Omar@2023",
        videosPurchased: 18,
        points: 1500,
        rank: "المستوى الذهبي",
        watchedVideos: 30,
        totalVideos: 45,
        status: "banned",
        registrationDate: "2023-09-10",
        lastLogin: "2023-10-18 16:45"
    },
    {
        id: 4,
        name: "فاطمة محمود عبدالله",
        phone: "01055556666",
        parentPhone: "01166667777",
        email: "fatma.mahmoud@example.com",
        grade: "الصف الأول الثانوي",
        educationType: "أونلاين",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        password: "Fatma@2023",
        videosPurchased: 12,
        points: 980,
        rank: "المستوى الفضي",
        watchedVideos: 25,
        totalVideos: 35,
        status: "active",
        registrationDate: "2023-10-01",
        lastLogin: "2023-10-20 09:20"
    },
    {
        id: 5,
        name: "يوسف أحمد مصطفى",
        phone: "01277778888",
        parentPhone: "01088889999",
        email: "youssef.ahmed@example.com",
        grade: "الصف الثاني الثانوي",
        educationType: "مركز",
        avatar: "https://images.unsplash.com/photo-1507591064344-4c6ce005-128?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        password: "Youssef@2023",
        videosPurchased: 25,
        points: 2100,
        rank: "المستوى الماسي",
        watchedVideos: 48,
        totalVideos: 55,
        status: "active",
        registrationDate: "2023-07-20",
        lastLogin: "2023-10-19 18:30"
    },
    {
        id: 6,
        name: "نورا سعيد محمد",
        phone: "01199990000",
        parentPhone: "01200001111",
        email: "nora.saeed@example.com",
        grade: "الصف الثالث الثانوي",
        educationType: "أونلاين",
        avatar: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        password: "Nora@2023",
        videosPurchased: 20,
        points: 1750,
        rank: "المستوى الذهبي",
        watchedVideos: 35,
        totalVideos: 48,
        status: "inactive",
        registrationDate: "2023-08-25",
        lastLogin: "2023-10-15 12:10"
    }
];
    
    // ===== متغيرات الحالة =====
    let currentVideos = [...sampleVideos];
    let currentStudents = [...sampleStudents];
    let currentFilter = 'all';
    let currentStudentFilter = 'all';
    let currentSearch = '';
    let currentStudentSearch = '';
    let currentVideoId = null;
    let currentVideoForDelete = null;
    let currentStudentForSettings = null;
    
    // ===== تهيئة النظام =====
    
    // تبديل عرض/إخفاء الشريط الجانبي
    sidebarToggle.addEventListener('click', function() {
        sidebar.classList.toggle('active');
    });
    
    // إغلاق الشريط الجانبي عند النقر خارجها (للأجهزة المحمولة)
    document.addEventListener('click', function(event) {
        if (window.innerWidth <= 992) {
            if (!sidebar.contains(event.target) && 
                !sidebarToggle.contains(event.target) && 
                sidebar.classList.contains('active')) {
                sidebar.classList.remove('active');
            }
        }
    });
    
    // محاكاة تحميل المحتوى الديناميكي
    const navItems = document.querySelectorAll('.sidebar-nav a, .mobile-bottom-nav a');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // إزالة النشاط من جميع العناصر
            navItems.forEach(navItem => {
                navItem.classList.remove('active');
                if (navItem.parentElement.classList.contains('nav-item')) {
                    navItem.parentElement.classList.remove('active');
                }
            });
            
            // إضافة النشاط للعنصر الحالي
            this.classList.add('active');
            if (this.parentElement.classList.contains('nav-item')) {
                this.parentElement.classList.add('active');
            }
            
            // محاكاة تغيير المحتوى بناءً على الصفحة المحددة
            const pageTitle = this.querySelector('span').textContent;
            loadPageContent(pageTitle);
            
            // إغلاق الشريط الجانبي على الأجهزة المحمولة بعد اختيار عنصر
            if (window.innerWidth <= 992) {
                sidebar.classList.remove('active');
            }
        });
    });
    
    // تهيئة الـ Modals
    initModals();
    
    // ===== دوال تحميل الصفحات =====
    
    function loadPageContent(page) {
        switch(page) {
            case 'الإحصائيات':
                showStatsContent();
                break;
            case 'الطلاب':
                showStudentsContent();
                break;
            case 'طلبات التسجيل':
                showRegistrationRequests();
                break;
            case 'رفع فيديو':
                showUploadVideo();
                break;
            case 'قائمة الفيديوهات':
                showVideosList();
                break;
            case 'التصنيف':
                showRankings();
                break;
            case 'إعدادات الموقع':
                showSettings();
                break;
            default:
                showDashboard();
        }
    }
    
    // ===== صفحة الإحصائيات =====
    
    function showStatsContent() {
        mainContent.innerHTML = `
    
            <section class="stats-section">
                
                <div class="stats-cards">
                    <div class="stat-card">
                        <div class="stat-icon">
                            <i class="fas fa-video"></i>
                        </div>
                        <div class="stat-info">
                            <h4>إجمالي الفيديوهات</h4>
                            <p class="stat-number">${sampleVideos.length}</p>
                        </div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-icon">
                            <i class="fas fa-users"></i>
                        </div>
                        <div class="stat-info">
                            <h4>إجمالي الطلاب</h4>
                            <p class="stat-number">${sampleStudents.length}</p>
                        </div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-icon">
                            <i class="fas fa-eye"></i>
                        </div>
                        <div class="stat-info">
                            <h4>إجمالي المشاهدات</h4>
                            <p class="stat-number">${calculateTotalVideoViews()}</p>
                        </div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-icon">
                            <i class="fas fa-graduation-cap"></i>
                        </div>
                        <div class="stat-info">
                            <h4>طلبات التسجيل</h4>
                            <p class="stat-number">24</p>
                        </div>
                    </div>
                </div>
                <div class="content-section" style="margin-top: 30px;">
                    <h3 class="section-title">إحصائيات مفصلة لكل صف</h3>
                    <div class="stats-details">
                        <div class="stats-grid">
                            <div class="stat-box">
                                <div class="stat-number">${countVideosByGrade('الصف الأول الثانوي')}</div>
                                <div class="stat-label">فيديوهات الصف الأول</div>
                            </div>
                            <div class="stat-box">
                                <div class="stat-number">${countVideosByGrade('الصف الثاني الثانوي')}</div>
                                <div class="stat-label">فيديوهات الصف الثاني</div>
                            </div>
                            <div class="stat-box">
                                <div class="stat-number">${countVideosByGrade('الصف الثالث الثانوي')}</div>
                                <div class="stat-label">فيديوهات الصف الثالث</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }
    
    // ===== صفحة الطلاب =====
    
function showStudentsContent() {
    mainContent.innerHTML = `
        <div class="page-header">
            <h2><i class="fas fa-users"></i> إدارة الطلاب</h2>
            <p>عرض وتعديل بيانات الطلاب</p>
        </div>
        
        <!-- شريط التحكم -->
        <section class="content-section students-controls">
            <div class="controls-header">
                <h3 class="section-title">
                    <i class="fas fa-sliders-h"></i> أدوات التحكم
                </h3>
                <div class="search-container">
                    <input type="text" 
                           id="studentSearch" 
                           class="search-input" 
                           placeholder="ابحث عن طالب بالاسم أو البريد الإلكتروني...">
                    <i class="fas fa-search search-icon"></i>
                </div>
            </div>
            
            <div class="controls-main">
                <!-- فلتر الصفوف -->
                <div class="grades-filter">
                    <button class="grade-filter-btn ${currentStudentFilter === 'all' ? 'active' : ''}" data-grade="all">
                        جميع الصفوف
                        <span class="grade-count" id="allCount">${sampleStudents.length}</span>
                    </button>
                    <button class="grade-filter-btn ${currentStudentFilter === 'first' ? 'active' : ''}" data-grade="first">
                        الأول الثانوي
                        <span class="grade-count" id="firstCount">${countStudentsByGrade('الصف الأول الثانوي')}</span>
                    </button>
                    <button class="grade-filter-btn ${currentStudentFilter === 'second' ? 'active' : ''}" data-grade="second">
                        الثاني الثانوي
                        <span class="grade-count" id="secondCount">${countStudentsByGrade('الصف الثاني الثانوي')}</span>
                    </button>
                    <button class="grade-filter-btn ${currentStudentFilter === 'third' ? 'active' : ''}" data-grade="third">
                        الثالث الثانوي
                        <span class="grade-count" id="thirdCount">${countStudentsByGrade('الصف الثالث الثانوي')}</span>
                    </button>
                </div>
                
                <!-- إحصائيات سريعة -->
                <div class="students-stats">
                    <div class="stat-item">
                        <i class="fas fa-user-check" style="color: var(--success);"></i>
                        <span>نشط: <strong id="activeCount">${countStudentsByStatus('active')}</strong></span>
                    </div>
                    <div class="stat-item">
                        <i class="fas fa-user-slash" style="color: var(--danger);"></i>
                        <span>محظور: <strong id="bannedCount">${countStudentsByStatus('banned')}</strong></span>
                    </div>
                    <div class="stat-item">
                        <i class="fas fa-user-clock" style="color: var(--warning);"></i>
                        <span>غير نشط: <strong id="inactiveCount">${countStudentsByStatus('inactive')}</strong></span>
                    </div>
                </div>
            </div>
        </section>
        
        <!-- قائمة الطلاب -->
        <section class="content-section">
            <h3 class="section-title">
                <i class="fas fa-list"></i> قائمة الطلاب
                <span class="stat-value">${currentStudents.length} طالب</span>
            </h3>
            
            <div class="students-grid" id="studentsGrid">
                ${renderStudents(currentStudents)}
            </div>
            
            <!-- لا يوجد طلاب -->
            ${currentStudents.length === 0 ? `
                <div class="no-students">
                    <i class="fas fa-user-slash"></i>
                    <h3>لا توجد نتائج</h3>
                    <p>لم يتم العثور على طلاب تطابق معايير البحث</p>
                </div>
            ` : ''}
        </section>
    `;
    
    // بعد عرض المحتوى، ننشئ الـ modal ديناميكياً إذا لم يكن موجوداً
    createStudentSettingsModalIfNeeded();
    
    initStudentsPage();
}

function createStudentSettingsModalIfNeeded() {
    // إذا كان الـ modal غير موجود، ننشئه
    if (!document.getElementById('studentSettingsModal')) {
        const modalHTML = `
        <div class="modal" id="studentSettingsModal">
            <div class="modal-content settings-modal">
                <div class="modal-header">
                    <h3><i class="fas fa-user-cog"></i> إعدادات الطالب</h3>
                    <button class="modal-close close-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="settings-tabs">
                        <button class="settings-tab active" data-tab="account">
                            <i class="fas fa-user-circle"></i> معلومات الحساب
                        </button>
                        <button class="settings-tab" data-tab="password">
                            <i class="fas fa-key"></i> تغيير كلمة المرور
                        </button>
                        <button class="settings-tab" data-tab="actions">
                            <i class="fas fa-exclamation-triangle"></i> إجراءات
                        </button>
                    </div>
                    
                    <div class="settings-content">
                        <!-- معلومات الحساب -->
                        <div class="settings-section active" id="accountSection">
                            <div class="account-info" id="accountInfoContent">
                                <!-- سيتم تعبئته ديناميكياً -->
                                <div class="no-data">
                                    <i class="fas fa-user"></i>
                                    <p>لم يتم تحميل بيانات الطالب بعد</p>
                                </div>
                            </div>
                        </div>
                        
                        <!-- تغيير كلمة المرور -->
                        <div class="settings-section" id="passwordSection">
                            <div class="form-note">
                                <i class="fas fa-info-circle"></i>
                                <span>يجب أن تكون كلمة المرور الجديدة قوية وتحتوي على 8 أحرف على الأقل</span>
                            </div>
                            <form id="changePasswordForm" class="password-form">
                                <div class="form-group">
                                    <label for="newPassword">
                                        <i class="fas fa-lock"></i> كلمة المرور الجديدة
                                    </label>
                                    <input type="password" id="newPassword" required minlength="8">
                                </div>
                                <div class="form-group">
                                    <label for="confirmPassword">
                                        <i class="fas fa-lock"></i> تأكيد كلمة المرور
                                    </label>
                                    <input type="password" id="confirmPassword" required minlength="8">
                                </div>
                                <div class="form-actions">
                                    <button type="submit" class="btn-primary">
                                        <i class="fas fa-save"></i> حفظ التغييرات
                                    </button>
                                </div>
                            </form>
                        </div>
                        
                        <!-- الإجراءات الخطرة -->
                        <div class="settings-section" id="actionsSection">
                            <div class="danger-actions">
                                <div class="danger-section">
                                    <div class="danger-title">
                                        <i class="fas fa-ban"></i> حظر الحساب
                                    </div>
                                    <p class="danger-description">
                                        سيتم منع الطالب من الدخول إلى حسابه حتى تقوم بإلغاء الحظر.
                                    </p>
                                    <button class="danger-btn" id="banStudentBtn">
                                        <i class="fas fa-ban"></i> حظر الحساب
                                    </button>
                                </div>
                                
                                <div class="danger-section">
                                    <div class="danger-title">
                                        <i class="fas fa-unlock"></i> إلغاء الحظر
                                    </div>
                                    <p class="danger-description">
                                        إعادة تفعيل حساب الطالب للدخول إلى النظام.
                                    </p>
                                    <button class="danger-btn" id="unbanStudentBtn">
                                        <i class="fas fa-unlock"></i> إلغاء الحظر
                                    </button>
                                </div>
                                
                                <div class="danger-section">
                                    <div class="danger-title">
                                        <i class="fas fa-trash-alt"></i> حذف الحساب
                                    </div>
                                    <p class="danger-description">
                                        <strong>تحذير:</strong> هذا الإجراء لا يمكن التراجع عنه.
                                    </p>
                                    <button class="danger-btn" id="deleteStudentBtn">
                                        <i class="fas fa-trash"></i> حذف الحساب
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn-secondary close-modal">إغلاق</button>
                </div>
            </div>
        </div>`;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        // بعد إنشاء الـ modal، نقوم بتهيئة التبويبات والأحداث
        setTimeout(() => {
            initSettingsModalTabs();
        }, 100);
    }
}
    
    // ===== صفحة طلبات التسجيل =====
    
function showRegistrationRequests() {
    // بيانات طلبات التسجيل المعلقة
    const registrationRequests = [
        {
            id: 101,
            name: "محمد أحمد السيد",
            phone: "01011112222",
            parentPhone: "01122223333",
            email: "mohamed.ahmed@example.com",
            grade: "الصف الأول الثانوي",
            educationType: "مركز",
            birthDate: "2007-05-15",
            address: "القاهرة - مصر الجديدة",
            requestDate: "2023-10-25",
            status: "pending",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 102,
            name: "مريم خالد مصطفى",
            phone: "01233334444",
            parentPhone: "01044445555",
            email: "maryam.khaled@example.com",
            grade: "الصف الثاني الثانوي",
            educationType: "أونلاين",
            birthDate: "2006-08-22",
            address: "الجيزة - الدقي",
            requestDate: "2023-10-24",
            status: "pending",
            avatar: "https://images.unsplash.com/photo-1494790108755-2616b786d4d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 103,
            name: "علي محمود حسن",
            phone: "01155556666",
            parentPhone: "01266667777",
            email: "ali.mahmoud@example.com",
            grade: "الصف الثالث الثانوي",
            educationType: "مركز",
            birthDate: "2005-11-10",
            address: "الإسكندرية - سموحة",
            requestDate: "2023-10-23",
            status: "pending",
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 104,
            name: "سلمى وليد رامي",
            phone: "01077778888",
            parentPhone: "01188889999",
            email: "salma.waleed@example.com",
            grade: "الصف الأول الثانوي",
            educationType: "أونلاين",
            birthDate: "2007-03-18",
            address: "القاهرة - المعادي",
            requestDate: "2023-10-22",
            status: "pending",
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
        },
        {
            id: 105,
            name: "يوسف عماد سليمان",
            phone: "01299990000",
            parentPhone: "01000001111",
            email: "youssef.emad@example.com",
            grade: "الصف الثاني الثانوي",
            educationType: "مركز",
            birthDate: "2006-07-30",
            address: "الجيزة - الهرم",
            requestDate: "2023-10-21",
            status: "pending",
            avatar: "https://images.unsplash.com/photo-1507591064344-4c6ce005-128?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
        }
    ];
    
    mainContent.innerHTML = `
        <div class="page-header">
            <h2><i class="fas fa-user-plus"></i> طلبات تسجيل الدخول</h2>
            <p>مراجعة وقبول طلبات التسجيل الجديدة</p>
        </div>
        
        <section class="content-section">
            <!-- شريط التحكم -->
            <div class="requests-controls">
                <div class="controls-header">
                    <h3 class="section-title">
                        <i class="fas fa-filter"></i> طلبات التسجيل المعلقة
                        <span class="stat-value">${registrationRequests.length} طلب</span>
                    </h3>
                    
                    <div class="search-container">
                        <input type="text" 
                               id="requestSearch" 
                               class="search-input" 
                               placeholder="ابحث عن طالب...">
                        <i class="fas fa-search search-icon"></i>
                    </div>
                </div>
                
                <!-- إحصائيات سريعة -->
                <div class="requests-stats">
                    <div class="stat-item">
                        <i class="fas fa-clock" style="color: var(--warning);"></i>
                        <span>معلقة: <strong>${registrationRequests.length}</strong></span>
                    </div>
                    <div class="stat-item">
                        <i class="fas fa-check-circle" style="color: var(--success);"></i>
                        <span>مقبولة: <strong id="acceptedCount">0</strong></span>
                    </div>
                    <div class="stat-item">
                        <i class="fas fa-times-circle" style="color: var(--danger);"></i>
                        <span>مرفوضة: <strong id="rejectedCount">0</strong></span>
                    </div>
                </div>
            </div>
            
            <!-- شبكة كروت الطلبات -->
            <div class="requests-grid" id="requestsGrid">
                ${renderRegistrationRequests(registrationRequests)}
            </div>
            
            <!-- لا توجد طلبات -->
            ${registrationRequests.length === 0 ? `
                <div class="no-requests">
                    <i class="fas fa-user-check"></i>
                    <h3>لا توجد طلبات جديدة</h3>
                    <p>جميع طلبات التسجيل تمت مراجعتها</p>
                </div>
            ` : ''}
        </section>
        
        <!-- Modal عرض تفاصيل الطلب -->
        <div class="modal" id="requestDetailsModal">
            <div class="modal-content request-modal">
                <div class="modal-header">
                    <h3><i class="fas fa-user-circle"></i> تفاصيل طلب التسجيل</h3>
                    <button class="modal-close close-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="request-details" id="requestDetailsContent">
                        <!-- سيتم تعبئته ديناميكياً -->
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn-danger" id="rejectRequestBtn">
                        <i class="fas fa-times"></i> رفض الطلب
                    </button>
                    <button class="btn-primary" id="acceptRequestBtn">
                        <i class="fas fa-check"></i> قبول الطلب
                    </button>
                </div>
            </div>
        </div>
    `;
    
    initRegistrationRequestsPage(registrationRequests);
}
    
    // ===== صفحة رفع الفيديو =====
    
    function showUploadVideo() {
        mainContent.innerHTML = `
            <div class="page-header">
                <h2><i class="fas fa-video"></i> رفع فيديو جديد</h2>
                <p>إضافة محتوى فيديو تعليمي جديد</p>
            </div>
            
            <div id="alertContainer"></div>
            
            <section class="content-section upload-video-section">
                <h3 class="section-title">نموذج رفع فيديو جديد</h3>
                
                <form id="videoUploadForm" class="upload-form">
                    <div class="form-grid">
                        <!-- اختيار الفيديو -->
                        <div class="form-group file-upload-group">
                            <label for="videoFile">
                                <i class="fas fa-video"></i>
                                <span>اختيار الفيديو</span>
                                <p class="file-info" id="videoFileInfo">لم يتم اختيار ملف</p>
                            </label>
                            <input type="file" id="videoFile" accept="video/*" class="file-input" required>
                            <div class="file-preview" id="videoPreview"></div>
                        </div>

                        <!-- اختيار الصورة المصغرة -->
                        <div class="form-group file-upload-group">
                            <label for="thumbnailFile">
                                <i class="fas fa-image"></i>
                                <span>الصورة المصغرة</span>
                                <p class="file-info" id="thumbnailFileInfo">لم يتم اختيار ملف</p>
                            </label>
                            <input type="file" id="thumbnailFile" accept="image/*" class="file-input" required>
                            <div class="file-preview" id="thumbnailPreview"></div>
                        </div>

                        <!-- عنوان الفيديو -->
                        <div class="form-group">
                            <label for="videoTitle">
                                <i class="fas fa-heading"></i>
                                عنوان الفيديو
                            </label>
                            <input type="text" id="videoTitle" placeholder="أدخل عنوان الفيديو" required>
                        </div>

                        <!-- الوصف -->
                        <div class="form-group full-width">
                            <label for="videoDescription">
                                <i class="fas fa-align-left"></i>
                                وصف الفيديو
                            </label>
                            <textarea id="videoDescription" rows="4" placeholder="أدخل وصف الفيديو"></textarea>
                        </div>

                        <!-- الصف الدراسي -->
                        <div class="form-group">
                            <label for="gradeLevel">
                                <i class="fas fa-graduation-cap"></i>
                                الصف الدراسي
                            </label>
                            <select id="gradeLevel" required>
                                <option value="">اختر الصف الدراسي</option>
                                <option value="first">الصف الأول الثانوي</option>
                                <option value="second">الصف الثاني الثانوي</option>
                                <option value="third">الصف الثالث الثانوي</option>
                            </select>
                        </div>

                        <!-- طريقة الدخول -->
                        <div class="form-group">
                            <label for="accessType">
                                <i class="fas fa-lock"></i>
                                طريقة الدخول
                            </label>
                            <div class="access-type-options">
                                <label class="radio-option">
                                    <input type="radio" name="accessType" value="free" checked>
                                    <span class="radio-custom"></span>
                                    <span class="radio-label">
                                        <i class="fas fa-unlock"></i>
                                        مجاني
                                    </span>
                                </label>
                                <label class="radio-option">
                                    <input type="radio" name="accessType" value="code">
                                    <span class="radio-custom"></span>
                                    <span class="radio-label">
                                        <i class="fas fa-key"></i>
                                        بكود
                                    </span>
                                </label>
                            </div>
                        </div>

                        <!-- حقل الكود -->
                        <div class="form-group code-field" id="codeFieldGroup" style="display: none;">
                            <label for="accessCode">
                                <i class="fas fa-code"></i>
                                كود الدخول
                            </label>
                            <input type="text" id="accessCode" placeholder="أدخل كود الدخول يدوياً" required>
                        </div>

                        <!-- قسم التقدم -->
                        <div class="form-group full-width">
                            <div class="upload-progress" id="uploadProgress" style="display: none;">
                                <div class="progress-header">
                                    <h4>
                                        <i class="fas fa-cloud-upload-alt"></i>
                                        جاري رفع الفيديو...
                                    </h4>
                                    <span class="progress-percentage" id="progressPercentage">0%</span>
                                </div>
                                <div class="progress-bar">
                                    <div class="progress-fill" id="progressFill"></div>
                                </div>
                                <div class="progress-details">
                                    <div class="progress-info">
                                        <span id="uploadedSize">0 MB</span>
                                        <span id="totalSize">0 MB</span>
                                    </div>
                                    <div class="progress-time">
                                        <span id="timeRemaining">--</span>
                                        <span>متبقي</span>
                                    </div>
                                </div>
                            </div>

                            <div class="upload-complete" id="uploadComplete" style="display: none;">
                                <div class="success-message">
                                    <i class="fas fa-check-circle"></i>
                                    <h4>تم رفع الفيديو بنجاح!</h4>
                                    <p id="successDetails"></p>
                                </div>
                                <div class="video-details-card">
                                    <h5>تفاصيل الفيديو:</h5>
                                    <ul id="videoDetailsList"></ul>
                                </div>
                            </div>
                        </div>

                        <!-- أزرار التحكم -->
                        <div class="form-group full-width form-actions">
                            <button type="submit" class="btn-primary" id="uploadBtn">
                                <i class="fas fa-upload"></i>
                                رفع الفيديو
                            </button>
                            <button type="button" class="btn-secondary" id="resetBtn">
                                <i class="fas fa-redo"></i>
                                إعادة تعيين
                            </button>
                        </div>
                    </div>
                </form>
            </section>
        `;
        
        initVideoUploadPage();
    }
    
    // ===== صفحة قائمة الفيديوهات =====
    
    function showVideosList() {
        mainContent.innerHTML = `
            <div class="page-header">
                <h2><i class="fas fa-list"></i> قائمة الفيديوهات</h2>
                <p>إدارة الفيديوهات المرفوعة</p>
            </div>
            
            <section class="content-section videos-page">
                <!-- فلتر الفيديوهات -->
                <div class="videos-filter">
                    <div class="filter-header">
                        <h3 class="section-title">
                            <i class="fas fa-filter"></i> تصفية الفيديوهات
                        </h3>
                        <div class="filter-actions">
                            <div class="search-box">
                                <input type="text" id="searchVideos" placeholder="ابحث في الفيديوهات...">
                                <i class="fas fa-search"></i>
                            </div>
                        </div>
                    </div>
                    
                    <div class="filter-options">
                        <div class="filter-group">
                            <label for="gradeFilter">
                                <i class="fas fa-graduation-cap"></i> الصف الدراسي
                            </label>
                            <select id="gradeFilter">
                                <option value="all">جميع الصفوف</option>
                                <option value="first">الصف الأول الثانوي</option>
                                <option value="second">الصف الثاني الثانوي</option>
                                <option value="third">الصف الثالث الثانوي</option>
                            </select>
                        </div>
                        
                  
                        
                        <div class="filter-group">
                            <label for="typeFilter">
                                <i class="fas fa-lock"></i> طريقة الدخول
                            </label>
                            <select id="typeFilter">
                                <option value="all">جميع الأنواع</option>
                                <option value="free">مجاني</option>
                                <option value="code">بكود</option>
                            </select>
                        </div>
                    </div>
                    
                    <div class="filter-stats">
                        <span><i class="fas fa-video"></i> إجمالي الفيديوهات: <strong id="totalVideos">${currentVideos.length}</strong></span>
                        <span><i class="fas fa-eye"></i> إجمالي المشاهدات: <strong id="totalViews">${calculateTotalViews()}</strong></span>
                        <span><i class="fas fa-clock"></i> آخر تحديث: الآن</span>
                    </div>
                </div>
                
                <!-- شبكة الفيديوهات -->
                <div class="videos-grid" id="videosGrid">
                    ${renderVideos(currentVideos)}
                </div>
                
                <!-- تحميل المزيد -->
                <div class="load-more" id="loadMoreSection" style="${currentVideos.length >= sampleVideos.length ? 'display: none;' : ''}">
                    <button class="load-more-btn" id="loadMoreBtn">
                        <i class="fas fa-sync-alt"></i>
                        تحميل المزيد من الفيديوهات
                    </button>
                </div>
            </section>
        `;
        
        initVideosPage();
    }
    
    // ===== صفحة التصنيف =====
    
    function showRankings() {
        mainContent.innerHTML = `
            <div class="page-header">
                <h2><i class="fas fa-trophy"></i> تصنيف الطلاب</h2>
                <p>عرض ترتيب الطلاب حسب النقاط</p>
            </div>
            <section class="content-section">
                <h3 class="section-title">جدول التصنيف</h3>
                <div class="rankings-table">
                    <p>سيتم عرض جدول تصنيف الطلاب مع الترتيب حسب النقاط المكتسبة هنا...</p>
                </div>
            </section>
        `;
    }
    
    // ===== صفحة الإعدادات =====
    
    function showSettings() {
        mainContent.innerHTML = `
            <div class="page-header">
                <h2><i class="fas fa-cog"></i> إعدادات الموقع</h2>
                <p>تعديل إعدادات النظام التعليمي</p>
            </div>
            <section class="content-section">
                <h3 class="section-title">خيارات الإعدادات</h3>
                <div class="settings-options">
                    <p>صفحة إعدادات الموقع وإعادة تعيين النظام ستكون هنا...</p>
                </div>
            </section>
        `;
    }
    
    // ===== صفحة الرئيسية =====
    
    function showDashboard() {
        mainContent.innerHTML = `
      
            <section class="stats-section">
               
                <div class="stats-cards">
                    <div class="stat-card">
                        <div class="stat-icon">
                            <i class="fas fa-video"></i>
                        </div>
                        <div class="stat-info">
                            <h4>إجمالي الفيديوهات</h4>
                            <p class="stat-number">${sampleVideos.length}</p>
                        </div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-icon">
                            <i class="fas fa-users"></i>
                        </div>
                        <div class="stat-info">
                            <h4>إجمالي الطلاب</h4>
                            <p class="stat-number">${sampleStudents.length}</p>
                        </div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-icon">
                            <i class="fas fa-eye"></i>
                        </div>
                        <div class="stat-info">
                            <h4>إجمالي المشاهدات</h4>
                            <p class="stat-number">${calculateTotalVideoViews()}</p>
                        </div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-icon">
                            <i class="fas fa-graduation-cap"></i>
                        </div>
                        <div class="stat-info">
                            <h4>طلبات التسجيل</h4>
                            <p class="stat-number">24</p>
                        </div>
                    </div>
                </div>
            </section>
            <section class="content-section">
                <h3 class="section-title">النشاط الأخير</h3>
                <div class="recent-activity">
                    <div class="activity-item">
                        <i class="fas fa-user-circle activity-icon"></i>
                        <div class="activity-content">
                            <p>طالب جديد "أحمد محمد" قام بالتسجيل</p>
                            <span class="activity-time">منذ 10 دقائق</span>
                        </div>
                    </div>
                    <div class="activity-item">
                        <i class="fas fa-video activity-icon"></i>
                        <div class="activity-content">
                            <p>تم رفع فيديو جديد "الرياضيات - الجبر"</p>
                            <span class="activity-time">منذ ساعة</span>
                        </div>
                    </div>
                    <div class="activity-item">
                        <i class="fas fa-chart-line activity-icon"></i>
                        <div class="activity-content">
                            <p>زيادة في عدد المشاهدات بنسبة 15% هذا الأسبوع</p>
                            <span class="activity-time">منذ يومين</span>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }
    
    // ===== دوال مساعدة للطلاب =====
    
function renderStudents(students) {
    if (students.length === 0) return '';
    
    return students.map(student => `
        <div class="student-card" data-id="${student.id}">
            <!-- حالة الطالب -->
            <div class="student-status">
                <span class="status-badge ${getStatusClass(student.status)}">
                    <i class="fas fa-${getStatusIcon(student.status)}"></i>
                    ${getStatusText(student.status)}
                </span>
            </div>
            
            <!-- رأس الكارت -->
            <div class="student-header">
                <img src="${student.avatar}" alt="${student.name}" class="student-avatar">
                <h3 class="student-name">${student.name}</h3>
                <div class="student-id">ID: STU-${student.id.toString().padStart(4, '0')}</div>
                <span class="student-grade">${student.grade}</span>
                <span class="education-type-badge ${student.educationType === 'مركز' ? 'type-center' : 'type-online'}">
                    <i class="fas fa-${student.educationType === 'مركز' ? 'building' : 'laptop'}"></i>
                    ${student.educationType}
                </span>
            </div>
            
            <!-- محتوى الكارت -->
            <div class="student-body">
                <!-- المعلومات الشخصية -->
                <div class="student-info">
                    <div class="info-item">
                        <span class="info-label">
                            <i class="fas fa-phone"></i> هاتف الطالب
                        </span>
                        <span class="info-value">${student.phone}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">
                            <i class="fas fa-user-friends"></i> هاتف ولي الأمر
                        </span>
                        <span class="info-value">${student.parentPhone}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">
                            <i class="fas fa-envelope"></i> البريد الإلكتروني
                        </span>
                        <span class="info-value">
                            <a href="mailto:${student.email}">${student.email}</a>
                        </span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">
                            <i class="fas fa-graduation-cap"></i> نظام التعليم
                        </span>
                        <span class="info-value education-type ${student.educationType === 'مركز' ? 'center-type' : 'online-type'}">
                            <i class="fas fa-${student.educationType === 'مركز' ? 'building' : 'laptop'}"></i>
                            ${student.educationType}
                        </span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">
                            <i class="fas fa-calendar-alt"></i> تاريخ التسجيل
                        </span>
                        <span class="info-value">${student.registrationDate}</span>
                    </div>
                </div>
                
                <!-- الإحصائيات -->
                <div class="student-stats">
                    <div class="stats-grid">
                        <div class="stat-box">
                            <div class="stat-number">${student.videosPurchased}</div>
                            <div class="stat-label">فيديو مشتراه</div>
                        </div>
                        <div class="stat-box">
                            <div class="stat-number">${student.points}</div>
                            <div class="stat-label">نقطة</div>
                        </div>
                        <div class="stat-box">
                            <div class="stat-number">${student.rank}</div>
                            <div class="stat-label">التصنيف</div>
                        </div>
                        <div class="stat-box">
                            <div class="stat-number">${student.watchedVideos}/${student.totalVideos}</div>
                            <div class="stat-label">مشاهدات</div>
                        </div>
                    </div>
                    
                    <!-- تقدم المشاهدة -->
                    <div class="watch-progress">
                        <div class="progress-label">
                            <span>فيديوهات تم مشاهدتها</span>
                            <span>${Math.round((student.watchedVideos / student.totalVideos) * 100)}%</span>
                        </div>
                        <div class="watch-bar">
                            <div class="watch-fill" 
                                 style="width: ${(student.watchedVideos / student.totalVideos) * 100}%"></div>
                        </div>
                    </div>
                </div>
                
                <!-- أزرار الإجراءات -->
                <div class="student-actions">
                    <button class="action-btn btn-view" data-id="${student.id}">
                        <i class="fas fa-eye"></i> عرض التفاصيل
                    </button>
                    <button class="action-btn btn-settings" data-id="${student.id}">
                        <i class="fas fa-cog"></i> إعدادات
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}
   function renderRegistrationRequests(requests) {
    if (requests.length === 0) return '';
    
    return requests.map(request => `
        <div class="request-card" data-id="${request.id}">
            <div class="request-header">
                <img src="${request.avatar}" alt="${request.name}" class="request-avatar">
                <div class="request-info">
                    <h3 class="request-name">${request.name}</h3>
                    <span class="request-grade">${request.grade}</span>
                    <span class="request-date">
                        <i class="fas fa-calendar-alt"></i> ${request.requestDate}
                    </span>
                </div>
                <span class="request-status status-pending">
                    <i class="fas fa-clock"></i> قيد المراجعة
                </span>
            </div>
            
            <div class="request-body">
                <div class="request-details-grid">
                    <div class="detail-item">
                        <span class="detail-label">
                            <i class="fas fa-phone"></i> الهاتف
                        </span>
                        <span class="detail-value">${request.phone}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">
                            <i class="fas fa-user-friends"></i> ولي الأمر
                        </span>
                        <span class="detail-value">${request.parentPhone}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">
                            <i class="fas fa-envelope"></i> البريد
                        </span>
                        <span class="detail-value">
                            <a href="mailto:${request.email}">${request.email}</a>
                        </span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">
                            <i class="fas fa-graduation-cap"></i> نظام التعليم
                        </span>
                        <span class="detail-value ${request.educationType === 'مركز' ? 'center-type' : 'online-type'}">
                            ${request.educationType}
                        </span>
                    </div>
                </div>
                
                <div class="request-address">
                    <span class="address-label">
                        <i class="fas fa-map-marker-alt"></i> العنوان:
                    </span>
                    <span class="address-value">${request.address}</span>
                </div>
            </div>
            
            <div class="request-actions">
                <button class="request-action-btn btn-view" data-id="${request.id}">
                    <i class="fas fa-eye"></i> عرض التفاصيل
                </button>
                <button class="request-action-btn btn-reject" data-id="${request.id}">
                    <i class="fas fa-times"></i> رفض
                </button>
                <button class="request-action-btn btn-accept" data-id="${request.id}">
                    <i class="fas fa-check"></i> قبول
                </button>
            </div>
        </div>
    `).join('');
} function initRegistrationRequestsPage(requests) {
    let currentRequests = [...requests];
    let currentRequestSearch = '';
    
    // البحث في الطلبات
    const searchInput = document.getElementById('requestSearch');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            currentRequestSearch = this.value.toLowerCase();
            filterRequests(currentRequests);
        });
    }
    
    // أحداث الكروت
    document.querySelectorAll('.btn-view').forEach(btn => {
        btn.addEventListener('click', function() {
            const requestId = parseInt(this.getAttribute('data-id'));
            const request = currentRequests.find(r => r.id === requestId);
            if (request) {
                openRequestDetailsModal(request);
            }
        });
    });
    
    document.querySelectorAll('.btn-accept').forEach(btn => {
        btn.addEventListener('click', function() {
            const requestId = parseInt(this.getAttribute('data-id'));
            const request = currentRequests.find(r => r.id === requestId);
            if (request) {
                acceptRegistrationRequest(request);
            }
        });
    });
    
    document.querySelectorAll('.btn-reject').forEach(btn => {
        btn.addEventListener('click', function() {
            const requestId = parseInt(this.getAttribute('data-id'));
            const request = currentRequests.find(r => r.id === requestId);
            if (request) {
                rejectRegistrationRequest(request);
            }
        });
    });
    
    // إنشاء الـ modal إذا لم يكن موجوداً
    if (!document.getElementById('requestDetailsModal')) {
        const modalHTML = `
            <div class="modal" id="requestDetailsModal">
                <div class="modal-content request-modal">
                    <div class="modal-header">
                        <h3><i class="fas fa-user-circle"></i> تفاصيل طلب التسجيل</h3>
                        <button class="modal-close close-modal">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div class="request-details" id="requestDetailsContent"></div>
                    </div>
                    <div class="modal-footer">
                        <button class="btn-danger" id="rejectRequestBtn">
                            <i class="fas fa-times"></i> رفض الطلب
                        </button>
                        <button class="btn-primary" id="acceptRequestBtn">
                            <i class="fas fa-check"></i> قبول الطلب
                        </button>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }
    
    // إرفاق أحداث الـ modal
    const acceptBtn = document.getElementById('acceptRequestBtn');
    const rejectBtn = document.getElementById('rejectRequestBtn');
    
    if (acceptBtn && rejectBtn) {
        let currentRequestInModal = null;
        
        acceptBtn.addEventListener('click', function() {
            if (currentRequestInModal) {
                acceptRegistrationRequest(currentRequestInModal);
                const modal = document.getElementById('requestDetailsModal');
                if (modal) modal.classList.remove('active');
            }
        });
        
        rejectBtn.addEventListener('click', function() {
            if (currentRequestInModal) {
                rejectRegistrationRequest(currentRequestInModal);
                const modal = document.getElementById('requestDetailsModal');
                if (modal) modal.classList.remove('active');
            }
        });
    }
    
    function filterRequests(requests) {
        let filteredRequests = requests;
        
        if (currentRequestSearch.trim() !== '') {
            filteredRequests = requests.filter(request =>
                request.name.toLowerCase().includes(currentRequestSearch) ||
                request.email.toLowerCase().includes(currentRequestSearch) ||
                request.phone.includes(currentRequestSearch) ||
                request.grade.toLowerCase().includes(currentRequestSearch)
            );
        }
        
        const requestsGrid = document.getElementById('requestsGrid');
        if (requestsGrid) {
            requestsGrid.innerHTML = renderRegistrationRequests(filteredRequests);
            
            // إعادة إرفاق الأحداث
            document.querySelectorAll('.btn-view').forEach(btn => {
                btn.addEventListener('click', function() {
                    const requestId = parseInt(this.getAttribute('data-id'));
                    const request = filteredRequests.find(r => r.id === requestId);
                    if (request) openRequestDetailsModal(request);
                });
            });
            
            document.querySelectorAll('.btn-accept').forEach(btn => {
                btn.addEventListener('click', function() {
                    const requestId = parseInt(this.getAttribute('data-id'));
                    const request = filteredRequests.find(r => r.id === requestId);
                    if (request) acceptRegistrationRequest(request);
                });
            });
            
            document.querySelectorAll('.btn-reject').forEach(btn => {
                btn.addEventListener('click', function() {
                    const requestId = parseInt(this.getAttribute('data-id'));
                    const request = filteredRequests.find(r => r.id === requestId);
                    if (request) rejectRegistrationRequest(request);
                });
            });
        }
    }
}function openRequestDetailsModal(request) {
    const modal = document.getElementById('requestDetailsModal');
    if (!modal) return;
    
    const content = modal.querySelector('#requestDetailsContent');
    if (content) {
        content.innerHTML = `
            <div class="request-detail-main">
                <div class="detail-avatar">
                    <img src="${request.avatar}" alt="${request.name}">
                </div>
                <div class="detail-info">
                    <h4>${request.name}</h4>
                    <div class="detail-badges">
                        <span class="badge grade-badge">${request.grade}</span>
                        <span class="badge ${request.educationType === 'مركز' ? 'center-badge' : 'online-badge'}">
                            ${request.educationType}
                        </span>
                    </div>
                </div>
            </div>
            
            <div class="request-detail-grid">
                <div class="detail-row">
                    <strong><i class="fas fa-phone"></i> رقم الهاتف:</strong>
                    <span>${request.phone}</span>
                </div>
                <div class="detail-row">
                    <strong><i class="fas fa-user-friends"></i> هاتف ولي الأمر:</strong>
                    <span>${request.parentPhone}</span>
                </div>
                <div class="detail-row">
                    <strong><i class="fas fa-envelope"></i> البريد الإلكتروني:</strong>
                    <span>${request.email}</span>
                </div>
                <div class="detail-row">
                    <strong><i class="fas fa-birthday-cake"></i> تاريخ الميلاد:</strong>
                    <span>${request.birthDate}</span>
                </div>
                <div class="detail-row">
                    <strong><i class="fas fa-map-marker-alt"></i> العنوان:</strong>
                    <span>${request.address}</span>
                </div>
                <div class="detail-row">
                    <strong><i class="fas fa-calendar-alt"></i> تاريخ الطلب:</strong>
                    <span>${request.requestDate}</span>
                </div>
            </div>
            
            <div class="request-notes">
                <label for="adminNotes">
                    <i class="fas fa-sticky-note"></i> ملاحظات الإدارة (اختياري)
                </label>
                <textarea id="adminNotes" rows="3" placeholder="أضف ملاحظات حول هذا الطلب..."></textarea>
            </div>
        `;
    }
    
    // حفظ الطلب الحالي للمعالجة
    modal.currentRequest = request;
    
    modal.classList.add('active');
}function acceptRegistrationRequest(request) {
    // توليد كلمة مرور عشوائية
    const randomPassword = generateRandomPassword();
    
    // إنشاء حساب طالب جديد
    const newStudent = {
        id: sampleStudents.length + 1,
        name: request.name,
        phone: request.phone,
        parentPhone: request.parentPhone,
        email: request.email,
        grade: request.grade,
        educationType: request.educationType,
        avatar: request.avatar,
        password: randomPassword,
        videosPurchased: 0,
        points: 0,
        rank: "المستوى الفضي",
        watchedVideos: 0,
        totalVideos: 0,
        status: "active",
        registrationDate: new Date().toISOString().split('T')[0],
        lastLogin: "لم يسجل دخول بعد"
    };
    
    // إضافة الطالب الجديد
    sampleStudents.push(newStudent);
    
    showAlert(`
        تم قبول طلب التسجيل بنجاح!<br>
        <strong>الطالب:</strong> ${request.name}<br>
        <strong>كلمة المرور المؤقتة:</strong> ${randomPassword}<br>
        <strong>سيتم إرسالها إلى البريد:</strong> ${request.email}
    `, 'success');
    
    // تحديث العرض
    removeRequestCard(request.id);
    updateRequestsStats();
}function rejectRegistrationRequest(request) {
    // طلب سبب الرفض
    const reason = prompt(`يرجى إدخال سبب رفض طلب ${request.name}:`, "عدم اكتمال البيانات");
    
    if (reason !== null) {
        showAlert(`
            تم رفض طلب التسجيل<br>
            <strong>الطالب:</strong> ${request.name}<br>
            <strong>سبب الرفض:</strong> ${reason}
        `, 'warning');
        
        // تحديث العرض
        removeRequestCard(request.id);
        updateRequestsStats();
    }
}function removeRequestCard(requestId) {
    const card = document.querySelector(`.request-card[data-id="${requestId}"]`);
    if (card) {
        card.style.opacity = '0.5';
        card.style.pointerEvents = 'none';
        
        setTimeout(() => {
            card.remove();
            
            // تحديث عدد الطلبات
            const remainingCards = document.querySelectorAll('.request-card').length;
            const statValue = document.querySelector('.requests-controls .stat-value');
            if (statValue) {
                statValue.textContent = `${remainingCards} طلب`;
            }
            
            // إذا لم يتبقى طلبات
            if (remainingCards === 0) {
                const noRequests = document.querySelector('.no-requests');
                if (noRequests) {
                    noRequests.style.display = 'block';
                }
            }
        }, 500);
    }
}function updateRequestsStats() {
    const acceptedCount = document.getElementById('acceptedCount');
    const rejectedCount = document.getElementById('rejectedCount');
    
    if (acceptedCount) {
        const current = parseInt(acceptedCount.textContent) || 0;
        acceptedCount.textContent = current + 1;
    }
}function generateRandomPassword() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let password = '';
    for (let i = 0; i < 8; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
}function showRankings() {
    // ترتيب الطلاب حسب النقاط (تنازلياً)
    const rankedStudents = [...sampleStudents].sort((a, b) => b.points - a.points);
    
    mainContent.innerHTML = `
        <div class="page-header">
            <h2><i class="fas fa-trophy"></i> تصنيف الطلاب</h2>
            <p>عرض ترتيب الطلاب حسب النقاط المكتسبة</p>
        </div>
        
        <section class="content-section rankings-section">
            <!-- شريط التحكم -->
            <div class="rankings-controls">
                <div class="controls-header">
                    <h3 class="section-title">
                        <i class="fas fa-list-ol"></i> جدول التصنيف
                        <span class="stat-value">${rankedStudents.length} طالب</span>
                    </h3>
                    
                    <div class="rankings-filter">
                        <div class="filter-group">
                            <label for="rankGradeFilter">
                                <i class="fas fa-graduation-cap"></i> تصفية حسب الصف
                            </label>
                            <select id="rankGradeFilter">
                                <option value="all">جميع الصفوف</option>
                                <option value="first">الصف الأول الثانوي</option>
                                <option value="second">الصف الثاني الثانوي</option>
                                <option value="third">الصف الثالث الثانوي</option>
                            </select>
                        </div>
                        
                        <div class="filter-group">
                            <label for="rankTypeFilter">
                                <i class="fas fa-chart-line"></i> نوع التصنيف
                            </label>
                            <select id="rankTypeFilter">
                                <option value="points">النقاط</option>
                                <option value="videos">الفيديوهات المشتراة</option>
                                <option value="watched">الفيديوهات المشاهدة</option>
                            </select>
                        </div>
                    </div>
                </div>
                
                <!-- إحصائيات التصنيف -->
                <div class="rankings-stats">
                    <div class="stat-item">
                        <i class="fas fa-crown" style="color: gold;"></i>
                        <span>المركز الأول: <strong id="topStudent">${rankedStudents[0]?.name || 'لا يوجد'}</strong></span>
                    </div>
                    <div class="stat-item">
                        <i class="fas fa-star" style="color: var(--warning);"></i>
                        <span>إجمالي النقاط: <strong id="totalPoints">${rankedStudents.reduce((sum, student) => sum + student.points, 0)}</strong></span>
                    </div>
                    <div class="stat-item">
                        <i class="fas fa-users" style="color: var(--primary);"></i>
                        <span>متوسط النقاط: <strong id="averagePoints">${Math.round(rankedStudents.reduce((sum, student) => sum + student.points, 0) / rankedStudents.length || 0)}</strong></span>
                    </div>
                </div>
            </div>
            
            <!-- جدول التصنيف -->
            <div class="rankings-table-container">
                <table class="rankings-table" id="rankingsTable">
                    <thead>
                        <tr>
                            <th width="80">الترتيب</th>
                            <th>الطالب</th>
                            <th width="120">الصف</th>
                            <th width="120">النقاط</th>
                            <th width="140">الفيديوهات المشتراة</th>
                            <th width="140">الفيديوهات المشاهدة</th>
                            <th width="120">التصنيف</th>
                            <th width="100">الإجراءات</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${renderRankingsTable(rankedStudents)}
                    </tbody>
                </table>
                
                <!-- لا توجد بيانات -->
                ${rankedStudents.length === 0 ? `
                    <div class="no-rankings">
                        <i class="fas fa-trophy"></i>
                        <h3>لا توجد بيانات للتصنيف</h3>
                        <p>لا يوجد طلاب مسجلين بعد</p>
                    </div>
                ` : ''}
            </div>
            
            <!-- المزيد من الإحصائيات -->
            <div class="rankings-extra-stats">
                <h4 class="section-subtitle">
                    <i class="fas fa-chart-pie"></i> توزيع التصنيفات
                </h4>
                <div class="rankings-charts">
                    <div class="rank-chart">
                        <div class="chart-title">التصنيف حسب المستوى</div>
                        <div class="chart-data" id="rankDistribution">
                            ${renderRankDistribution(rankedStudents)}
                        </div>
                    </div>
                    
                    <div class="rank-chart">
                        <div class="chart-title">التصنيف حسب الصف</div>
                        <div class="chart-data" id="gradeDistribution">
                            ${renderGradeDistribution(rankedStudents)}
                        </div>
                    </div>
                    
                    <div class="rank-chart">
                        <div class="chart-title">أعلى 5 طلاب</div>
                        <div class="chart-data" id="topStudentsList">
                            ${renderTopStudentsList(rankedStudents.slice(0, 5))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;
    
    initRankingsPage(rankedStudents);
}function renderRankingsTable(students) {
    if (students.length === 0) return '';
    
    return students.map((student, index) => `
        <tr data-id="${student.id}" data-rank="${index + 1}">
            <td class="rank-cell">
                <div class="rank-number ${index < 3 ? `rank-${index + 1}` : ''}">
                    ${index + 1}
                    ${index < 3 ? 
                        `<i class="fas fa-${index === 0 ? 'crown' : index === 1 ? 'medal' : 'award'}"></i>` 
                        : ''}
                </div>
            </td>
            <td class="student-cell">
                <div class="student-info-row">
                    <img src="${student.avatar}" alt="${student.name}" class="student-avatar-small">
                    <div class="student-details">
                        <div class="student-name">${student.name}</div>
                        <div class="student-extra">
                            <span class="student-id">ID: STU-${student.id.toString().padStart(4, '0')}</span>
                            <span class="education-type ${student.educationType === 'مركز' ? 'center-type' : 'online-type'}">
                                ${student.educationType}
                            </span>
                        </div>
                    </div>
                </div>
            </td>
            <td class="grade-cell">
                <span class="grade-badge">${student.grade}</span>
            </td>
            <td class="points-cell">
                <div class="points-display">
                    <i class="fas fa-star"></i>
                    <strong>${student.points}</strong>
                </div>
            </td>
            <td class="videos-cell">
                <div class="progress-display">
                    <div class="progress-bar small">
                        <div class="progress-fill" style="width: ${(student.videosPurchased / 30) * 100}%"></div>
                    </div>
                    <span class="progress-text">${student.videosPurchased}</span>
                </div>
            </td>
            <td class="watched-cell">
                <div class="progress-display">
                    <div class="progress-bar small">
                        <div class="progress-fill" style="width: ${(student.watchedVideos / student.totalVideos || 0) * 100}%"></div>
                    </div>
                    <span class="progress-text">${student.watchedVideos}/${student.totalVideos || 0}</span>
                </div>
            </td>
            <td class="rank-level-cell">
                <span class="rank-level ${getRankLevelClass(student.rank)}">
                    <i class="fas fa-${getRankLevelIcon(student.rank)}"></i>
                    ${student.rank}
                </span>
            </td>
            <td class="actions-cell">
                <button class="table-action-btn btn-view-student" data-id="${student.id}">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="table-action-btn btn-profile" data-id="${student.id}">
                    <i class="fas fa-user"></i>
                </button>
            </td>
        </tr>
    `).join('');
}function getRankLevelClass(rank) {
    if (rank.includes('الماسي')) return 'rank-diamond';
    if (rank.includes('الذهبي')) return 'rank-gold';
    if (rank.includes('الفضي')) return 'rank-silver';
    if (rank.includes('البرونزي')) return 'rank-bronze';
    return '';
}function getRankLevelIcon(rank) {
    if (rank.includes('الماسي')) return 'gem';
    if (rank.includes('الذهبي')) return 'crown';
    if (rank.includes('الفضي')) return 'medal';
    if (rank.includes('البرونزي')) return 'award';
    return 'user';
}function renderRankDistribution(students) {
    const ranks = {
        'الماسي': 0,
        'الذهبي': 0,
        'الفضي': 0,
        'البرونزي': 0
    };
    
    students.forEach(student => {
        if (student.rank.includes('الماسي')) ranks['الماسي']++;
        else if (student.rank.includes('الذهبي')) ranks['الذهبي']++;
        else if (student.rank.includes('الفضي')) ranks['الفضي']++;
        else if (student.rank.includes('البرونزي')) ranks['البرونزي']++;
    });
    
    return Object.entries(ranks).map(([rank, count]) => `
        <div class="distribution-item">
            <div class="distribution-label">${rank}</div>
            <div class="distribution-value">${count} طالب</div>
            <div class="distribution-bar">
                <div class="distribution-fill" 
                     style="width: ${(count / students.length) * 100}%"></div>
            </div>
        </div>
    `).join('');
}function renderGradeDistribution(students) {
    const grades = {
        'الصف الأول الثانوي': 0,
        'الصف الثاني الثانوي': 0,
        'الصف الثالث الثانوي': 0
    };
    
    students.forEach(student => {
        if (grades[student.grade] !== undefined) {
            grades[student.grade]++;
        }
    });
    
    return Object.entries(grades).map(([grade, count]) => `
        <div class="distribution-item">
            <div class="distribution-label">${grade}</div>
            <div class="distribution-value">${count} طالب</div>
            <div class="distribution-bar">
                <div class="distribution-fill" 
                     style="width: ${(count / students.length) * 100}%"></div>
            </div>
        </div>
    `).join('');
}function renderTopStudentsList(students) {
    return students.map((student, index) => `
        <div class="top-student-item">
            <div class="top-student-rank">
                <span class="top-rank-number ${index < 3 ? `top-rank-${index + 1}` : ''}">
                    ${index + 1}
                </span>
            </div>
            <div class="top-student-info">
                <div class="top-student-name">${student.name}</div>
                <div class="top-student-points">
                    <i class="fas fa-star"></i>
                    ${student.points} نقطة
                </div>
            </div>
        </div>
    `).join('');
}
    function initStudentsPage() {
        // تحديث الإحصائيات
        updateStudentsStats();
        
        // إرفاق أحداث البحث
        const searchInput = document.getElementById('studentSearch');
        if (searchInput) {
            searchInput.addEventListener('input', function() {
                currentStudentSearch = this.value.toLowerCase();
                filterStudents();
            });
        }
        
        // إرفاق أحداث الفلترة
        document.querySelectorAll('.grade-filter-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const grade = this.getAttribute('data-grade');
                currentStudentFilter = grade;
                
                // تحديث حالة الأزرار
                document.querySelectorAll('.grade-filter-btn').forEach(b => {
                    b.classList.remove('active');
                });
                this.classList.add('active');
                
                filterStudents();
            });
        });
        
        // إرفاق أحداث الكروت
        attachStudentEvents();
        
        // تهيئة Modals
        initStudentModals();
    }
    function initRankingsPage(rankedStudents) {
    let currentRankedStudents = [...rankedStudents];
    let currentGradeFilter = 'all';
    let currentTypeFilter = 'points';
    
    // تصفية حسب الصف
    const gradeFilter = document.getElementById('rankGradeFilter');
    if (gradeFilter) {
        gradeFilter.addEventListener('change', function() {
            currentGradeFilter = this.value;
            filterRankings();
        });
    }
    
    // تصفية حسب نوع التصنيف
    const typeFilter = document.getElementById('rankTypeFilter');
    if (typeFilter) {
        typeFilter.addEventListener('change', function() {
            currentTypeFilter = this.value;
            sortRankings();
        });
    }
    
    // أحداث أزرار الإجراءات في الجدول
    document.addEventListener('click', function(e) {
        // زر عرض الطالب
        if (e.target.classList.contains('btn-view-student') || 
            e.target.closest('.btn-view-student')) {
            
            const btn = e.target.classList.contains('btn-view-student') ? 
                e.target : e.target.closest('.btn-view-student');
            
            const studentId = parseInt(btn.getAttribute('data-id'));
            const student = sampleStudents.find(s => s.id === studentId);
            
            if (student) {
                openStudentDetails(student);
            }
        }
        
        // زر الملف الشخصي
        if (e.target.classList.contains('btn-profile') || 
            e.target.closest('.btn-profile')) {
            
            const btn = e.target.classList.contains('btn-profile') ? 
                e.target : e.target.closest('.btn-profile');
            
            const studentId = parseInt(btn.getAttribute('data-id'));
            const student = sampleStudents.find(s => s.id === studentId);
            
            if (student) {
                openStudentSettingsModal(student);
            }
        }
    });
    
    function filterRankings() {
        let filteredStudents = [...sampleStudents];
        
        if (currentGradeFilter !== 'all') {
            const gradeMap = {
                'first': 'الصف الأول الثانوي',
                'second': 'الصف الثاني الثانوي',
                'third': 'الصف الثالث الثانوي'
            };
            filteredStudents = filteredStudents.filter(student => 
                student.grade === gradeMap[currentGradeFilter]
            );
        }
        
        currentRankedStudents = sortStudents(filteredStudents, currentTypeFilter);
        updateRankingsTable(currentRankedStudents);
    }
    
    function sortRankings() {
        currentRankedStudents = sortStudents([...currentRankedStudents], currentTypeFilter);
        updateRankingsTable(currentRankedStudents);
    }
    
    function sortStudents(students, type) {
        return students.sort((a, b) => {
            switch(type) {
                case 'points':
                    return b.points - a.points;
                case 'videos':
                    return b.videosPurchased - a.videosPurchased;
                case 'watched':
                    const aPercentage = a.totalVideos > 0 ? (a.watchedVideos / a.totalVideos) : 0;
                    const bPercentage = b.totalVideos > 0 ? (b.watchedVideos / b.totalVideos) : 0;
                    return bPercentage - aPercentage;
                default:
                    return b.points - a.points;
            }
        });
    }
    
    function updateRankingsTable(students) {
        const tableBody = document.querySelector('#rankingsTable tbody');
        if (tableBody) {
            tableBody.innerHTML = renderRankingsTable(students);
        }
        
        // تحديث الإحصائيات
        updateRankingsStats(students);
    }
    
    function updateRankingsStats(students) {
        const topStudent = document.getElementById('topStudent');
        const totalPoints = document.getElementById('totalPoints');
        const averagePoints = document.getElementById('averagePoints');
        
        if (topStudent && students.length > 0) {
            topStudent.textContent = students[0].name;
        }
        
        if (totalPoints) {
            const total = students.reduce((sum, student) => sum + student.points, 0);
            totalPoints.textContent = total;
        }
        
        if (averagePoints) {
            const avg = Math.round(students.reduce((sum, student) => sum + student.points, 0) / students.length || 0);
            averagePoints.textContent = avg;
        }
        
        // تحديث التوزيعات
        const rankDistribution = document.getElementById('rankDistribution');
        const gradeDistribution = document.getElementById('gradeDistribution');
        const topStudentsList = document.getElementById('topStudentsList');
        
        if (rankDistribution) {
            rankDistribution.innerHTML = renderRankDistribution(students);
        }
        
        if (gradeDistribution) {
            gradeDistribution.innerHTML = renderGradeDistribution(students);
        }
        
        if (topStudentsList) {
            topStudentsList.innerHTML = renderTopStudentsList(students.slice(0, 5));
        }
    }
}
function openStudentDetails(student) {
    showAlert(`
        <strong>تفاصيل الطالب:</strong><br>
        <strong>الاسم:</strong> ${student.name}<br>
        <strong>التصنيف الحالي:</strong> ${student.rank}<br>
        <strong>النقاط:</strong> ${student.points}<br>
        <strong>الفيديوهات المشتراة:</strong> ${student.videosPurchased}<br>
        <strong>الفيديوهات المشاهدة:</strong> ${student.watchedVideos}/${student.totalVideos}<br>
        <strong>نسبة المشاهدة:</strong> ${Math.round((student.watchedVideos / student.totalVideos) * 100)}%
    `, 'info');
}

    function filterStudents() {
        let filteredStudents = [...sampleStudents];
        
        // تصفية حسب الصف الدراسي
        if (currentStudentFilter !== 'all') {
            const gradeMap = {
                'first': 'الصف الأول الثانوي',
                'second': 'الصف الثاني الثانوي',
                'third': 'الصف الثالث الثانوي'
            };
            filteredStudents = filteredStudents.filter(student => 
                student.grade === gradeMap[currentStudentFilter]
            );
        }
        
        // تصفية حسب البحث
        if (currentStudentSearch.trim() !== '') {
            filteredStudents = filteredStudents.filter(student => 
                student.name.toLowerCase().includes(currentStudentSearch) ||
                student.email.toLowerCase().includes(currentStudentSearch) ||
                student.phone.includes(currentStudentSearch)
            );
        }
        
        currentStudents = filteredStudents;
        
        // تحديث العرض
        if (document.getElementById('studentsGrid')) {
            document.getElementById('studentsGrid').innerHTML = renderStudents(currentStudents);
            
            // إعادة إرفاق الأحداث
            attachStudentEvents();
            
            // إظهار/إخفاء قسم لا يوجد طلاب
            const noStudents = document.querySelector('.no-students');
            if (noStudents) {
                noStudents.style.display = currentStudents.length === 0 ? 'block' : 'none';
            }
        }
    }
    
    function updateStudentsStats() {
        // تحديث أعداد الصفوف
        document.getElementById('allCount').textContent = sampleStudents.length;
        document.getElementById('firstCount').textContent = countStudentsByGrade('الصف الأول الثانوي');
        document.getElementById('secondCount').textContent = countStudentsByGrade('الصف الثاني الثانوي');
        document.getElementById('thirdCount').textContent = countStudentsByGrade('الصف الثالث الثانوي');
        
        // تحديث أعداد الحالات
        document.getElementById('activeCount').textContent = countStudentsByStatus('active');
        document.getElementById('bannedCount').textContent = countStudentsByStatus('banned');
        document.getElementById('inactiveCount').textContent = countStudentsByStatus('inactive');
    }
    
    function countStudentsByGrade(grade) {
        return sampleStudents.filter(student => student.grade === grade).length;
    }
    
    function countStudentsByStatus(status) {
        return sampleStudents.filter(student => student.status === status).length;
    }
    
    function getStatusClass(status) {
        switch(status) {
            case 'active': return 'status-active';
            case 'banned': return 'status-banned';
            case 'inactive': return 'status-inactive';
            default: return '';
        }
    }
    
    function getStatusIcon(status) {
        switch(status) {
            case 'active': return 'check-circle';
            case 'banned': return 'ban';
            case 'inactive': return 'clock';
            default: return 'user';
        }
    }
    
    function getStatusText(status) {
        switch(status) {
            case 'active': return 'نشط';
            case 'banned': return 'محظور';
            case 'inactive': return 'غير نشط';
            default: return 'غير معروف';
        }
    }
    
    function attachStudentEvents() {
        // أحداث زر الإعدادات
        document.querySelectorAll('.btn-settings').forEach(btn => {
            btn.addEventListener('click', function() {
                const studentId = parseInt(this.getAttribute('data-id'));
                const student = sampleStudents.find(s => s.id === studentId);
                if (student) {
                    currentStudentForSettings = student;
                    openStudentSettingsModal(student);
                }
            });
        });
        
        // أحداث زر عرض التفاصيل
        document.querySelectorAll('.btn-view').forEach(btn => {
            btn.addEventListener('click', function() {
                const studentId = parseInt(this.getAttribute('data-id'));
                const student = sampleStudents.find(s => s.id === studentId);
                if (student) {
                    showStudentDetails(student);
                }
            });
        });
    }
    
    function initStudentModals() {
        const settingsModal = document.getElementById('studentSettingsModal');
        
        // Modal إعدادات الطالب
        const closeSettingsModal = document.getElementById('closeSettingsModal');
        const closeSettings = document.getElementById('closeSettings');
        const settingsTabs = document.querySelectorAll('.settings-tab');
        
        if (closeSettingsModal) {
            closeSettingsModal.addEventListener('click', () => settingsModal.classList.remove('active'));
        }
        
        if (closeSettings) {
            closeSettings.addEventListener('click', () => settingsModal.classList.remove('active'));
        }
        
        // تبديل التبويبات
        settingsTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                
                // إزالة النشاط من جميع التبويبات
                settingsTabs.forEach(t => t.classList.remove('active'));
                // إضافة النشاط للتبويب الحالي
                this.classList.add('active');
                
                // إخفاء جميع الأقسام
                document.querySelectorAll('.settings-section').forEach(section => {
                    section.classList.remove('active');
                });
                
                // إظهار القسم المحدد
                document.getElementById(`${tabId}Section`).classList.add('active');
            });
        });
        
        // تغيير كلمة المرور
        const changePasswordForm = document.getElementById('changePasswordForm');
        if (changePasswordForm) {
            changePasswordForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const newPassword = document.getElementById('newPassword').value;
                const confirmPassword = document.getElementById('confirmPassword').value;
                
                if (newPassword !== confirmPassword) {
                    showAlert('كلمات المرور غير متطابقة', 'error');
                    return;
                }
                
                if (newPassword.length < 8) {
                    showAlert('كلمة المرور يجب أن تكون 8 أحرف على الأقل', 'error');
                    return;
                }
                
                // تحديث كلمة المرور
                if (currentStudentForSettings) {
                    currentStudentForSettings.password = newPassword;
                    document.getElementById('settingsPassword').textContent = newPassword;
                    showAlert('تم تغيير كلمة المرور بنجاح', 'success');
                    
                    // إعادة تعيين الحقول
                    this.reset();
                }
            });
        }
        
        // Modal تأكيد الإجراءات
        const closeConfirmModal = document.getElementById('closeConfirmModal');
        const cancelAction = document.getElementById('cancelAction');
        
        if (closeConfirmModal) {
            closeConfirmModal.addEventListener('click', () => confirmActionModal.classList.remove('active'));
        }
        
        if (cancelAction) {
            cancelAction.addEventListener('click', () => confirmActionModal.classList.remove('active'));
        }
        
        // إغلاق Modals بالنقر خارجها
        window.addEventListener('click', (e) => {
            if (e.target === settingsModal) settingsModal.classList.remove('active');
            if (e.target === confirmActionModal) confirmActionModal.classList.remove('active');
        });
    }
    
function openStudentSettingsModal(student) {
    // أولاً، نتأكد من وجود الـ modal
    let settingsModal = document.getElementById('studentSettingsModal');
    
    if (!settingsModal) {
        // إذا لم يكن موجوداً، ننشئه
        createStudentSettingsModalIfNeeded();
        settingsModal = document.getElementById('studentSettingsModal');
        
        if (!settingsModal) {
            console.error('فشل في إنشاء modal إعدادات الطالب');
            return;
        }
    }
    
    // تعبئة البيانات في قسم معلومات الحساب
    const accountInfoContent = settingsModal.querySelector('#accountInfoContent');
    if (accountInfoContent) {
        accountInfoContent.innerHTML = `
            <div class="info-row">
                <strong><i class="fas fa-user"></i> اسم الطالب:</strong>
                <span class="info-value">${student.name}</span>
            </div>
            <div class="info-row">
                <strong><i class="fas fa-envelope"></i> البريد الإلكتروني:</strong>
                <span class="info-value">${student.email}</span>
            </div>
            <div class="info-row">
                <strong><i class="fas fa-lock"></i> كلمة المرور الحالية:</strong>
                <span class="info-value">${student.password}</span>
            </div>
            <div class="info-row">
                <strong><i class="fas fa-phone"></i> رقم الهاتف:</strong>
                <span class="info-value">${student.phone}</span>
            </div>
            <div class="info-row">
                <strong><i class="fas fa-user-friends"></i> رقم ولي الأمر:</strong>
                <span class="info-value">${student.parentPhone}</span>
            </div>
            <div class="info-row">
                <strong><i class="fas fa-graduation-cap"></i> نظام التعليم:</strong>
                <span class="info-value education-type ${student.educationType === 'مركز' ? 'center-type' : 'online-type'}">
                    <i class="fas fa-${student.educationType === 'مركز' ? 'building' : 'laptop'}"></i>
                    ${student.educationType}
                </span>
            </div>
            <div class="info-row">
                <strong><i class="fas fa-book"></i> الصف الدراسي:</strong>
                <span class="info-value">${student.grade}</span>
            </div>
            <div class="info-row">
                <strong><i class="fas fa-calendar-alt"></i> تاريخ التسجيل:</strong>
                <span class="info-value">${student.registrationDate}</span>
            </div>
            <div class="info-row">
                <strong><i class="fas fa-clock"></i> آخر دخول:</strong>
                <span class="info-value">${student.lastLogin}</span>
            </div>
        `;
    }
    
    // تحديث حالة أزرار الحظر/إلغاء الحظر
    updateBanButtons(student);
    
    // إرفاق أحداث الإجراءات لهذا الطالب
    attachActionEvents(student);
    
    // إظهار الـ modal
    settingsModal.classList.add('active');
}

// دالة جديدة لتحديث حالة أزرار الحظر
function updateBanButtons(student) {
    const settingsModal = document.getElementById('studentSettingsModal');
    if (!settingsModal) return;
    
    const banBtn = settingsModal.querySelector('#banStudentBtn');
    const unbanBtn = settingsModal.querySelector('#unbanStudentBtn');
    
    if (!banBtn || !unbanBtn) {
        console.error('زر الحظر أو إلغاء الحظر غير موجود');
        return;
    }
    
    // إظهار الزر المناسب بناءً على حالة الطالب
    if (student.status === 'banned') {
        banBtn.style.display = 'none';
        unbanBtn.style.display = 'block';
    } else {
        banBtn.style.display = 'block';
        unbanBtn.style.display = 'none';
    }
}

// دالة لعرض تبويب معين في الإعدادات
function showSettingsTab(tabName) {
    // إخفاء جميع الأقسام
    document.querySelectorAll('.settings-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // إزالة النشاط من جميع التبويبات
    document.querySelectorAll('.settings-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // إظهار القسم المطلوب
    const section = document.getElementById(`${tabName}Section`);
    if (section) {
        section.classList.add('active');
    }
    
    // تفعيل التبويب المطلوب
    const tab = document.querySelector(`.settings-tab[data-tab="${tabName}"]`);
    if (tab) {
        tab.classList.add('active');
    }
}
    
    function attachActionEvents(student) {
        // حظر الطالب
        const banBtn = document.getElementById('banStudentBtn');
        if (banBtn) {
            banBtn.onclick = () => confirmAction('ban', student);
        }
        
        // إلغاء حظر الطالب
        const unbanBtn = document.getElementById('unbanStudentBtn');
        if (unbanBtn) {
            unbanBtn.onclick = () => confirmAction('unban', student);
        }
        
        // حذف الطالب
        const deleteBtn = document.getElementById('deleteStudentBtn');
        if (deleteBtn) {
            deleteBtn.onclick = () => confirmAction('delete', student);
        }
    }
    
function confirmAction(action, student) {
    const confirmModal = document.getElementById('confirmActionModal');
    if (!confirmModal) {
        console.error('Modal التأكيد غير موجود');
        return;
    }
    
    const confirmTitle = confirmModal.querySelector('#confirmTitle');
    const confirmIcon = confirmModal.querySelector('#confirmIcon');
    const confirmMessage = confirmModal.querySelector('#confirmMessage');
    const confirmDetails = confirmModal.querySelector('#confirmDetails');
    const proceedAction = confirmModal.querySelector('#proceedAction');
    
    if (!confirmTitle || !confirmIcon || !confirmMessage || !confirmDetails || !proceedAction) {
        console.error('عناصر Modal التأكيد غير موجودة');
        return;
    }
    
    // تحديد نص الإجراء
    let title = '';
    let message = '';
    let details = '';
    let icon = 'exclamation-triangle';
    let buttonText = '';
    
    switch(action) {
        case 'ban':
            title = 'حظر الطالب';
            icon = 'ban';
            message = 'هل أنت متأكد من حظر هذا الطالب؟';
            details = `سيتم منع الطالب ${student.name} من الدخول إلى حسابه حتى تقوم بإلغاء الحظر.`;
            buttonText = 'حظر الطالب';
            break;
            
        case 'unban':
            title = 'إلغاء حظر الطالب';
            icon = 'unlock';
            message = 'هل أنت متأكد من إلغاء حظر هذا الطالب؟';
            details = `سيتم إعادة تفعيل حساب الطالب ${student.name} للدخول إلى النظام.`;
            buttonText = 'إلغاء الحظر';
            break;
            
        case 'delete':
            title = 'حذف حساب الطالب';
            icon = 'trash-alt';
            message = 'هل أنت متأكد من حذف هذا الطالب؟';
            details = `هذا الإجراء لا يمكن التراجع عنه. سيتم حذف حساب ${student.name} وبياناته بشكل نهائي.`;
            buttonText = 'حذف الحساب';
            break;
    }
    
    // تعبئة البيانات
    confirmTitle.textContent = title;
    confirmIcon.className = `fas fa-${icon}`;
    confirmMessage.textContent = message;
    confirmDetails.textContent = details;
    proceedAction.innerHTML = `<i class="fas fa-${icon}"></i> ${buttonText}`;
    
    // إضافة حدث للمتابعة
    proceedAction.onclick = () => executeAction(action, student);
    
    // إظهار الـ Modal
    confirmModal.classList.add('active');
}
    
function executeAction(action, student) {
    const studentIndex = sampleStudents.findIndex(s => s.id === student.id);
    
    switch(action) {
        case 'ban':
            if (studentIndex > -1) {
                sampleStudents[studentIndex].status = 'banned';
                showAlert(`تم حظر الطالب ${student.name} بنجاح`, 'success');
                
                // تحديث حالة الأزرار في modal الإعدادات
                updateBanButtons(sampleStudents[studentIndex]);
            }
            break;
            
        case 'unban':
            if (studentIndex > -1) {
                sampleStudents[studentIndex].status = 'active';
                showAlert(`تم إلغاء حظر الطالب ${student.name} بنجاح`, 'success');
                
                // تحديث حالة الأزرار في modal الإعدادات
                updateBanButtons(sampleStudents[studentIndex]);
            }
            break;
            
        case 'delete':
            if (studentIndex > -1) {
                const studentName = sampleStudents[studentIndex].name;
                sampleStudents.splice(studentIndex, 1);
                showAlert(`تم حذف الطالب ${studentName} بنجاح`, 'success');
                
                // إغلاق Modals
                const settingsModal = document.getElementById('studentSettingsModal');
                if (settingsModal) {
                    settingsModal.classList.remove('active');
                }
            }
            break;
    }
    
    // تحديث البيانات والعرض
    filterStudents();
    updateStudentsStats();
    
    // إغلاق Modal التأكيد
    const confirmActionModal = document.getElementById('confirmActionModal');
    if (confirmActionModal) {
        confirmActionModal.classList.remove('active');
    }
}
    
    function showStudentDetails(student) {
        // يمكنك إضافة Modal أو صفحة تفصيلية للطالب هنا
        // في الوقت الحالي، سنعرض رسالة تنبيه
        showAlert(`
            <strong>تفاصيل الطالب:</strong><br>
            <strong>الاسم:</strong> ${student.name}<br>
            <strong>البريد الإلكتروني:</strong> ${student.email}<br>
            <strong>الهاتف:</strong> ${student.phone}<br>
            <strong>الصف:</strong> ${student.grade}<br>
            <strong>النقاط:</strong> ${student.points}<br>
            <strong>التصنيف:</strong> ${student.rank}
        `, 'info');
    }
    
    // ===== دوال مساعدة للفيديوهات =====
    
    function renderVideos(videos) {
        if (videos.length === 0) {
            return `
                <div class="no-videos">
                    <i class="fas fa-video-slash"></i>
                    <h3>لا توجد فيديوهات</h3>
                    <p>لم يتم العثور على فيديوهات تطابق معايير البحث</p>
                </div>
            `;
        }
        
        return videos.map(video => `
            <div class="video-card" data-id="${video.id}">
                <div class="video-thumbnail">
                    <img src="${video.thumbnail}" alt="${video.title}">
                    <div class="video-overlay">
                        <button class="play-btn" data-id="${video.id}">
                            <i class="fas fa-play"></i>
                        </button>
                    </div>
                    <span class="video-badge">${video.grade}</span>
                </div>
                <div class="video-content">
                    <div class="video-header">
                        <h3 class="video-title">${video.title}</h3>
                        <span class="video-status ${video.status === 'public' ? 'status-public' : 'status-private'}">
                            <i class="fas fa-${video.status === 'public' ? 'globe' : 'lock'}"></i>
                            ${video.status === 'public' ? 'عام' : 'خاص'}
                        </span>
                    </div>
                    <p class="video-description">${video.description}</p>
                    <div class="video-meta">
                        <span><i class="fas fa-eye"></i> ${video.views} مشاهدة</span>
                        <span><i class="fas fa-clock"></i> ${video.duration}</span>
                        <span><i class="fas fa-${video.type === 'free' ? 'unlock' : 'key'}"></i> ${video.type === 'free' ? 'مجاني' : 'بكود'}</span>
                    </div>
                    <div class="video-actions">
                        <button class="video-action-btn action-play" data-id="${video.id}">
                            <i class="fas fa-play"></i> تشغيل
                        </button>
                        <button class="video-action-btn action-code" data-id="${video.id}">
                            <i class="fas fa-code"></i> توليد كود
                        </button>
                        <button class="video-action-btn action-delete" data-id="${video.id}">
                            <i class="fas fa-trash"></i> حذف
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    function calculateTotalViews() {
        return currentVideos.reduce((total, video) => total + video.views, 0);
    }
    
    function calculateTotalVideoViews() {
        return sampleVideos.reduce((total, video) => total + video.views, 0);
    }
    
    function countVideosByGrade(grade) {
        return sampleVideos.filter(video => video.grade === grade).length;
    }
    
    function filterVideos() {
        let filteredVideos = [...sampleVideos];
        
        // تصفية حسب الصف الدراسي
        if (currentFilter !== 'all') {
            const gradeMap = {
                'first': 'الصف الأول الثانوي',
                'second': 'الصف الثاني الثانوي',
                'third': 'الصف الثالث الثانوي'
            };
            filteredVideos = filteredVideos.filter(video => 
                video.grade === gradeMap[currentFilter]
            );
        }
        
        // تصفية حسب البحث
        if (currentSearch.trim() !== '') {
            const searchTerm = currentSearch.toLowerCase();
            filteredVideos = filteredVideos.filter(video => 
                video.title.toLowerCase().includes(searchTerm) ||
                video.description.toLowerCase().includes(searchTerm) ||
                video.grade.toLowerCase().includes(searchTerm)
            );
        }
        
        // تصفية حسب حالة الفيديو
        const statusFilter = document.getElementById('statusFilter')?.value || 'all';
        if (statusFilter !== 'all') {
            filteredVideos = filteredVideos.filter(video => video.status === statusFilter);
        }
        
        // تصفية حسب طريقة الدخول
        const typeFilter = document.getElementById('typeFilter')?.value || 'all';
        if (typeFilter !== 'all') {
            filteredVideos = filteredVideos.filter(video => video.type === typeFilter);
        }
        
        currentVideos = filteredVideos;
        
        // تحديث العرض
        if (document.getElementById('videosGrid')) {
            document.getElementById('videosGrid').innerHTML = renderVideos(currentVideos);
            document.getElementById('totalVideos').textContent = currentVideos.length;
            document.getElementById('totalViews').textContent = calculateTotalViews();
            
            // إعادة إرفاق الأحداث
            attachVideoEvents();
        }
    }
    
    function initVideosPage() {
        // تحديث الإحصائيات
        document.getElementById('totalVideos').textContent = currentVideos.length;
        document.getElementById('totalViews').textContent = calculateTotalViews();
        
        // إرفاق أحداث الفلترة
        const gradeFilter = document.getElementById('gradeFilter');
        const statusFilter = document.getElementById('statusFilter');
        const typeFilter = document.getElementById('typeFilter');
        const searchInput = document.getElementById('searchVideos');
        
        if (gradeFilter) {
            gradeFilter.addEventListener('change', function() {
                currentFilter = this.value;
                filterVideos();
            });
        }
        
        if (statusFilter) {
            statusFilter.addEventListener('change', filterVideos);
        }
        
        if (typeFilter) {
            typeFilter.addEventListener('change', filterVideos);
        }
        
        if (searchInput) {
            searchInput.addEventListener('input', function() {
                currentSearch = this.value;
                filterVideos();
            });
        }
        
        // إرفاق أحداث تحميل المزيد
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', function() {
                // محاكاة تحميل المزيد
                const moreVideos = [
                    {
                        id: 7,
                        title: "التاريخ - الحضارات القديمة",
                        description: "دراسة الحضارات القديمة وتأثيرها على العالم",
                        thumbnail: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
                        grade: "الصف الأول الثانوي",
                        views: 621,
                        date: "2023-09-20",
                        status: "public",
                        type: "free",
                        duration: "33:40",
                        size: "175 MB"
                    },
                    {
                        id: 8,
                        title: "الجغرافيا - المناخ والتضاريس",
                        description: "دراسة العوامل المؤثرة في المناخ والتضاريس",
                        thumbnail: "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
                        grade: "الصف الثاني الثانوي",
                        views: 789,
                        date: "2023-09-15",
                        status: "private",
                        type: "code",
                        accessCode: "GEO2023",
                        duration: "47:25",
                        size: "256 MB"
                    }
                ];
                
                sampleVideos.push(...moreVideos);
                currentVideos = [...sampleVideos];
                filterVideos();
                
                // إخفاء زر تحميل المزيد
                document.getElementById('loadMoreSection').style.display = 'none';
                
                showAlert('تم تحميل فيديوهات إضافية بنجاح', 'success');
            });
        }
        
        // إرفاق أحداث الفيديوهات
        attachVideoEvents();
        
        // تهيئة أحداث الـ Modals
        initModals();
    }
    
    function attachVideoEvents() {
        // أحداث زر التشغيل
        document.querySelectorAll('.play-btn, .action-play').forEach(btn => {
            btn.addEventListener('click', function() {
                const videoId = parseInt(this.getAttribute('data-id'));
                const video = sampleVideos.find(v => v.id === videoId);
                if (video) {
                    openVideoModal(video);
                }
            });
        });
        
        // أحداث زر توليد الكود
        document.querySelectorAll('.action-code').forEach(btn => {
            btn.addEventListener('click', function() {
                const videoId = parseInt(this.getAttribute('data-id'));
                const video = sampleVideos.find(v => v.id === videoId);
                if (video) {
                    currentVideoId = videoId;
                    openCodeModal(video);
                }
            });
        });
        
        // أحداث زر الحذف
        document.querySelectorAll('.action-delete').forEach(btn => {
            btn.addEventListener('click', function() {
                const videoId = parseInt(this.getAttribute('data-id'));
                const video = sampleVideos.find(v => v.id === videoId);
                if (video) {
                    currentVideoForDelete = video;
                    openDeleteModal(video);
                }
            });
        });
    }
    
    // ===== دوال صفحة رفع الفيديو =====
    
function initVideoUploadPage() {
    const videoFileInput = document.getElementById('videoFile');
    const thumbnailFileInput = document.getElementById('thumbnailFile');
    const videoFileInfo = document.getElementById('videoFileInfo');
    const thumbnailFileInfo = document.getElementById('thumbnailFileInfo');
    const videoPreview = document.getElementById('videoPreview');
    const thumbnailPreview = document.getElementById('thumbnailPreview');
    const accessTypeRadios = document.querySelectorAll('input[name="accessType"]');
    const codeFieldGroup = document.getElementById('codeFieldGroup');
    const accessCodeInput = document.getElementById('accessCode');
    const uploadForm = document.getElementById('videoUploadForm');
    const uploadBtn = document.getElementById('uploadBtn');
    const resetBtn = document.getElementById('resetBtn');
    
    // التحقق من وجود العناصر المطلوبة
    if (!uploadBtn || !uploadForm) {
        console.error('عناصر رفع الفيديو غير موجودة');
        return;
    }
    
    // متغيرات لتخزين الملفات
    let selectedVideo = null;
    let selectedThumbnail = null;
    
    // معالجة اختيار ملف الفيديو
    if (videoFileInput && videoFileInfo && videoPreview) {
        videoFileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                selectedVideo = file;
                videoFileInfo.textContent = `${file.name} (${formatFileSize(file.size)})`;
                
                // عرض معاينة الفيديو
                const videoURL = URL.createObjectURL(file);
                videoPreview.innerHTML = `
                    <video controls>
                        <source src="${videoURL}" type="${file.type}">
                        متصفحك لا يدعم تشغيل الفيديو
                    </video>
                `;
                
                showAlert('تم اختيار ملف الفيديو بنجاح', 'success');
            }
        });
    }
    
    // معالجة اختيار ملف الصورة المصغرة
    if (thumbnailFileInput && thumbnailFileInfo && thumbnailPreview) {
        thumbnailFileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                selectedThumbnail = file;
                thumbnailFileInfo.textContent = `${file.name} (${formatFileSize(file.size)})`;
                
                // عرض معاينة الصورة
                const imageURL = URL.createObjectURL(file);
                thumbnailPreview.innerHTML = `<img src="${imageURL}" alt="معاينة الصورة المصغرة">`;
                
                showAlert('تم اختيار الصورة المصغرة بنجاح', 'success');
            }
        });
    }
    
    // التحكم في ظهور حقل الكود حسب طريقة الدخول
    if (accessTypeRadios && codeFieldGroup && accessCodeInput) {
        accessTypeRadios.forEach(radio => {
            radio.addEventListener('change', function() {
                if (this.value === 'code') {
                    codeFieldGroup.style.display = 'flex';
                    accessCodeInput.required = true;
                } else {
                    codeFieldGroup.style.display = 'none';
                    accessCodeInput.required = false;
                    accessCodeInput.value = '';
                }
            });
        });
    }
    
    // إعادة تعيين النموذج
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            if (uploadForm) {
                uploadForm.reset();
            }
            
            if (videoPreview) videoPreview.innerHTML = '';
            if (thumbnailPreview) thumbnailPreview.innerHTML = '';
            if (videoFileInfo) videoFileInfo.textContent = 'لم يتم اختيار ملف';
            if (thumbnailFileInfo) thumbnailFileInfo.textContent = 'لم يتم اختيار ملف';
            
            if (codeFieldGroup) {
                codeFieldGroup.style.display = 'none';
            }
            
            // إخفاء قسمي التقدم والنجاح إذا كانا ظاهرين
            const uploadProgress = document.getElementById('uploadProgress');
            const uploadComplete = document.getElementById('uploadComplete');
            if (uploadProgress) uploadProgress.style.display = 'none';
            if (uploadComplete) uploadComplete.style.display = 'none';
            
            selectedVideo = null;
            selectedThumbnail = null;
            
            showAlert('تم إعادة تعيين النموذج', 'warning');
        });
    }
    
    // معالجة رفع الفيديو
    uploadForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // التحقق من وجود زر الرفع
        if (!uploadBtn) return;
        
        // التحقق من البيانات
        if (!validateUploadForm()) {
            return;
        }
        
        // تعطيل زر الرفع
        uploadBtn.disabled = true;
        uploadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الرفع...';
        
        // إظهار شريط التقدم
        const uploadProgress = document.getElementById('uploadProgress');
        if (uploadProgress) {
            uploadProgress.style.display = 'block';
        }
        
        try {
            // محاكاة عملية الرفع
            await simulateUpload();
            
            // إظهار رسالة النجاح
            showUploadSuccess();
            
            // إضافة الفيديو الجديد للقائمة
            const newVideo = createNewVideo();
            sampleVideos.unshift(newVideo);
            
            // تحديث صفحة الفيديوهات إذا كانت مفتوحة
            if (document.getElementById('videosGrid')) {
                currentVideos = [...sampleVideos];
                document.getElementById('videosGrid').innerHTML = renderVideos(currentVideos);
                attachVideoEvents();
            }
            
        } catch (error) {
            showAlert('حدث خطأ أثناء رفع الفيديو: ' + error.message, 'error');
            
            // إعادة تفعيل زر الرفع
            if (uploadBtn) {
                uploadBtn.disabled = false;
                uploadBtn.innerHTML = '<i class="fas fa-upload"></i> رفع الفيديو';
            }
            
            // إخفاء شريط التقدم
            const uploadProgress = document.getElementById('uploadProgress');
            if (uploadProgress) {
                uploadProgress.style.display = 'none';
            }
        }
    });
    
    function validateUploadForm() {
        const title = document.getElementById('videoTitle')?.value || '';
        const grade = document.getElementById('gradeLevel')?.value || '';
        const accessType = document.querySelector('input[name="accessType"]:checked')?.value || 'free';
        const accessCode = document.getElementById('accessCode')?.value || '';
        
        if (!selectedVideo) {
            showAlert('يرجى اختيار ملف فيديو', 'error');
            return false;
        }
        
        if (!selectedThumbnail) {
            showAlert('يرجى اختيار صورة مصغرة', 'error');
            return false;
        }
        
        if (!title.trim()) {
            showAlert('يرجى إدخال عنوان الفيديو', 'error');
            return false;
        }
        
        if (!grade) {
            showAlert('يرجى اختيار الصف الدراسي', 'error');
            return false;
        }
        
        if (accessType === 'code' && !accessCode.trim()) {
            showAlert('يرجى إدخال كود الدخول', 'error');
            return false;
        }
        
        return true;
    }
    
    async function simulateUpload() {
        return new Promise((resolve) => {
            const totalSize = selectedVideo ? selectedVideo.size : 100000000;
            let uploaded = 0;
            const chunkSize = totalSize / 100;
            
            const progressFill = document.getElementById('progressFill');
            const progressPercentage = document.getElementById('progressPercentage');
            const uploadedSize = document.getElementById('uploadedSize');
            const totalSizeElement = document.getElementById('totalSize');
            const timeRemaining = document.getElementById('timeRemaining');
            
            const interval = setInterval(() => {
                uploaded += chunkSize;
                if (uploaded > totalSize) {
                    uploaded = totalSize;
                }
                
                const percentage = Math.round((uploaded / totalSize) * 100);
                
                if (progressFill) progressFill.style.width = `${percentage}%`;
                if (progressPercentage) progressPercentage.textContent = `${percentage}%`;
                if (uploadedSize) uploadedSize.textContent = formatFileSize(uploaded);
                if (totalSizeElement) totalSizeElement.textContent = formatFileSize(totalSize);
                
                // حساب الوقت المتبقي
                if (timeRemaining) {
                    const remainingTime = calculateRemainingTime(percentage);
                    timeRemaining.textContent = remainingTime;
                }
                
                if (percentage >= 100) {
                    clearInterval(interval);
                    resolve();
                }
            }, 100);
        });
    }
    
    function showUploadSuccess() {
        const title = document.getElementById('videoTitle')?.value || '';
        const description = document.getElementById('videoDescription')?.value || '';
        const grade = document.getElementById('gradeLevel')?.value || '';
        const accessType = document.querySelector('input[name="accessType"]:checked')?.value || 'free';
        const accessCode = document.getElementById('accessCode')?.value || '';
        const gradeText = getGradeText(grade);
        const accessTypeText = accessType === 'free' ? 'مجاني' : 'بكود';
        
        const uploadProgress = document.getElementById('uploadProgress');
        const uploadComplete = document.getElementById('uploadComplete');
        
        if (uploadProgress) uploadProgress.style.display = 'none';
        if (uploadComplete) uploadComplete.style.display = 'block';
        
        const successDetails = document.getElementById('successDetails');
        if (successDetails) {
            successDetails.textContent = `تم رفع الفيديو "${title}" بنجاح وجاهز للعرض.`;
        }
        
        const videoDetailsList = document.getElementById('videoDetailsList');
        if (videoDetailsList) {
            videoDetailsList.innerHTML = `
                <li>
                    <span><i class="fas fa-heading"></i> عنوان الفيديو:</span>
                    <span>${title}</span>
                </li>
                <li>
                    <span><i class="fas fa-graduation-cap"></i> الصف الدراسي:</span>
                    <span>${gradeText}</span>
                </li>
                <li>
                    <span><i class="fas fa-lock"></i> طريقة الدخول:</span>
                    <span>${accessTypeText}</span>
                </li>
                ${accessType === 'code' ? `
                <li>
                    <span><i class="fas fa-code"></i> كود الدخول:</span>
                    <span>${accessCode}</span>
                </li>
                ` : ''}
                <li>
                    <span><i class="fas fa-hdd"></i> حجم الفيديو:</span>
                    <span>${selectedVideo ? formatFileSize(selectedVideo.size) : 'غير معروف'}</span>
                </li>
                <li>
                    <span><i class="fas fa-clock"></i> وقت الرفع:</span>
                    <span>${new Date().toLocaleTimeString('ar-EG')}</span>
                </li>
            `;
        }
        
        showAlert('تم رفع الفيديو بنجاح!', 'success');
        
        // إعادة تفعيل زر الرفع
        if (uploadBtn) {
            uploadBtn.disabled = false;
            uploadBtn.innerHTML = '<i class="fas fa-upload"></i> رفع الفيديو';
        }
        
        // إعادة تعيين النموذج بعد 3 ثواني
        setTimeout(() => {
            if (resetBtn) resetBtn.click();
        }, 3000);
    }
    
    function createNewVideo() {
        const title = document.getElementById('videoTitle')?.value || 'فيديو جديد';
        const description = document.getElementById('videoDescription')?.value || 'لا يوجد وصف';
        const grade = document.getElementById('gradeLevel')?.value || 'first';
        const accessType = document.querySelector('input[name="accessType"]:checked')?.value || 'free';
        const accessCode = document.getElementById('accessCode')?.value || '';
        
        return {
            id: sampleVideos.length + 1,
            title: title,
            description: description,
            thumbnail: selectedThumbnail ? URL.createObjectURL(selectedThumbnail) : 'https://via.placeholder.com/500x300',
            videoUrl: selectedVideo ? URL.createObjectURL(selectedVideo) : 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
            grade: getGradeText(grade),
            views: 0,
            date: new Date().toISOString().split('T')[0],
            status: 'public',
            type: accessType,
            accessCode: accessType === 'code' ? accessCode : null,
            duration: '00:00',
            size: selectedVideo ? formatFileSize(selectedVideo.size) : 'غير معروف'
        };
    }
}
    
    // ===== دوال الـ Modals =====
    
function initModals() {
    // Modal توليد الكود
    const codeModal = document.getElementById('codeModal');
    const closeCodeModal = codeModal ? codeModal.querySelector('.modal-close') : null;
    const cancelGenerate = document.getElementById('cancelGenerate');
    const generateCodesBtn = document.getElementById('generateCodesBtn');
    const codeTypeSelect = document.getElementById('codeType');
    const quantityField = document.getElementById('quantityField');
    
    if (closeCodeModal) {
        closeCodeModal.addEventListener('click', () => {
            if (codeModal) codeModal.classList.remove('active');
        });
    }
    
    if (cancelGenerate) {
        cancelGenerate.addEventListener('click', () => {
            if (codeModal) codeModal.classList.remove('active');
        });
    }
    
    if (codeTypeSelect) {
        codeTypeSelect.addEventListener('change', function() {
            if (quantityField) {
                quantityField.style.display = this.value === 'multiple' ? 'block' : 'none';
            }
        });
    }
    
    if (generateCodesBtn) {
        generateCodesBtn.addEventListener('click', generateCodes);
    }
    
    // Modal تأكيد الحذف
    const deleteModal = document.getElementById('deleteModal');
    const closeDeleteModal = deleteModal ? deleteModal.querySelector('.modal-close') : null;
    const cancelDelete = document.getElementById('cancelDelete');
    const confirmDelete = document.getElementById('confirmDelete');
    
    if (closeDeleteModal) {
        closeDeleteModal.addEventListener('click', () => {
            if (deleteModal) deleteModal.classList.remove('active');
        });
    }
    
    if (cancelDelete) {
        cancelDelete.addEventListener('click', () => {
            if (deleteModal) deleteModal.classList.remove('active');
        });
    }
    
    if (confirmDelete) {
        confirmDelete.addEventListener('click', deleteVideo);
    }
    
    // Modal تشغيل الفيديو
    const videoModal = document.getElementById('videoModal');
    const closeVideoModal = videoModal ? videoModal.querySelector('.modal-close') : null;
    
    if (closeVideoModal) {
        closeVideoModal.addEventListener('click', () => {
            if (videoModal) {
                videoModal.classList.remove('active');
                // إيقاف الفيديو
                const videoPlayer = videoModal.querySelector('video');
                if (videoPlayer) {
                    videoPlayer.pause();
                    videoPlayer.currentTime = 0;
                }
            }
        });
    }
    
    // إغلاق الـ Modals بالنقر خارجها
    window.addEventListener('click', (e) => {
        const modals = ['codeModal', 'deleteModal', 'videoModal', 'studentSettingsModal', 'confirmActionModal'];
        modals.forEach(modalId => {
            const modal = document.getElementById(modalId);
            if (modal && e.target === modal) {
                modal.classList.remove('active');
                
                // إيقاف الفيديو إذا كان يعمل
                if (modalId === 'videoModal') {
                    const videoPlayer = modal.querySelector('video');
                    if (videoPlayer) {
                        videoPlayer.pause();
                        videoPlayer.currentTime = 0;
                    }
                }
            }
        });
    });
}
    
    function openCodeModal(video) {
        document.getElementById('modalVideoThumb').src = video.thumbnail;
        document.getElementById('modalVideoTitle').textContent = video.title;
        document.getElementById('modalVideoDesc').textContent = video.description;
        
        // إعادة تعيين الحقول
        document.getElementById('codeType').value = 'single';
        document.getElementById('codeQuantity').value = 1;
        document.getElementById('codeExpiry').value = '30';
        document.getElementById('quantityField').style.display = 'none';
        document.getElementById('generatedCodes').style.display = 'none';
        
        codeModal.classList.add('active');
    }
    
    function generateCodes() {
        const codeType = document.getElementById('codeType').value;
        const quantity = parseInt(document.getElementById('codeQuantity').value) || 1;
        const expiry = document.getElementById('codeExpiry').value;
        
        const expiryText = expiry === '0' ? 'غير محدود' : `${expiry} يوم`;
        
        // توليد الكودات
        let codes = [];
        for (let i = 0; i < quantity; i++) {
            const code = generateRandomCode();
            codes.push({
                code: code,
                expiry: expiryText
            });
        }
        
        // عرض الكودات
        const codesList = document.getElementById('codesList');
        codesList.innerHTML = codes.map((item, index) => `
            <div class="code-item">
                <span class="code-index">#${index + 1}</span>
                <span class="code-value">${item.code}</span>
                <span class="code-expiry">${item.expiry}</span>
                <button class="copy-code" data-code="${item.code}">
                    <i class="fas fa-copy"></i> نسخ
                </button>
            </div>
        `).join('');
        
        document.getElementById('generatedCodes').style.display = 'block';
        
        // إضافة أحداث نسخ الكودات
        document.querySelectorAll('.copy-code').forEach(btn => {
            btn.addEventListener('click', function() {
                const code = this.getAttribute('data-code');
                navigator.clipboard.writeText(code).then(() => {
                    showAlert('تم نسخ الكود بنجاح', 'success');
                });
            });
        });
        
        // حدث نسخ جميع الكودات
        const copyAllBtn = document.querySelector('.copy-all-codes');
        if (copyAllBtn) {
            copyAllBtn.addEventListener('click', function() {
                const allCodes = codes.map(item => item.code).join('\n');
                navigator.clipboard.writeText(allCodes).then(() => {
                    showAlert('تم نسخ جميع الكودات بنجاح', 'success');
                });
            });
        }
        
        showAlert(`تم توليد ${quantity} كود بنجاح`, 'success');
    }
    
    function openDeleteModal(video) {
        document.getElementById('deleteVideoThumb').src = video.thumbnail;
        document.getElementById('deleteVideoTitle').textContent = video.title;
        document.getElementById('deleteVideoInfo').textContent = 
            `${video.grade} | ${video.views} مشاهدة | ${video.date}`;
        
        deleteModal.classList.add('active');
    }
    
    function deleteVideo() {
        if (currentVideoForDelete) {
            const videoIndex = sampleVideos.findIndex(v => v.id === currentVideoForDelete.id);
            if (videoIndex > -1) {
                sampleVideos.splice(videoIndex, 1);
                currentVideos = currentVideos.filter(v => v.id !== currentVideoForDelete.id);
                
                // تحديث العرض
                document.getElementById('videosGrid').innerHTML = renderVideos(currentVideos);
                document.getElementById('totalVideos').textContent = currentVideos.length;
                document.getElementById('totalViews').textContent = calculateTotalViews();
                
                // إعادة إرفاق الأحداث
                attachVideoEvents();
                
                showAlert('تم حذف الفيديو بنجاح', 'success');
            }
        }
        
        deleteModal.classList.remove('active');
        currentVideoForDelete = null;
    }
    
    function openVideoModal(video) {
        document.getElementById('videoModalTitle').textContent = video.title;
        document.getElementById('videoModalDesc').textContent = video.description;
        document.getElementById('videoModalGrade').textContent = video.grade;
        document.getElementById('videoModalViews').textContent = video.views;
        document.getElementById('videoModalDate').textContent = video.date;
        
        const videoPlayer = document.getElementById('modalVideoPlayer');
        videoPlayer.src = video.videoUrl;
        videoPlayer.load();
        
        videoModal.classList.add('active');
    }
    
    // ===== دوال مساعدة عامة =====
    
    function formatFileSize(bytes) {
        if (!bytes || bytes === 0) return '0 بایت';
        const k = 1024;
        const sizes = ['بایت', 'كيلوبایت', 'ميجابایت', 'جيجابایت'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
    
    function generateRandomCode() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let code = '';
        for (let i = 0; i < 8; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return code;
    }
    
    function calculateRemainingTime(percentage) {
        if (percentage >= 100) return '0 ثانية';
        
        const totalSeconds = 30;
        const remainingSeconds = Math.round((100 - percentage) / 100 * totalSeconds);
        
        if (remainingSeconds < 60) {
            return `${remainingSeconds} ثانية`;
        } else {
            const minutes = Math.floor(remainingSeconds / 60);
            const seconds = remainingSeconds % 60;
            return `${minutes}:${seconds.toString().padStart(2, '0')} دقيقة`;
        }
    }
    
    function getGradeText(gradeValue) {
        switch(gradeValue) {
            case 'first': return 'الصف الأول الثانوي';
            case 'second': return 'الصف الثاني الثانوي';
            case 'third': return 'الصف الثالث الثانوي';
            default: return gradeValue;
        }
    }
    
    function showAlert(message, type) {
        let alertContainer = document.getElementById('alertContainer');
        
        // إنشاء container إذا لم يكن موجوداً
        if (!alertContainer) {
            alertContainer = document.createElement('div');
            alertContainer.id = 'alertContainer';
            alertContainer.style.cssText = `
                position: fixed;
                top: 90px;
                left: 20px;
                right: 20px;
                z-index: 1100;
                display: flex;
                flex-direction: column;
                gap: 10px;
                pointer-events: none;
            `;
            document.body.appendChild(alertContainer);
        }
        
        const alert = document.createElement('div');
        alert.className = `alert-message alert-${type}`;
        
        let icon = 'info-circle';
        if (type === 'success') icon = 'check-circle';
        if (type === 'error') icon = 'exclamation-circle';
        if (type === 'warning') icon = 'exclamation-triangle';
        
        alert.innerHTML = `
            <i class="fas fa-${icon}"></i>
            <span>${message}</span>
        `;
        
        alertContainer.appendChild(alert);
        
        // إزالة التنبيه بعد 5 ثوانٍ
        setTimeout(() => {
            if (alert.parentNode) {
                alert.remove();
            }
        }, 5000);
    }
    
    // تغيير حجم النافذة
    window.addEventListener('resize', function() {
        if (window.innerWidth > 992) {
            sidebar.classList.remove('active');
        }
    });
    
    // تهيئة الصفحة الرئيسية
    showDashboard();
// ===== تحسين التنقل في Mobile =====
function initMobileNavigation() {
    const mobileNavItems = document.querySelectorAll('.mobile-bottom-nav .nav-item');
    
    if (mobileNavItems.length === 0) {
        console.warn('عناصر التنقل الموبايل غير موجودة');
        return;
    }
    
    mobileNavItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // إزالة النشاط من جميع العناصر
            mobileNavItems.forEach(navItem => {
                navItem.classList.remove('active');
            });
            
            // إضافة النشاط للعنصر الحالي
            this.classList.add('active');
            
            // تحميل المحتوى بناءً على الصفحة
            const page = this.getAttribute('data-page');
            loadPageFromMobile(page);
            
            // إغلاق الشريط الجانبي إذا كان مفتوحاً
            if (sidebar) {
                sidebar.classList.remove('active');
            }
        });
    });
}

function loadPageFromMobile(page) {
    let pageTitle = '';
    
    switch(page) {
        case 'dashboard':
            pageTitle = 'الإحصائيات';
            break;
        case 'students':
            pageTitle = 'الطلاب';
            break;
        case 'registration':
            pageTitle = 'طلبات التسجيل';
            break;
        case 'upload':
            pageTitle = 'رفع فيديو';
            break;
        case 'videos':
            pageTitle = 'قائمة الفيديوهات';
            break;
        case 'settings':
            pageTitle = 'إعدادات الموقع';
            break;
        default:
            pageTitle = 'الإحصائيات';
    }
    
    loadPageContent(pageTitle);
    
    // تحديث الشريط الجانبي أيضاً
    updateSidebarForPage(page);
}

function updateSidebarForPage(page) {
    const sidebarLinks = document.querySelectorAll('.sidebar-nav a');
    
    // إزالة النشاط من جميع الروابط
    sidebarLinks.forEach(link => {
        link.classList.remove('active');
        if (link.parentElement.classList.contains('nav-item')) {
            link.parentElement.classList.remove('active');
        }
    });
    
    // العثور على الرابط المناسب
    let targetLink = null;
    
    switch(page) {
        case 'dashboard':
            targetLink = document.querySelector('.sidebar-nav a:nth-child(1)');
            break;
        case 'students':
            targetLink = document.querySelector('.sidebar-nav a span:contains("الطلاب")')?.closest('a');
            break;
        case 'registration':
            targetLink = document.querySelector('.sidebar-nav a span:contains("طلبات التسجيل")')?.closest('a');
            break;
        case 'upload':
            targetLink = document.querySelector('.sidebar-nav a span:contains("رفع فيديو")')?.closest('a');
            break;
        case 'videos':
            targetLink = document.querySelector('.sidebar-nav a span:contains("قائمة الفيديوهات")')?.closest('a');
            break;
        case 'settings':
            targetLink = document.querySelector('.sidebar-nav a span:contains("إعدادات الموقع")')?.closest('a');
            break;
    }
    
    if (targetLink) {
        targetLink.classList.add('active');
        if (targetLink.parentElement.classList.contains('nav-item')) {
            targetLink.parentElement.classList.add('active');
        }
    }
}

function loadPageFromMobile(page) {
    let pageTitle = '';
    
    switch(page) {
        case 'dashboard':
            pageTitle = 'الإحصائيات';
            break;
        case 'students':
            pageTitle = 'الطلاب';
            break;
        case 'registration':
            pageTitle = 'طلبات التسجيل';
            break;
        case 'upload':
            pageTitle = 'رفع فيديو';
            break;
        case 'videos':
            pageTitle = 'قائمة الفيديوهات';
            break;
        case 'settings':
            pageTitle = 'إعدادات الموقع';
            break;
        default:
            pageTitle = 'الإحصائيات';
    }
    
    loadPageContent(pageTitle);
}
// ===== تحسين التنقل في Mobile =====


function loadPageFromMobile(page) {
    let pageTitle = '';
    
    switch(page) {
        case 'dashboard':
            pageTitle = 'الإحصائيات';
            break;
        case 'students':
            pageTitle = 'الطلاب';
            break;
        case 'registration':
            pageTitle = 'طلبات التسجيل';
            break;
        case 'upload':
            pageTitle = 'رفع فيديو';
            break;
        case 'videos':
            pageTitle = 'قائمة الفيديوهات';
            break;
        case 'settings':
            pageTitle = 'إعدادات الموقع';
            break;
        default:
            pageTitle = 'الإحصائيات';
    }
    
    loadPageContent(pageTitle);
}

function updateSidebarNavigation(page) {
    const navItems = document.querySelectorAll('.sidebar-nav a');
    
    // إزالة النشاط من جميع العناصر
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.parentElement.classList.contains('nav-item')) {
            item.parentElement.classList.remove('active');
        }
    });
    
    // تحديد العنصر المناسب في الشريط الجانبي
    let targetItem = null;
    
    switch(page) {
        case 'dashboard':
            targetItem = document.querySelector('.sidebar-nav a[href="#"]:first-child');
            break;
        case 'students':
            targetItem = document.querySelector('.sidebar-nav a span:contains("الطلاب")').closest('a');
            break;
        case 'registration':
            targetItem = document.querySelector('.sidebar-nav a span:contains("طلبات التسجيل")').closest('a');
            break;
        case 'upload':
            targetItem = document.querySelector('.sidebar-nav a span:contains("رفع فيديو")').closest('a');
            break;
        case 'videos':
            targetItem = document.querySelector('.sidebar-nav a span:contains("قائمة الفيديوهات")').closest('a');
            break;
        case 'settings':
            targetItem = document.querySelector('.sidebar-nav a span:contains("إعدادات الموقع")').closest('a');
            break;
    }
    
    if (targetItem) {
        targetItem.classList.add('active');
        if (targetItem.parentElement.classList.contains('nav-item')) {
            targetItem.parentElement.classList.add('active');
        }
    }
}

// ===== معالجة أزرار الإغلاق في جميع الـ Modals =====
function initCloseButtons() {
    // إضافة حدث لجميع أزرار الإغلاق
    document.addEventListener('click', function(e) {
        // التحقق إذا كان العنصر أو والديه يحتوي على class close-modal
        let closeElement = null;
        
        if (e.target.classList.contains('close-modal')) {
            closeElement = e.target;
        } else if (e.target.closest('.close-modal')) {
            closeElement = e.target.closest('.close-modal');
        }
        
        if (closeElement) {
            const modal = closeElement.closest('.modal');
            if (modal) {
                modal.classList.remove('active');
                
                // إيقاف الفيديو إذا كان يعمل
                const videoPlayer = modal.querySelector('video');
                if (videoPlayer) {
                    videoPlayer.pause();
                    videoPlayer.currentTime = 0;
                }
                
                // إعادة تعيين نماذج الإدخال
                const forms = modal.querySelectorAll('form');
                forms.forEach(form => form.reset());
                
                // إخفاء المحتوى الديناميكي
                const generatedCodes = modal.querySelector('#generatedCodes');
                if (generatedCodes) {
                    generatedCodes.style.display = 'none';
                }
            }
        }
    });
    
    // إضافة أحداث التبويبات في إعدادات الطالب
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('settings-tab') || 
            e.target.closest('.settings-tab')) {
            
            const tab = e.target.classList.contains('settings-tab') ? 
                e.target : e.target.closest('.settings-tab');
            
            if (tab) {
                const tabName = tab.getAttribute('data-tab');
                showSettingsTab(tabName);
            }
        }
    });
}

// ===== تهيئة النظام =====

// تهيئة الـ Modals
initModals();

// تهيئة أزرار الإغلاق
initCloseButtons();

// تهيئة التنقل في Mobile
initMobileNavigation();

// تهيئة الصفحة الرئيسية
showDashboard();



}


);
