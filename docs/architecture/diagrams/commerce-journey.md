# Commerce Journey Diagram | نمودار مسیر تجارت

## English

This high-level journey shows how a customer purchase may involve one or more independent providers. It intentionally avoids internal payment and settlement mechanics.

```mermaid
flowchart TD
    Discover[Discover Products]
    Select[Select Products]
    Checkout[Review and Confirm Purchase]
    ProviderSplit{Multiple Providers?}
    ProviderA[Provider A Reviews Its Order]
    ProviderB[Provider B Reviews Its Order]
    Fulfil[Prepare and Fulfil Orders]
    Update[Communicate Progress to Customer]
    Complete[Purchase Fulfilment Completed]

    Discover --> Select --> Checkout --> ProviderSplit
    ProviderSplit -->|One provider| ProviderA
    ProviderSplit -->|More than one| ProviderA
    ProviderSplit -->|More than one| ProviderB
    ProviderA --> Fulfil
    ProviderB --> Fulfil
    Fulfil --> Update --> Complete
```

The diagram describes a product-level journey, not a guarantee that every purchase follows identical rules.

## فارسی

این مسیر کلی نشان می‌دهد که خرید مشتری ممکن است شامل یک یا چند ارائه‌دهنده مستقل باشد. جزئیات داخلی پرداخت و تسویه عمداً در این نمودار نمایش داده نشده‌اند.

```mermaid
flowchart TD
    Discover[یافتن محصولات]
    Select[انتخاب محصولات]
    Checkout[بررسی و تأیید خرید]
    ProviderSplit{چند ارائه‌دهنده؟}
    ProviderA[بررسی سفارش توسط ارائه‌دهنده الف]
    ProviderB[بررسی سفارش توسط ارائه‌دهنده ب]
    Fulfil[آماده‌سازی و انجام سفارش‌ها]
    Update[اطلاع‌رسانی وضعیت به مشتری]
    Complete[تکمیل انجام خرید]

    Discover --> Select --> Checkout --> ProviderSplit
    ProviderSplit -->|یک ارائه‌دهنده| ProviderA
    ProviderSplit -->|بیش از یک| ProviderA
    ProviderSplit -->|بیش از یک| ProviderB
    ProviderA --> Fulfil
    ProviderB --> Fulfil
    Fulfil --> Update --> Complete
```

این نمودار مسیر محصولی را نشان می‌دهد و تضمین نمی‌کند که تمام خریدها دقیقاً از قواعد یکسانی پیروی کنند.
