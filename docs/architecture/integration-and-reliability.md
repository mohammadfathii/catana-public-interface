# Integration and Reliability Principles | اصول یکپارچه‌سازی و قابلیت اطمینان

## English

Catana's commerce experience may depend on coordinated activity across platform capabilities and external services. Integrations should preserve clear business outcomes even when individual steps are delayed or fail.

### Integration principles
- Use clear, purpose-specific contracts between collaborating capabilities.
- Keep ownership of business decisions with the responsible capability.
- Treat external services as dependencies that may be unavailable or slow.
- Communicate meaningful state changes to the relevant participants.
- Avoid exposing private integration details in customer-facing experiences.

### Reliability principles
- Important operations should be traceable.
- Repeated delivery or processing should not unintentionally duplicate business outcomes.
- Failures should be detectable and recoverable.
- Delayed work should have a clear operational status.
- Reconciliation should be possible where external outcomes and platform records may differ.

### Example areas
Payment confirmation, order updates, provider notifications, and delivery status are examples of activities that may require coordination.

This page does not describe internal messaging technology, event formats, job scheduling, retry policies, or infrastructure.

## فارسی

تجربه تجاری کاتانا ممکن است به هماهنگی میان قابلیت‌های پلتفرم و خدمات بیرونی وابسته باشد. یکپارچه‌سازی‌ها باید حتی در صورت تأخیر یا شکست برخی مراحل، نتیجه تجاری روشنی را حفظ کنند.

### اصول یکپارچه‌سازی
- برای همکاری میان قابلیت‌ها از قراردادهای روشن و متناسب با هدف استفاده شود.
- مالکیت تصمیم‌های تجاری نزد قابلیت مسئول باقی بماند.
- خدمات بیرونی به‌عنوان وابستگی‌هایی در نظر گرفته شوند که ممکن است کند یا موقتاً غیرقابل‌دسترس باشند.
- تغییرات معنادار وضعیت به مشارکت‌کنندگان مرتبط اطلاع داده شود.
- جزئیات خصوصی یکپارچه‌سازی در تجربه قابل مشاهده برای مشتری افشا نشوند.

### اصول قابلیت اطمینان
- عملیات مهم باید قابل پیگیری باشند.
- تحویل یا پردازش تکراری نباید ناخواسته نتیجه تجاری تکراری ایجاد کند.
- خطاها باید قابل تشخیص و بازیابی باشند.
- کارهای دارای تأخیر باید وضعیت عملیاتی روشنی داشته باشند.
- در مواردی که نتیجه خدمات بیرونی با سوابق پلتفرم متفاوت است، امکان تطبیق و رسیدگی باید وجود داشته باشد.

### نمونه حوزه‌ها
تأیید پرداخت، به‌روزرسانی سفارش، اطلاع‌رسانی به ارائه‌دهنده و وضعیت ارسال، نمونه فعالیت‌هایی هستند که ممکن است به هماهنگی نیاز داشته باشند.

این صفحه فناوری پیام‌رسانی داخلی، قالب رویدادها، زمان‌بندی وظایف، سیاست تلاش مجدد یا زیرساخت را شرح نمی‌دهد.
