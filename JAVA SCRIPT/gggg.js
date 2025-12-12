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
    
    // إرفاق أحداث الكروت والجدول
    attachStudentEvents();
    
    // تهيئة Modals
    initStudentModals();
