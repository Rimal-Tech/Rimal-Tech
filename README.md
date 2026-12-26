<p align="center">
  <img src="public/logo.png" alt="Rimal Tech logo" width="180">
</p>

# Rimal-Tech

Rimal Tech is an open-source Arabic platform for developers and designers. Explore a gallery of ready-made hero sections, navbars, footers, buttons, links and animations, try each design live, then copy it straight into your site from our component library, with full Arabic (RTL) and dark mode support. More projects coming soon.

[English](#running-locally)

## التشغيل محلياً

المتطلبات: [Node.js](https://nodejs.org) إصدار 20.9 أو أحدث، و[Git](https://git-scm.com).

```bash
git clone https://github.com/Rimal-Tech/Rimal-Tech.git
cd Rimal-Tech
npm install
npm run dev
```

ثم افتح http://localhost:3000.

## التطوير

التقنيات: Next.js (App Router) وTypeScript وTailwind CSS وnext-intl، وللحركة Three.js (عبر React Three Fiber) وGSAP وMotion (المعروفة سابقاً بـ Framer Motion) وLenis.

| الأمر | الوظيفة |
|---|---|
| `npm run dev` | تشغيل نسخة التطوير مع التحديث الفوري |
| `npm run build` | بناء نسخة الإنتاج |
| `npm start` | تشغيل نسخة الإنتاج بعد بنائها |
| `npm run lint` | فحص الكود |
| `npm run typecheck` | فحص أنواع TypeScript |

| المسار | المحتوى |
|---|---|
| `src/app/[locale]/` | الصفحات والتخطيط العام وملف `globals.css` |
| `src/components/hero/` | الواجهة الرئيسية ومجسم الرمل ثلاثي الأبعاد |
| `src/components/home/` | بقية أقسام الصفحة الرئيسية |
| `src/components/previews/` | المعاينات الحية داخل المعرض |
| `src/components/nav/` | شريط التنقل والبحث وقائمة الجوال |
| `src/components/shell/` | شاشة التحميل والمؤشر والتمرير وانتقال الصفحات |
| `src/components/ui/` | عناصر مشتركة كالأزرار والبطاقات والشعار |
| `src/lib/site.ts` | روابط الموقع وقوائم الأقسام والمشاريع القادمة |
| `src/i18n/` | إعدادات اللغات والتنقل |
| `messages/` | نصوص الموقع، ملف لكل لغة |
| `src/proxy.ts` | توجيه الزائر إلى لغته |

### اللغات

لكل لغة مسارها: `/ar` و`/en`. الرابط الرئيسي يوجّه الزائر حسب لغة متصفحه، والعربية هي الافتراضية.

لإضافة لغة جديدة:

1. أضفها مع اتجاهها في `src/i18n/routing.ts`.
2. أنشئ ملف نصوصها في `messages/`، مثل `messages/fr.json`، بنفس مفاتيح `ar.json`.

ولكي يعمل التصميم في الاتجاهين:

- استخدم `Link` و`useRouter` من `@/i18n/navigation` للحفاظ على اللغة عند التنقل.
- استخدم أصناف Tailwind المنطقية مثل `ms-4` و`pe-2` و`text-start` بدلاً من `ml-4` و`pr-2` و`text-left`.

## النشر على Vercel

استورد المستودع من [vercel.com/new](https://vercel.com/new). يتعرف Vercel على Next.js تلقائياً، ولا يحتاج المشروع حالياً إلى متغيرات بيئة.

## Running locally

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Pages live in `src/app/[locale]/`, and translations in `messages/`. To add a language, add it to `src/i18n/routing.ts` and create its file in `messages/`.

## License

[MIT](LICENSE)
