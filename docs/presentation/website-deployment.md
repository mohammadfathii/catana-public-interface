# Website Deployment | انتشار وب‌سایت

## English

The public website is a static site in the repository root. It uses plain HTML, CSS, and JavaScript and does not require a build step or access to the private Catana application.

### One-time GitHub Pages setup

1. Open the repository's **Settings**.
2. Select **Pages** in the left navigation.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Open the **Actions** tab and allow the deployment workflow to run if GitHub asks for approval.
5. After a successful run, open the website URL shown in the workflow's **Deploy** job.

The workflow in `.github/workflows/deploy-pages.yml` deploys the repository root whenever changes are pushed to `main`, and can also be started manually from Actions.

### Website files

- `index.html` — landing page and bilingual content.
- `assets/site.css` — responsive layout and visual styling.
- `assets/site.js` — English/Persian language switch.
- `docs/` — supporting public product documentation.

### Important

The website describes product direction. It does not claim that all described capabilities are implemented or publicly available. Keep private source code, credentials, internal API details, database structures, and operational secrets out of this repository.

## فارسی

وب‌سایت عمومی یک سایت ایستا در ریشه مخزن است. این سایت با HTML، CSS و JavaScript ساده ساخته شده و به مرحله build یا دسترسی به برنامه خصوصی کاتانا نیاز ندارد.

### تنظیم اولیه GitHub Pages

1. وارد بخش **Settings** مخزن شوید.
2. از منوی سمت چپ **Pages** را انتخاب کنید.
3. در قسمت **Build and deployment**، گزینه **Source** را روی **GitHub Actions** قرار دهید.
4. به تب **Actions** بروید و در صورت درخواست GitHub، اجرای گردش‌کار انتشار را تأیید کنید.
5. پس از اجرای موفق، نشانی وب‌سایت را در بخش **Deploy** همان گردش‌کار مشاهده کنید.

فایل `.github/workflows/deploy-pages.yml` با هر push به شاخه `main` وب‌سایت را منتشر می‌کند. همچنین می‌توانید اجرای آن را به‌صورت دستی از تب Actions آغاز کنید.

### فایل‌های وب‌سایت

- `index.html` — صفحه اصلی و محتوای دوزبانه.
- `assets/site.css` — چیدمان واکنش‌گرا و ظاهر سایت.
- `assets/site.js` — تغییر زبان انگلیسی و فارسی.
- `docs/` — مستندات عمومی تکمیلی محصول.

### نکته مهم

وب‌سایت مسیر و چشم‌انداز محصول را معرفی می‌کند و ادعا نمی‌کند تمام قابلیت‌های مطرح‌شده پیاده‌سازی یا به‌صورت عمومی عرضه شده‌اند. کد خصوصی، اطلاعات ورود، جزئیات API داخلی، ساختار پایگاه داده و اسرار عملیاتی را در این مخزن منتشر نکنید.
