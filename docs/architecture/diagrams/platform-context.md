# Platform Context Diagram | نمودار بستر پلتفرم

## English

This diagram shows the public, conceptual relationships between Catana and its main participant groups and external services. It is not a deployment or network diagram.

```mermaid
flowchart TB
    Customer[Customers]
    Provider[Independent Providers]
    Admin[Platform Operations]
    Catana((Catana Platform))
    Payment[Payment Services]
    Delivery[Delivery Services]
    Communication[Communication Services]

    Customer <--> Catana
    Provider <--> Catana
    Admin --> Catana
    Catana <--> Payment
    Catana <--> Delivery
    Catana <--> Communication
```

## فارسی

این نمودار، ارتباطات مفهومی و عمومی کاتانا با گروه‌های اصلی مشارکت‌کننده و خدمات بیرونی را نشان می‌دهد. این نمودار، نقشه استقرار یا شبکه نیست.

```mermaid
flowchart TB
    Customer[مشتریان]
    Provider[ارائه‌دهندگان مستقل]
    Admin[عملیات پلتفرم]
    Catana((پلتفرم کاتانا))
    Payment[خدمات پرداخت]
    Delivery[خدمات ارسال]
    Communication[خدمات ارتباطی]

    Customer <--> Catana
    Provider <--> Catana
    Admin --> Catana
    Catana <--> Payment
    Catana <--> Delivery
    Catana <--> Communication
```
