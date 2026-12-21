# Multi-Business Participation and Data Isolation | مشارکت چند کسب‌وکار و جداسازی داده‌ها

## English

Catana is intended to support multiple independent provider businesses within one platform. This requires clear separation between platform-wide experiences and business-specific information.

### Conceptual expectations
- Each provider should have a distinct business identity.
- Business users should act within the context of the business they are authorized to represent.
- Business-specific records should be accessible only to appropriately authorized participants.
- Customer experiences should make the responsible provider clear.
- A purchase involving multiple providers should preserve the distinction between each provider's responsibilities and fulfilment progress.

### Isolation principles
1. Establish an explicit business context for provider-side actions.
2. Verify that the acting user is allowed to access that business context.
3. Apply business boundaries consistently to reads, writes, and background processing.
4. Avoid exposing one provider's private business information to another provider.
5. Keep platform-wide administration distinct from ordinary provider access.
6. Test isolation as a core product requirement, including exceptional and indirect workflows.

### Scope
This document describes product and security expectations only. It intentionally omits tenant identifiers, enforcement mechanisms, query filters, middleware, database design, and implementation details.

## فارسی

کاتانا با هدف پشتیبانی از چند کسب‌وکار ارائه‌دهنده مستقل در یک پلتفرم طراحی می‌شود. این موضوع به جداسازی روشن میان تجربه‌های سراسری پلتفرم و اطلاعات اختصاصی هر کسب‌وکار نیاز دارد.

### انتظارات مفهومی
- هر ارائه‌دهنده باید هویت تجاری مستقلی داشته باشد.
- کاربران کسب‌وکار باید در چارچوب کسب‌وکاری فعالیت کنند که مجاز به نمایندگی از آن هستند.
- سوابق اختصاصی هر کسب‌وکار فقط باید در دسترس مشارکت‌کنندگان مجاز همان کسب‌وکار باشد.
- تجربه مشتری باید ارائه‌دهنده مسئول را مشخص کند.
- در خریدهای شامل چند ارائه‌دهنده، مرز مسئولیت‌ها و وضعیت انجام سفارش هر ارائه‌دهنده باید حفظ شود.

### اصول جداسازی
۱. برای اقدامات سمت ارائه‌دهنده، زمینه کسب‌وکار باید به‌صورت صریح مشخص باشد.
۲. مجازبودن کاربر برای دسترسی به آن زمینه کسب‌وکار باید بررسی شود.
۳. مرزهای کسب‌وکار باید در خواندن، نوشتن و پردازش‌های پس‌زمینه به‌صورت یکپارچه رعایت شوند.
۴. اطلاعات خصوصی یک ارائه‌دهنده نباید در اختیار ارائه‌دهنده دیگر قرار گیرد.
۵. مدیریت سراسری پلتفرم باید از دسترسی معمول ارائه‌دهندگان متمایز باشد.
۶. جداسازی داده‌ها باید به‌عنوان یک الزام اصلی محصول، از جمله در مسیرهای استثنایی و غیرمستقیم، آزمایش شود.

### محدوده سند
این سند فقط انتظارات محصولی و امنیتی را شرح می‌دهد و عمداً شناسه مستأجر، سازوکارهای اعمال محدودیت، فیلترهای پرس‌وجو، میان‌افزار، طراحی پایگاه داده و جزئیات پیاده‌سازی را منتشر نمی‌کند.
