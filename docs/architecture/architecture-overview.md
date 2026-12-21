# Architecture Overview | نمای کلی معماری

## English

Catana's architecture direction is to support a connected commerce platform while keeping business capabilities understandable, independently evolvable, and secure.

### Conceptual building blocks
- **Experience layer:** customer-facing and provider-facing digital experiences.
- **Commerce capabilities:** product discovery, catalogues, purchasing, orders, and related business activity.
- **Business management capabilities:** tools that help participating businesses manage their operations.
- **Shared platform capabilities:** cross-cutting concerns such as identity, access, communication, and operational visibility.
- **External services:** payment, messaging, delivery, and other services where integrations are required.

These are conceptual responsibility areas, not a disclosure of internal project structure or deployment topology.

### Architectural goals
- Keep business responsibilities clear.
- Protect business and customer data.
- Support multiple independent providers.
- Make important business processes observable and reliable.
- Allow capabilities to evolve without unnecessary coupling.

The public overview does not specify technologies, infrastructure, source layout, or implementation status.

## فارسی

جهت‌گیری معماری کاتانا، پشتیبانی از یک پلتفرم یکپارچه تجارت است؛ در حالی که قابلیت‌های کسب‌وکار باید قابل‌درک، مستقل از نظر تکامل و ایمن باقی بمانند.

### اجزای مفهومی
- **لایه تجربه کاربری:** تجربه‌های دیجیتال مشتریان و ارائه‌دهندگان.
- **قابلیت‌های تجارت:** جست‌وجوی محصول، فهرست محصولات، خرید، سفارش‌ها و فعالیت‌های تجاری مرتبط.
- **قابلیت‌های مدیریت کسب‌وکار:** ابزارهایی برای کمک به کسب‌وکارهای مشارکت‌کننده در مدیریت عملیات.
- **قابلیت‌های مشترک پلتفرم:** موضوعات فراگیر مانند هویت، دسترسی، ارتباطات و مشاهده‌پذیری عملیاتی.
- **خدمات بیرونی:** پرداخت، پیام‌رسانی، ارسال و سایر خدماتی که به یکپارچه‌سازی نیاز دارند.

این موارد حوزه‌های مسئولیت مفهومی هستند و ساختار داخلی پروژه یا توپولوژی استقرار را افشا نمی‌کنند.

### اهداف معماری
- روشن نگه‌داشتن مسئولیت‌های تجاری.
- محافظت از داده‌های کسب‌وکار و مشتری.
- پشتیبانی از چند ارائه‌دهنده مستقل.
- قابل مشاهده و قابل‌اعتماد کردن فرایندهای مهم کسب‌وکار.
- فراهم‌کردن امکان تکامل قابلیت‌ها بدون وابستگی غیرضروری.

این نمای عمومی، فناوری‌ها، زیرساخت، چیدمان کد یا وضعیت پیاده‌سازی را مشخص نمی‌کند.

## Architecture diagrams | نمودارهای معماری

See the [architecture diagrams index](diagrams.md) for conceptual views of the platform context, capability map, provider isolation, and commerce journey.

برای مشاهده نمودارهای مفهومی بستر پلتفرم، نقشه قابلیت‌ها، جداسازی ارائه‌دهندگان و مسیر تجارت، به [فهرست نمودارهای معماری](diagrams.md) مراجعه کنید.
