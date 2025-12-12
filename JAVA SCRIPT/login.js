// عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // عناصر DOM
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const showRegisterFormBtn = document.getElementById('showRegisterForm');
    const showLoginFormBtn = document.getElementById('showLoginForm');
    const togglePasswordBtn = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    const alertsContainer = document.getElementById('alertsContainer');
    
    // حقول إنشاء الحساب
    const firstNameInput = document.getElementById('firstName');
    const emailInput = document.getElementById('email');
    const fatherNameInput = document.getElementById('fatherName');
    const grandfatherNameInput = document.getElementById('grandfatherName');
    const fullNameInput = document.getElementById('fullName');
    const registerPasswordInput = document.getElementById('registerPassword');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const toggleRegisterPasswordBtn = document.getElementById('toggleRegisterPassword');
    const toggleConfirmPasswordBtn = document.getElementById('toggleConfirmPassword');
    const passwordStrengthFill = document.getElementById('passwordStrengthFill');
    const passwordStrengthText = document.getElementById('passwordStrengthText');
    const passwordStrengthContainer = document.querySelector('.password-strength-container');
    
    // بيانات تسجيل الدخول للادمين
    const ADMIN_PHONE = "01234567891";
    const ADMIN_PASSWORD = "01234567891";
    const ADMIN_REDIRECT = "../HTML/admin.html";
    const STUDENT_REDIRECT = "student.html";
    
    // تهيئة الألوان والتنسيق
    document.body.style.backgroundColor = "#ffffff";
    
    // معالجة نسيت كلمة المرور
    const forgotPasswordLink = document.querySelector('.forgot-password');
    forgotPasswordLink.addEventListener('click', function(e) {
        e.preventDefault();
        showAlert('للاستفسار عن كلمة المرور، يرجى التواصل مع الإدارة على الرقم: 0500000000', 'info');
    });
    
    // الانتقال بين نماذج تسجيل الدخول وإنشاء الحساب
    showRegisterFormBtn.addEventListener('click', function() {
        loginForm.classList.remove('active');
        loginForm.style.display = 'none';
        registerForm.classList.add('active');
        registerForm.style.display = 'block';
        showAlert('يرجى ملء جميع الحقول لإنشاء حساب جديد', 'info');
    });
    
    showLoginFormBtn.addEventListener('click', function() {
        registerForm.classList.remove('active');
        registerForm.style.display = 'none';
        loginForm.classList.add('active');
        loginForm.style.display = 'block';
        showAlert('أدخل رقم هاتفك وكلمة المرور لتسجيل الدخول', 'info');
    });
    
    // إظهار/إخفاء كلمة المرور - تسجيل الدخول
    togglePasswordBtn.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        // تغيير الأيقونة
        const icon = this.querySelector('i');
        if (type === 'password') {
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        } else {
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        }
    });
    
    // إظهار/إخفاء كلمة المرور - إنشاء حساب
    toggleRegisterPasswordBtn.addEventListener('click', function() {
        const type = registerPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        registerPasswordInput.setAttribute('type', type);
        
        // تغيير الأيقونة
        const icon = this.querySelector('i');
        if (type === 'password') {
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        } else {
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        }
    });
    
    // إظهار/إخفاء تأكيد كلمة المرور - إنشاء حساب
    toggleConfirmPasswordBtn.addEventListener('click', function() {
        const type = confirmPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        confirmPasswordInput.setAttribute('type', type);
        
        // تغيير الأيقونة
        const icon = this.querySelector('i');
        if (type === 'password') {
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        } else {
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        }
    });
    
    // تحديث الاسم الكامل تلقائياً
    function updateFullName() {
        const firstName = firstNameInput.value.trim();
        const fatherName = fatherNameInput.value.trim();
        const grandfatherName = grandfatherNameInput.value.trim();
        
        let fullName = '';
        
        if (firstName) fullName += firstName;
        if (fatherName) fullName += ' ' + fatherName;
        if (grandfatherName) fullName += ' ' + grandfatherName;
        
        fullNameInput.value = fullName.trim();
    }
    
    // استماع لتغييرات حقول الاسم
    firstNameInput.addEventListener('input', updateFullName);
    fatherNameInput.addEventListener('input', updateFullName);
    grandfatherNameInput.addEventListener('input', updateFullName);
    
    // تحقق من قوة كلمة المرور
    function checkPasswordStrength(password) {
        let strength = 0;
        let text = 'ضعيفة';
        let className = 'password-strength-weak';
        
        if (!password) {
            passwordStrengthFill.style.width = '0%';
            passwordStrengthText.textContent = 'قوة كلمة المرور: ضعيفة';
            passwordStrengthContainer.className = 'password-strength-container password-strength-weak';
            return;
        }
        
        // طول كلمة المرور
        if (password.length >= 8) strength += 25;
        if (password.length >= 12) strength += 15;
        
        // تحتوي على أحرف كبيرة
        if (/[A-Z]/.test(password)) strength += 20;
        
        // تحتوي على أحرف صغيرة
        if (/[a-z]/.test(password)) strength += 15;
        
        // تحتوي على أرقام
        if (/[0-9]/.test(password)) strength += 20;
        
        // تحتوي على رموز خاصة
        if (/[^A-Za-z0-9]/.test(password)) strength += 15;
        
        // تحديد مستوى القوة
        if (strength >= 80) {
            text = 'قوية جداً';
            className = 'password-strength-strong';
        } else if (strength >= 60) {
            text = 'جيدة';
            className = 'password-strength-good';
        } else if (strength >= 40) {
            text = 'متوسطة';
            className = 'password-strength-medium';
        } else {
            text = 'ضعيفة';
            className = 'password-strength-weak';
        }
        
        // تحديث الواجهة
        passwordStrengthFill.style.width = strength + '%';
        passwordStrengthText.textContent = `قوة كلمة المرور: ${text}`;
        passwordStrengthContainer.className = `password-strength-container ${className}`;
        
        return strength;
    }
    
    // استماع لتغييرات كلمة المرور
    registerPasswordInput.addEventListener('input', function() {
        checkPasswordStrength(this.value);
        
        // التحقق من تطابق كلمات المرور
        if (confirmPasswordInput.value && this.value !== confirmPasswordInput.value) {
            confirmPasswordInput.style.borderColor = '#e53e3e';
            confirmPasswordInput.style.boxShadow = '0 0 0 3px rgba(229, 62, 62, 0.1)';
        } else if (confirmPasswordInput.value) {
            confirmPasswordInput.style.borderColor = '#38a169';
            confirmPasswordInput.style.boxShadow = '0 0 0 3px rgba(56, 161, 105, 0.1)';
        }
    });
    
    // استماع لتغييرات تأكيد كلمة المرور
    confirmPasswordInput.addEventListener('input', function() {
        if (registerPasswordInput.value !== this.value) {
            this.style.borderColor = '#e53e3e';
            this.style.boxShadow = '0 0 0 3px rgba(229, 62, 62, 0.1)';
        } else {
            this.style.borderColor = '#38a169';
            this.style.boxShadow = '0 0 0 3px rgba(56, 161, 105, 0.1)';
        }
    });
    
    // التحقق من صحة رقم الهاتف (11-12 رقم فقط)
    function validatePhoneNumber(phone) {
        // إزالة المسافات والرموز
        const cleanedPhone = phone.replace(/\s+/g, '').replace(/[^\d]/g, '');
        
        // التحقق من الطول فقط (11-12 رقم)
        if (cleanedPhone.length < 11 || cleanedPhone.length > 12) {
            return false;
        }
        
        // التحقق من أن جميع الأحرف أرقام
        return /^\d+$/.test(cleanedPhone);
    }
    
    // معالجة نموذج تسجيل الدخول
    document.getElementById('login').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const phone = document.getElementById('phone').value.trim();
        const password = document.getElementById('password').value;
        const rememberMe = document.getElementById('rememberMe').checked;
        
        // التحقق من صحة البيانات
        if (!phone || !password) {
            showAlert('يرجى ملء جميع الحقول', 'error');
            return;
        }
        
        // التحقق من صحة رقم الهاتف (11-12 رقم فقط)
        if (!validatePhoneNumber(phone)) {
            showAlert('رقم الهاتف غير صحيح. يجب أن يكون بين 11-12 رقم', 'error');
            return;
        }
        
        if (password.length < 8) {
            showAlert('كلمة المرور يجب أن تكون على الأقل 8 أحرف', 'error');
            return;
        }
        
        // تنظيف رقم الهاتف للمقارنة
        const cleanedPhone = phone.replace(/\s+/g, '').replace(/[^\d]/g, '');
        
        // محاكاة إرسال البيانات
        showAlert('جاري تسجيل الدخول...', 'info');
        
        // محاكاة طلب AJAX
        setTimeout(() => {
            // التحقق من بيانات الادمين
            if (cleanedPhone === ADMIN_PHONE && password === ADMIN_PASSWORD) {
                showAlert('تم تسجيل الدخول كمسؤول! يتم توجيهك الآن...', 'success');
                
                // حفظ حالة "تذكرني" في localStorage
                if (rememberMe) {
                    localStorage.setItem('rememberedUser', phone);
                    localStorage.setItem('userType', 'admin');
                } else {
                    localStorage.removeItem('rememberedUser');
                    localStorage.removeItem('userType');
                }
                
                // محاكاة إعادة التوجيه بعد 2 ثانية
                setTimeout(() => {
                    window.location.href = ADMIN_REDIRECT;
                }, 2000);
            } 
            // التحقق من بيانات الطالب
            else if (cleanedPhone === "01553111462" && password === "22351570") {
                showAlert('تم تسجيل الدخول بنجاح! يتم توجيهك الآن...', 'success');
                
                // حفظ حالة "تذكرني" في localStorage
                if (rememberMe) {
                    localStorage.setItem('rememberedUser', phone);
                    localStorage.setItem('userType', 'student');
                } else {
                    localStorage.removeItem('rememberedUser');
                    localStorage.removeItem('userType');
                }
                
                // محاكاة إعادة التوجيه بعد 2 ثانية
                setTimeout(() => {
                    window.location.href = STUDENT_REDIRECT;
                }, 2000);
            } 
            // التحقق من بيانات الطالب المسجلين في localStorage
            else {
                const existingUsers = JSON.parse(localStorage.getItem('flexUsers') || '[]');
                const user = existingUsers.find(u => {
                    const userPhone = u.phone.replace(/\s+/g, '').replace(/[^\d]/g, '');
                    return userPhone === cleanedPhone && u.password === password;
                });
                
                if (user) {
                    showAlert('تم تسجيل الدخول بنجاح! يتم توجيهك الآن...', 'success');
                    
                    // حفظ حالة "تذكرني" في localStorage
                    if (rememberMe) {
                        localStorage.setItem('rememberedUser', phone);
                        localStorage.setItem('userType', 'student');
                        localStorage.setItem('currentUser', JSON.stringify(user));
                    } else {
                        localStorage.removeItem('rememberedUser');
                        localStorage.removeItem('userType');
                        localStorage.setItem('currentUser', JSON.stringify(user));
                    }
                    
                    // محاكاة إعادة التوجيه بعد 2 ثانية
                    setTimeout(() => {
                        window.location.href = STUDENT_REDIRECT;
                    }, 2000);
                } else {
                    // بيانات خاطئة
                    showAlert('رقم الهاتف أو كلمة المرور غير صحيحة', 'error');
                }
            }
        }, 1500);
    });
    
    // معالجة نموذج إنشاء الحساب
    document.getElementById('register').addEventListener('submit', function(e) {
        e.preventDefault();
        
        // جمع بيانات النموذج
        const formData = {
            firstName: document.getElementById('firstName').value.trim(),
            fatherName: document.getElementById('fatherName').value.trim(),
            grandfatherName: document.getElementById('grandfatherName').value.trim(),
            fullName: document.getElementById('fullName').value.trim(),
            phone: document.getElementById('registerPhone').value.trim(),
            guardianPhone: document.getElementById('guardianPhone').value.trim(),
            password: document.getElementById('registerPassword').value,
            confirmPassword: document.getElementById('confirmPassword').value,
            grade: document.getElementById('grade').value,
            educationSystem: document.getElementById('educationSystem').value,
            termsAgreed: document.getElementById('termsAgreement').checked
        };
        
        // التحقق من صحة البيانات
        const errors = [];
        
        // التحقق من الحقول المطلوبة
        if (!formData.firstName) errors.push('الاسم الأول');
        if (!formData.fatherName) errors.push('اسم الأب');
        if (!formData.grandfatherName) errors.push('اسم الجد');
        if (!formData.phone) errors.push('رقم الهاتف');
        if (!formData.guardianPhone) errors.push('رقم هاتف ولي الأمر');
        if (!formData.password) errors.push('كلمة المرور');
        if (!formData.confirmPassword) errors.push('تأكيد كلمة المرور');
        if (!formData.grade) errors.push('الصف الدراسي');
        if (!formData.educationSystem) errors.push('نظام التعليم');
        
        if (errors.length > 0) {
            showAlert(`يرجى ملء الحقول التالية: ${errors.join('، ')}`, 'error');
            return;
        }
        
        // التحقق من موافقة الشروط
        if (!formData.termsAgreed) {
            showAlert('يجب الموافقة على الشروط والأحكام لإنشاء الحساب', 'error');
            return;
        }
        
        // تنظيف أرقام الهواتف
        const cleanedPhone = formData.phone.replace(/\s+/g, '').replace(/[^\d]/g, '');
        const cleanedGuardianPhone = formData.guardianPhone.replace(/\s+/g, '').replace(/[^\d]/g, '');
        
        // التحقق من صحة أرقام الهواتف (11-12 رقم فقط)
        if (!validatePhoneNumber(formData.phone)) {
            showAlert('رقم الهاتف غير صحيح. يجب أن يكون بين 11-12 رقم', 'error');
            return;
        }
        
        if (!validatePhoneNumber(formData.guardianPhone)) {
            showAlert('رقم هاتف ولي الأمر غير صحيح. يجب أن يكون بين 11-12 رقم', 'error');
            return;
        }
        
        // التحقق من كلمة المرور
        if (formData.password.length < 8) {
            showAlert('كلمة المرور يجب أن تكون على الأقل 8 أحرف', 'error');
            return;
        }
        
        // التحقق من تطابق كلمات المرور
        if (formData.password !== formData.confirmPassword) {
            showAlert('كلمة المرور وتأكيدها غير متطابقين', 'error');
            return;
        }
        
        // التحقق من قوة كلمة المرور
        const passwordStrength = checkPasswordStrength(formData.password);
        if (passwordStrength < 40) {
            showAlert('كلمة المرور ضعيفة جداً. يرجى اختيار كلمة مرور أقوى', 'error');
            return;
        }
        
        // التحقق من عدم تسجيل رقم الهاتف مسبقاً
        const existingUsers = JSON.parse(localStorage.getItem('flexUsers') || '[]');
        if (existingUsers.some(user => {
            const userPhone = user.phone.replace(/\s+/g, '').replace(/[^\d]/g, '');
            return userPhone === cleanedPhone;
        })) {
            showAlert('رقم الهاتف مسجل بالفعل. يرجى استخدام رقم آخر أو تسجيل الدخول', 'error');
            return;
        }
        
        // محاكاة إرسال البيانات
        showAlert('جاري إنشاء الحساب...', 'info');
        
        // محاكاة طلب AJAX
        setTimeout(() => {
            // إضافة المستخدم إلى localStorage (محاكاة لقاعدة البيانات)
            const newUser = {
                ...formData,
                phone: cleanedPhone,
                guardianPhone: cleanedGuardianPhone,
                id: Date.now(),
                createdAt: new Date().toISOString(),
                userType: 'student'
            };
            
            existingUsers.push(newUser);
            localStorage.setItem('flexUsers', JSON.stringify(existingUsers));
            
            showAlert('تم إنشاء الحساب بنجاح!', 'success');
            
            // الانتقال إلى نموذج تسجيل الدخول بعد إنشاء الحساب
            setTimeout(() => {
                registerForm.classList.remove('active');
                registerForm.style.display = 'none';
                loginForm.classList.add('active');
                loginForm.style.display = 'block';
                
                // تعبئة رقم الهاتف في نموذج تسجيل الدخول
                document.getElementById('phone').value = formData.phone;
                
                showAlert('يمكنك الآن تسجيل الدخول باستخدام رقم هاتفك', 'success');
            }, 1500);
        }, 2000);
    });
    
    // دالة لعرض رسائل التنبيه
    function showAlert(message, type) {
        // إزالة أي رسالة سابقة
        while (alertsContainer.firstChild) {
            alertsContainer.removeChild(alertsContainer.firstChild);
        }
        
        // إنشاء رسالة جديدة
        const alert = document.createElement('div');
        alert.className = `alert ${type}`;
        
        // اختيار الأيقونة المناسبة بناءً على النوع
        let iconClass = '';
        switch (type) {
            case 'success': iconClass = 'fas fa-check-circle'; break;
            case 'error': iconClass = 'fas fa-exclamation-circle'; break;
            case 'info': iconClass = 'fas fa-info-circle'; break;
            default: iconClass = 'fas fa-info-circle';
        }
        
        alert.innerHTML = `
            <i class="${iconClass}"></i>
            <span>${message}</span>
        `;
        
        // إضافة الرسالة إلى الحاوية
        alertsContainer.appendChild(alert);
        
        // إخفاء الرسالة بعد 5 ثوانٍ (ما عدا رسائل النجاح في عملية تسجيل الدخول)
        if (type !== 'success' || !message.includes('تسجيل الدخول')) {
            setTimeout(() => {
                if (alert.parentNode === alertsContainer) {
                    alert.style.opacity = '0';
                    alert.style.transition = 'opacity 0.5s ease';
                    setTimeout(() => {
                        if (alert.parentNode === alertsContainer) {
                            alertsContainer.removeChild(alert);
                        }
                    }, 500);
                }
            }, 5000);
        }
    }
    
    // التحقق من وجود مستخدم مسجل مسبقاً (لميزة "تذكرني")
    const rememberedUser = localStorage.getItem('rememberedUser');
    const userType = localStorage.getItem('userType');
    if (rememberedUser) {
        document.getElementById('phone').value = rememberedUser;
        document.getElementById('rememberMe').checked = true;
        if (userType === 'admin') {
            showAlert('تم استرجاع بيانات المسؤول السابقة. أدخل كلمة المرور فقط', 'info');
        } else {
            showAlert('تم استرجاع بياناتك السابقة. أدخل كلمة المرور فقط', 'info');
        }
    }
    
    // تهيئة الصفحة
    updateFullName();
    showAlert('مرحباً بك في منصة Flex التعليمية مع المعلم محمد فواد', 'info');
    
    // إضافة تأثيرات تفاعلية إضافية
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(input => {
        // تأثير عند التركيز
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        // تأثير عند إزالة التركيز
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });
    
    // تحسين تجربة المستخدم على الأجهزة المحمولة
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
        
        // تحسين قابلية النقر على الأجهزة التي تعمل باللمس
        const buttons = document.querySelectorAll('button, .btn, .back-link');
        buttons.forEach(button => {
            button.style.minHeight = '44px';
            button.style.minWidth = '44px';
        });
    }
});