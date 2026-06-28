// تأثير لتغيير مؤشرات الـ GPU والـ VRAM بشكل عشوائي حي (Simulation) لمحاكاة السيرفرات الحقيقية
document.addEventListener("DOMContentLoaded", () => {
    // تشغيل نظام العدادات التلقائي بمجرد تحميل الواجهة الأولى
    initAnimatedCounters();
});

// 1. محرك التنقل الكامل بين الصفحات والأنظمة بنظام (SPA Engine)
function switchPage(pageId) {
    // جلب كافة الأقسام/الصفحات وإخفائها
    const pages = document.querySelectorAll(".app-page");
    pages.forEach(page => {
        page.classList.remove("active-page");
    });

    // إظهار الصفحة المحددة المستهدفة بالـ ID
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add("active-page");
    }

    // إدارة وتحديث زر القائمة الجانبية النشط برمجياً ومحاذاة التحديد
    const menuButtons = document.querySelectorAll(".menu-item");
    menuButtons.forEach(btn => {
        btn.classList.remove("active");
    });
    
    // ربط الضغطة بالزر الصحيح
    if(event && event.currentTarget) {
        event.currentTarget.classList.add("active");
    }

    // إعادة تدوير تشغيل العدادات إذا رجع المستخدم للصفحة الرئيسية للأهمية
    if(pageId === 'main-dashboard') {
        initAnimatedCounters();
    }
}

// 2. نظام العدادات المتحركة للأرقام الذكية بشكل تفاعلي سلس
function initAnimatedCounters() {
    const counters = document.querySelectorAll(".animated-counter");
    counters.forEach(counter => {
        counter.innerText = "0"; // تصفير قبل الحركة
        const target = +counter.getAttribute("data-target");
        const increment = target / 40; // سرعة الـ Step الخاص بالعد
        
        const updateCount = () => {
            const current = +counter.innerText;
            if (current < target) {
                counter.innerText = Math.ceil(current + increment);
                setTimeout(updateCount, 20);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
}

// 3. نظام ومحرك إضافة الكروت والمهام البرمجية لايف للـ UI
function handleAddTaskSubmit(event) {
    event.preventDefault();

    const title = document.getElementById("taskTitleInput").value;
    const desc = document.getElementById("taskDescInput").value;

    const pendingContainer = document.getElementById("pendingTasksContainer");

    // بناء الهيكل البرمجي المخصص للكارت ببوتستراب 5 الفاخر والمطور
    const taskCard = document.createElement("div");
    taskCard.className = "task-premium-card border-left-blue slide-in-row";
    taskCard.innerHTML = `
        <div class="task-card-icon text-blue"><i class="bi bi-code-slash"></i></div>
        <div class="task-card-body">
            <h5>${title}</h5>
            <p>${desc}</p>
            <div class="task-footer">
                <span class="badge bg-light text-dark border"><i class="bi bi-clock me-1"></i> أولوية عادية</span>
                <button class="btn btn-sm btn-outline-success" onclick="moveTaskToComplete(this)">تحديد كمكتملة <i class="bi bi-arrow-left-short"></i></button>
            </div>
        </div>
    `;

    // حقن الكارت في أعلى المهام الجارية فوراً
    pendingContainer.insertBefore(taskCard, pendingContainer.firstChild);

    // إغلاق نافذة الـ Modal ومسح المدخلات تنظيمياً
    const modalElement = document.getElementById("addTaskModal");
    const modalInstance = bootstrap.Modal.getInstance(modalElement);
    modalInstance.hide();
    document.getElementById("newTaskForm").reset();
}

// 4. آلية نقل المهام وحركتها التفاعلية من عميد التنفيذ إلى عمود المكتملة
function moveTaskToComplete(buttonElement) {
    const card = buttonElement.closest(".task-premium-card");
    const completedContainer = document.getElementById("completedTasksContainer");

    // تعديل استايل الكارت الخارجي والألوان برمجياً لتدل على الاكتمال
    card.classList.remove("border-left-blue");
    card.classList.add("border-left-green");
    
    // استبدال الأيقونة وأزرار التكميل بشارات فحص نهائية
    const iconBox = card.querySelector(".task-card-icon");
    iconBox.className = "task-card-icon text-green";
    iconBox.innerHTML = `<i class="bi bi-check-all"></i>`;

    const footer = card.querySelector(".task-footer");
    footer.innerHTML = `<span class="badge bg-success-subtle text-success"><i class="bi bi-check-circle me-1"></i> تم المراجعة</span>`;

    // نقل الكارت جغرافياً داخل الـ DOM بتأثير حركي ناعم
    completedContainer.insertBefore(card, completedContainer.firstChild);
}

// 5. محاذاة ومعالجة تحويلات الأموال الحية وخصمها من كرت الفيزا الرقمية
function handleCryptoTransfer(event) {
    event.preventDefault();

    const amountInput = document.getElementById("transferAmount");
    const transferValue = parseFloat(amountInput.value);
    const balanceElement = document.getElementById("liveWalletBalance");

    // تنظيف وعزل رمز الدولار لقراءة الرقم الرياضي الحالي
    let currentBalance = parseFloat(balanceElement.innerText.replace("$", "").replace(",", ""));

    if (transferValue > currentBalance) {
        alert("عذراً، الرصيد المتاح في المحفظة الرقمية غير كافٍ لإتمام هذه المعاملة المرتفعة.");
        return;
    }

    // خصم القيمة وتحديث الحساب الرياضي فوراً قدام العميل
    let newBalance = currentBalance - transferValue;
    balanceElement.innerText = `$${newBalance.toLocaleString(undefined, {minimumFractionDigits: 2})}`;

    // تنظيف واجهة المدخلات المالية بنجاح للطمأنينة
    amountInput.value = "";
    alert(`تمت عملية التحويل بنجاح! تم خصم $${transferValue} وإرسالها للمستلم المتصل بالسحابة.`);
}