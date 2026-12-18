// نفذ التعليمات بعد اكتمال تحميل عناصر الصفحة.
document.addEventListener("DOMContentLoaded", function () {
  // حدد زر القائمة وقائمة التنقل.
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");

  // افتح القائمة أو أغلقها عند الضغط على زر الهاتف.
  if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
      const opened = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(opened));
      menuButton.textContent = opened ? "✕" : "☰";
    });
  }

  // اعرض السنة الحالية في تذييل كل صفحة.
  document.querySelectorAll(".current-year").forEach(function (element) {
    element.textContent = new Date().getFullYear();
  });

  // نموذج الاتصال موجود في صفحة Contact فقط.
  const form = document.querySelector("#contactForm");

  // لا تنفذ التحقق إذا لم يكن النموذج موجوداً في الصفحة الحالية.
  if (form) {
    // احصل على حقول النموذج ورسائل الخطأ.
    const nameField = document.querySelector("#fullName");
    const emailField = document.querySelector("#email");
    const dogField = document.querySelector("#dogName");
    const serviceField = document.querySelector("#service");
    const messageField = document.querySelector("#message");
    const status = document.querySelector("#formStatus");

    // اربط الحقول بعناصر رسائل الخطأ.
    const errors = {
      name: document.querySelector("#nameError"),
      email: document.querySelector("#emailError"),
      dog: document.querySelector("#dogError"),
      service: document.querySelector("#serviceError"),
      message: document.querySelector("#messageError")
    };

    // امسح رسالة الخطأ والتنسيق من الحقل.
    function clearError(field, errorElement) {
      field.classList.remove("invalid");
      errorElement.textContent = "";
    }

    // اعرض رسالة الخطأ وأضف إطاراً أحمر للحقل.
    function showError(field, errorElement, message) {
      field.classList.add("invalid");
      errorElement.textContent = message;
    }

    // تحقق من المدخلات عند الضغط على زر الإرسال.
    form.addEventListener("submit", function (event) {
      // امنع الإرسال الفعلي لأن المشروع لا يحتوي على خادم خلفي.
      event.preventDefault();

      // امسح الأخطاء القديمة ورسالة النتيجة.
      clearError(nameField, errors.name);
      clearError(emailField, errors.email);
      clearError(dogField, errors.dog);
      clearError(serviceField, errors.service);
      clearError(messageField, errors.message);
      status.textContent = "";

      // افترض أن النموذج صحيح إلى أن يظهر خطأ.
      let valid = true;

      // تحقق من الاسم الكامل.
      if (nameField.value.trim().length < 3) {
        showError(nameField, errors.name, "اكتب اسماً من 3 أحرف على الأقل.");
        valid = false;
      }

      // تحقق من صيغة البريد الإلكتروني.
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailField.value.trim())) {
        showError(emailField, errors.email, "أدخل بريداً إلكترونياً صحيحاً.");
        valid = false;
      }

      // تحقق من إدخال اسم الكلب ونوعه.
      if (dogField.value.trim().length < 2) {
        showError(dogField, errors.dog, "اكتب اسم الكلب ونوعه.");
        valid = false;
      }

      // تحقق من اختيار خدمة من القائمة.
      if (serviceField.value === "") {
        showError(serviceField, errors.service, "اختر الخدمة المطلوبة.");
        valid = false;
      }

      // تحقق من أن تفاصيل الرسالة لا تقل عن عشرة أحرف.
      if (messageField.value.trim().length < 10) {
        showError(messageField, errors.message, "اكتب تفاصيل لا تقل عن 10 أحرف.");
        valid = false;
      }

      // اعرض رسالة نجاح تجريبية إذا كانت كل الحقول صحيحة.
      if (valid) {
        status.textContent = "تم التحقق من البيانات بنجاح! الإرسال تجريبي ولا يصل إلى خادم.";
        form.reset();
      } else {
        // انقل المؤشر إلى أول حقل يحتوي على خطأ.
        form.querySelector(".invalid").focus();
      }
    });
  }
});
