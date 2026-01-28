// 1. الدوائر التي تلحق الماوس (كود تحريك الماوس)
const cursorDot = document.querySelector("[data-cursor-dot]");
const cursorOutline = document.querySelector("[data-cursor-outline]");

window.addEventListener("mousemove", (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// 2. كود ربط الفورم وإرسال البيانات مع دمج الهاتف
const forminit = new Forminit();
const FORM_ID = "ck3p7jz2w0m"; // Form ID الخاص بك

document.getElementById("contact-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = document.getElementById("submit-btn");
    const resultDiv = document.getElementById("result");
    
    // تعطيل الزر لمنع السبام (خطأ 429)
    btn.disabled = true;
    resultDiv.textContent = "جاري الإرسال...";
    
    const formData = new FormData(e.target);
    
    // جلب رقم الهاتف ونوع الخدمة من الـ IDs ودمجهم في خانة Message
    const phone = document.getElementById("user-phone").value;
    const service = document.getElementById("user-service").value;
    
    // هاد السطر هو اللي بيخلي الرقم يظهر عندك في خانة Message
    formData.append("fi-text-message", `رقم الهاتف: ${phone} | الخدمة: ${service}`);

    const { data, error } = await forminit.submit(FORM_ID, formData);

    if (error) {
        // إذا طلع خطأ كثرة الطلبات (429)
        if (error.message.includes("429")) {
            Swal.fire('تمهل!', 'انتظر 5 ثواني وحاول مرة أخرى.', 'warning');
        } else {
            Swal.fire('خطأ', 'فشل الإرسال: ' + error.message, 'error');
        }
        btn.disabled = false;
        resultDiv.textContent = "";
        return;
    }

    // رسالة النجاح وتصفير الخانات
    Swal.fire('تم بنجاح!', 'وصل حجزك يا بطل، سأكلمك قريباً.', 'success');
    e.target.reset();
    document.getElementById("user-phone").value = ""; 
    btn.disabled = false;
    resultDiv.textContent = "";
});