# Catana Ecosystem Overview | نمای کلی زیست‌بوم کاتانا

## English

The following conceptual view shows the relationships Catana aims to support. It is a product ecosystem diagram, not a technical deployment or data-flow diagram.

```mermaid
flowchart TB
    C["Customers and business buyers"]
    P["Independent participating businesses"]
    CAT["Catana connected commerce experience"]
    M["Shared marketplace and discovery"]
    S["Independent business storefronts"]
    O["Business and commerce management"]
    X["External service partners<br/>Payment · Delivery · Communication"]

    C --> M
    C --> S
    P --> S
    P --> O
    M --- CAT
    S --- CAT
    O --- CAT
    CAT -. "Where required" .-> X
```

### How to read it
- Customers and business buyers discover and purchase from participating businesses.
- Businesses maintain their own storefront presence and manage their commercial activity.
- The shared marketplace helps customers discover participating businesses and offerings.
- External service partners may support parts of the experience where needed.

This is a conceptual direction. It does not imply that every connection or capability is currently implemented or available.

## فارسی

نمای مفهومی زیر ارتباطاتی را نشان می‌دهد که کاتانا قصد دارد از آن‌ها پشتیبانی کند. این نمودار، نمای زیست‌بوم محصول است و نمودار استقرار فنی یا جریان داده محسوب نمی‌شود.

```mermaid
flowchart TB
    C["مشتریان و خریداران سازمانی"]
    P["کسب‌وکارهای مستقل مشارکت‌کننده"]
    CAT["تجربه یکپارچه تجارت کاتانا"]
    M["بازارگاه و جست‌وجوی مشترک"]
    S["فروشگاه‌های مستقل کسب‌وکارها"]
    O["مدیریت کسب‌وکار و تجارت"]
    X["شرکای خدمات بیرونی<br/>پرداخت · ارسال · ارتباطات"]

    C --> M
    C --> S
    P --> S
    P --> O
    M --- CAT
    S --- CAT
    O --- CAT
    CAT -. "در صورت نیاز" .-> X
```

### راهنمای نمودار
- مشتریان و خریداران سازمانی، کسب‌وکارهای مشارکت‌کننده را پیدا می‌کنند و از آن‌ها خرید می‌کنند.
- کسب‌وکارها حضور فروشگاهی مستقل خود را حفظ می‌کنند و فعالیت تجاری‌شان را مدیریت می‌کنند.
- بازارگاه مشترک به مشتریان برای یافتن کسب‌وکارها و پیشنهادهای آن‌ها کمک می‌کند.
- شرکای خدمات بیرونی می‌توانند در بخش‌هایی از تجربه که نیاز است نقش داشته باشند.

این نمودار بیانگر مسیر مفهومی محصول است و به معنی پیاده‌سازی یا در دسترس بودن تمام ارتباطات و قابلیت‌ها نیست.
