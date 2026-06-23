# 🏠 SmartHome Egypt — موقع شركة المنازل الذكية

موقع شركة **Smart Home** متكامل مبني بـ **Angular 19** و **Angular Material**.

## 🚀 تشغيل المشروع

```bash
npm install
ng serve
```
افتح `http://localhost:4200`

## 📋 الـ Sections

| Section | الوصف |
|---|---|
| **Navbar** | ثابت مع Dark/Light toggle وزرار EN/AR وهامبرجر للموبايل |
| **Hero** | خلفية 100vh مع typewriter animation وإحصائيات |
| **About** | صورة وكابشن عن الشركة |
| **Services** | 6 خدمات بكاردات |
| **Why Us** | 6 أسباب تكسب ثقة العميل |
| **Products** | 12 منتج مع Search + Pagination (6 في الصفحة) |
| **Projects** | 6 مشاريع بكاردات |
| **Testimonials** | Slider + ماركات الخامات |
| **Contact** | فورم + معلومات تواصل |
| **Footer** | سوشيال ميديا + روابط + لوكيشن |
| **WhatsApp FAB** | زرار واتساب عائم مع badge |

## 🌐 EN / AR Toggle

- `LanguageService` يتحكم في اللغة عبر `signal`
- `dir="rtl"` و `lang="ar"` يتغيروا تلقائياً
- فونت **Cairo** للعربي و **Inter** للإنجليزي

## 🎨 Dark / Light Theme

- `ThemeService` يحفظ التفضيل في `localStorage`
- CSS Variables تتغير عبر `data-theme` attribute

## ✏️ تخصيص المشروع

| الملف | التعديل |
|---|---|
| `data.service.ts` | خدماتك، منتجاتك، مشاريعك، آراء العملاء |
| `contact.component.ts` | رقم الهاتف، البريد، العنوان |
| `whatsapp-fab.component.ts` | رقم الواتساب |
| `footer.component.ts` | لينكات السوشيال ميديا |
| `index.html` | اسم الشركة، الـ SEO meta tags |
| `styles.scss` | ألوان الموقع (`--primary`, `--accent`) |

## 📤 رفع على GitHub Pages

```bash
ng build --base-href "https://<username>.github.io/<repo>/"
npx angular-cli-ghpages --dir=dist/smart-home-company/browser
```
