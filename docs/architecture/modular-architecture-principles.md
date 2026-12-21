# Modular Architecture Principles | اصول معماری ماژولار

## English

Catana's architectural direction favors clear business responsibility boundaries and controlled collaboration between capabilities.

### Principles
1. **Business-focused boundaries:** group related responsibilities around meaningful business capabilities.
2. **Explicit ownership:** each capability should have a clear owner for its rules and data.
3. **Controlled collaboration:** interactions between capabilities should be intentional and use clearly defined contracts.
4. **Low coupling:** a change in one area should not unnecessarily force changes in unrelated areas.
5. **High cohesion:** related business rules should remain close to the capability responsible for them.
6. **Shared foundations with care:** common services should support capabilities without becoming a place for unrelated business rules.
7. **Evolution through evidence:** boundaries should evolve when business needs and experience justify it, not through accidental structural drift.

### What this means
The goal is not to split every feature into a separate service. The goal is to preserve understandable boundaries and make changes safer as the product grows.

This is a statement of architectural principles, not a public description of internal module names or project references.

## فارسی

جهت‌گیری معماری کاتانا بر مرزبندی روشن مسئولیت‌های کسب‌وکار و همکاری کنترل‌شده میان قابلیت‌ها تأکید دارد.

### اصول
۱. **مرزبندی مبتنی بر کسب‌وکار:** مسئولیت‌های مرتبط باید بر اساس قابلیت‌های معنادار تجاری گروه‌بندی شوند.
۲. **مالکیت مشخص:** هر قابلیت باید مالک روشنی برای قواعد و داده‌های خود داشته باشد.
۳. **همکاری کنترل‌شده:** تعامل میان قابلیت‌ها باید هدفمند و مبتنی بر قراردادهای روشن باشد.
۴. **وابستگی کم:** تغییر در یک حوزه نباید بدون ضرورت باعث تغییر در حوزه‌های نامرتبط شود.
۵. **انسجام بالا:** قواعد تجاری مرتبط باید در نزدیکی قابلیتی باقی بمانند که مسئول آن‌هاست.
۶. **استفاده سنجیده از پایه‌های مشترک:** خدمات مشترک باید از قابلیت‌ها پشتیبانی کنند، نه اینکه به محلی برای انباشته‌شدن قواعد نامرتبط تبدیل شوند.
۷. **تکامل مبتنی بر شواهد:** مرزها زمانی تغییر کنند که نیاز کسب‌وکار و تجربه عملی آن را توجیه کند، نه بر اثر تغییرات ساختاری ناخواسته.

### مفهوم عملی
هدف، تبدیل هر قابلیت به یک سرویس مستقل نیست. هدف حفظ مرزهای قابل‌درک و ایمن‌ترکردن تغییرات هم‌زمان با رشد محصول است.

این سند اصول معماری را بیان می‌کند و نام ماژول‌های داخلی یا وابستگی‌های پروژه را منتشر نمی‌کند.
