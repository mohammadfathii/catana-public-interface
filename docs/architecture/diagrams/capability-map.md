# Capability Map Diagram | نمودار نقشه قابلیت‌ها

## English

The capability map groups product responsibilities by purpose. It does not represent internal modules, code projects, or database boundaries.

```mermaid
flowchart TB
    Experience[Digital Experiences]
    subgraph Commerce[Commerce Capabilities]
      Discovery[Product Discovery]
      Catalogue[Product Catalogue]
      Purchase[Purchasing]
      Orders[Order Experience]
      Fulfilment[Order Fulfilment]
    end
    subgraph Business[Business Management]
      Profile[Business Profile]
      Sales[Sales Management]
      Customers[Customer Relationships]
      Inventory[Inventory]
      Suppliers[Supplier Activity]
      Reports[Business Reporting]
    end
    subgraph Foundation[Shared Platform Concerns]
      Identity[Identity and Access]
      Communication[Communication]
      Oversight[Operational Oversight]
    end
    Experience --> Commerce
    Experience --> Business
    Commerce --- Foundation
    Business --- Foundation
```

## فارسی

این نقشه، مسئولیت‌های محصول را بر اساس هدف گروه‌بندی می‌کند و نشان‌دهنده ماژول‌های داخلی، پروژه‌های کد یا مرزهای پایگاه داده نیست.

```mermaid
flowchart TB
    Experience[تجربه‌های دیجیتال]
    subgraph Commerce[قابلیت‌های تجارت]
      Discovery[جست‌وجوی محصول]
      Catalogue[فهرست محصولات]
      Purchase[خرید]
      Orders[تجربه سفارش]
      Fulfilment[انجام سفارش]
    end
    subgraph Business[مدیریت کسب‌وکار]
      Profile[نمایه کسب‌وکار]
      Sales[مدیریت فروش]
      Customers[ارتباط با مشتریان]
      Inventory[موجودی]
      Suppliers[فعالیت تأمین‌کنندگان]
      Reports[گزارش‌گیری]
    end
    subgraph Foundation[مسئولیت‌های مشترک پلتفرم]
      Identity[هویت و دسترسی]
      Communication[ارتباطات]
      Oversight[نظارت عملیاتی]
    end
    Experience --> Commerce
    Experience --> Business
    Commerce --- Foundation
    Business --- Foundation
```
