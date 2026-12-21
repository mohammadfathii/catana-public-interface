# Provider Isolation Diagram | نمودار جداسازی ارائه‌دهندگان

## English

This diagram illustrates the intended separation of independent provider business contexts. It is conceptual and does not show the technical enforcement mechanism.

```mermaid
flowchart TB
    User[Signed-in User]
    Access[Business Access Check]
    User --> Access
    Access -->|Authorized context A| A[Provider A Business Context]
    Access -->|Authorized context B| B[Provider B Business Context]
    A --> AData[(Provider A Business Information)]
    B --> BData[(Provider B Business Information)]
    AData -. no cross-provider access .-> BData
```

Each provider context must be accessible only to users authorized to act for that business. Platform-wide administration is a separate responsibility.

## فارسی

این نمودار، جداسازی موردنظر میان زمینه‌های مستقل کسب‌وکار ارائه‌دهندگان را نشان می‌دهد. نمودار مفهومی است و سازوکار فنی اعمال محدودیت را نمایش نمی‌دهد.

```mermaid
flowchart TB
    User[کاربر واردشده]
    Access[بررسی دسترسی به کسب‌وکار]
    User --> Access
    Access -->|زمینه مجاز الف| A[زمینه کسب‌وکار ارائه‌دهنده الف]
    Access -->|زمینه مجاز ب| B[زمینه کسب‌وکار ارائه‌دهنده ب]
    A --> AData[(اطلاعات کسب‌وکار ارائه‌دهنده الف)]
    B --> BData[(اطلاعات کسب‌وکار ارائه‌دهنده ب)]
    AData -. عدم دسترسی متقاطع .-> BData
```

هر زمینه ارائه‌دهنده باید فقط برای کاربرانی قابل‌دسترسی باشد که مجاز به فعالیت از طرف همان کسب‌وکار هستند. مدیریت سراسری پلتفرم مسئولیتی جداگانه است.
