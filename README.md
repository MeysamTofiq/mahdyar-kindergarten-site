# وب‌سایت مهدیار — مهدکودک سه‌بعدی (Mahdyar Kindergarten Site)

## تصاویر محیط پروژه | Screenshots

صفحهٔ اصلی سایت در اجرای محلی، با محتوای نمایشی خود پروژه.

Actual locally running homepage using the project's demonstration content.

![صفحهٔ اصلی مهدیار — Mahdyar homepage](docs/screenshots/main.png)

## معرفی (فارسی)

وب‌سایت معرفی **مهد کودک** با تجربه **سه‌بعدی (Three.js)** — شش مسیر داخلی: خانه، امکانات، نمونه اپ، والدین، تعرفه‌ها و تماس. رابط کاربری فارسی و راست‌به‌چپ (RTL) با فونت‌های محلی، بدون نیاز به CDN. خروجی در پوشه `dist/` کاملاً استاتیک است و به Node یا بک‌اند نیاز ندارد.

### ویژگی‌ها

- 🧒 صحنه‌های سه‌بعدی Three.js (نسخه ۰.۱۸۷) با تعامل اسکرول
- 🇮🇷 فارسی + RTL کامل با فونت‌های محلی (`public/fonts/`)
- 📱 چیدمان واکنش‌گرا
- ⚙️ شخصی‌سازی آسان: نام برند، شماره‌ها، واتس‌اپ در `src/config.js`
- 🖼 عکس Hero قابل تعویض (`public/heder.jpg`)
- 📦 بیلد استاتیک آماده آپلود روی cPanel / Surge / هر هاستی

### اجرا و ساخت

```bash
npm install
npm run dev      # توسعه
npm run build    # ساخت خروجی در dist/
npm run preview  # پیش‌نمایش خروجی
```

پس از ساخت، فقط **محتویات `dist/`** را روی هاست آپلود کنید.

### شخصی‌سازی

- نام برند، شماره نمایشی، تماس و واتس‌اپ: `src/config.js`
- صحنه‌ها و مدل‌های سه‌بعدی: `src/scene.js`
- رنگ‌ها و چیدمان: `src/style.css`
- محتوای صفحات: `index.html` و `src/main.js`

> 💡 فرم درخواست دمو فعلاً نمایشی است — برای دریافت واقعی درخواست‌ها به سرویس فرم یا بک‌اند وصل کنید.

---

# Mahdyar Kindergarten Website — 3D Kids Experience

## Overview (English)

A **kindergarten showcase website** with a **3D (Three.js)** experience — six internal pages: Home, Features, App Demo, Parents, Pricing and Contact. Fully Persian RTL UI with local fonts and no CDN dependencies. The `dist/` build is fully static — no Node or backend required.

### Features

- 🧒 Interactive 3D scenes (Three.js v0.187) driven by scroll
- 🇮🇷 Full Persian RTL support with bundled fonts
- 📱 Responsive layout
- ⚙️ Easy customization via `src/config.js` (brand, phones, WhatsApp)
- 🖼 Swappable hero image
- 📦 Static build ready for cPanel / Surge / any host

### Build & Run

```bash
npm install
npm run dev
npm run build
npm run preview
```

Upload only the contents of `dist/` to your hosting.

### Tech Stack

Vite · Three.js · Vanilla JS/CSS
