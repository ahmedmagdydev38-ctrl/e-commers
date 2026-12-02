# e-commers
text align="center"

<img src="assets/logo/logo.webp" alt="شعار ركن الحلو" width="160">

# رُكْنُ الْحِلْوِ

**حلويات شرقية بطعم يستحق — منذ 2002**

موقع تعريفي ومتجر خفيف لعرض المنتجات وإرسال الطلبات مباشرة عبر واتساب.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![No Dependencies](https://img.shields.io/badge/Dependencies-None-success?style=for-the-badge)
![RTL](https://img.shields.io/badge/Direction-RTL-blueviolet?style=for-the-badge)
![Language](https://img.shields.io/badge/Language-Arabic-0F1B3D?style=for-the-badge)

[المعاينة المباشرة](#-النشر-على-github-pages) · [المميزات](#-المميزات) · [التشغيل](#-التشغيل-محليًا) · [التخصيص](#-التخصيص) · [English Summary](#-english-summary)

</div>

---

<div dir="rtl">

## 📖 نبذة عن المشروع

**رُكن الحلو** براند حلويات شرقية بدأ سنة 2002. هذا المشروع هو الموقع الرسمي للبراند، ويهدف إلى جعل اختيار الحلو وطلبه تجربة بسيطة وسريعة:

يتصفح العميل التشكيلة، يضيف ما يعجبه إلى السلة، ثم يرسل الطلب جاهزًا إلى واتساب الفريق لتأكيد الأسعار والتوافر والتوصيل.

المشروع مبني بالكامل بـ **HTML و CSS و JavaScript** بدون أي مكتبات أو أطر عمل (Frameworks)، لذلك هو خفيف جدًا وسريع التحميل وسهل التعديل والنشر على أي استضافة ثابتة.

---

## ✨ المميزات

| الميزة | التفاصيل |
|---|---|
| 🌐 **واجهة عربية كاملة** | اتجاه `RTL` وخط **Cairo** من Google Fonts |
| 🛍️ **عرض المنتجات** | بطاقات منتجات بصور ووصف وشارات مميزة (Tags) |
| 🗂️ **تصنيفات ديناميكية** | تُولَّد تلقائيًا من بيانات المنتجات |
| 🔎 **بحث فوري** | بحث نصي يدعم العربية في الاسم والتصنيف والوصف |
| ↕️ **ترتيب المنتجات** | ترتيب افتراضي أو أبجدي |
| 🛒 **سلة مشتريات** | إضافة وحذف وتعديل الكميات في لوحة جانبية |
| 💬 **الطلب عبر واتساب** | رسالة طلب منسّقة تُرسل بضغطة واحدة |
| 📍 **قسم الفروع** | يُملأ تلقائيًا من ملف بيانات مستقل |
| 📱 **متجاوب بالكامل** | يعمل على الموبايل والتابلت والكمبيوتر |
| ♿ **سهولة الوصول** | وسوم `aria` وتنقل بلوحة المفاتيح وإغلاق السلة بزر `Esc` |
| 🖼️ **صورة بديلة** | يظهر الشعار تلقائيًا إذا تعذّر تحميل صورة منتج |
| 🔍 **جاهز لمحركات البحث** | وسوم `meta` و Open Graph للمشاركة على السوشيال ميديا |

---

## 🧱 التقنيات المستخدمة

- **HTML5** — بنية دلالية (Semantic) مع `lang="ar"` و `dir="rtl"`
- **CSS3** — تصميم متجاوب بالكامل بدون مكتبات
- **JavaScript (ES6+)** — منطق الموقع داخل IIFE بوضع `"use strict"`
- **Google Fonts** — خط Cairo


---

## 📁 هيكل المشروع


rukn-el-helw/
├── index.html            # الصفحة الرئيسية
├── style.css             # كل التنسيقات
├── js/
│   ├── products.js       # بيانات المنتجات (window.ROKN_PRODUCTS)
│   ├── branches.js       # بيانات الفروع  (window.ROKN_BRANCHES)
│   └── app.js            # منطق الموقع: العرض والبحث والسلة والطلب
├── assets/
│   └── logo/
│       └── logo.webp     # شعار البراند
└── README.md
```

> **فصل البيانات عن المنطق:** المنتجات والفروع في ملفات مستقلة، فيمكن تعديل المحتوى بدون لمس كود الموقع.

---

## 🚀 التشغيل محليًا

لا يحتاج المشروع إلى تثبيت أي شيء (لا `npm` ولا أدوات بناء).

**الطريقة الأسرع:** افتح ملف `index.html` مباشرة في المتصفح.

**الطريقة الموصى بها** (خادم محلي بسيط):



## 🛠️ التخصيص

### 1) إضافة أو تعديل منتج

عدّل الملف `js/products.js` وأضف عنصرًا جديدًا إلى المصفوفة:

```js
{
  id: "kunafa-nutella",            // معرّف فريد بدون مسافات
  name: "كنافة نوتيلا",              // اسم المنتج
  category: "كنافة",               // التصنيف (يُضاف تلقائيًا للتصنيفات)
  description: "كنافة مقرمشة بحشوة نوتيلا.",
  image: "assets/products/kunafa-nutella.webp",
  tag: "جديد"                      // اختياري — شارة تظهر على الصورة
}
```

| الحقل | مطلوب | الوصف |
|---|:---:|---|
| `id` | ✅ | معرّف فريد، يُستخدم في السلة |
| `name` | ✅ | اسم المنتج |
| `category` | ✅ | التصنيف |
| `description` | ✅ | وصف قصير |
| `image` | ✅ | مسار الصورة أو رابطها |
| `tag` | ❌ | شارة اختيارية |

### 2) إضافة فرع

عدّل الملف `js/branches.js`:

```js
window.ROKN_BRANCHES = [
  {
    name: "فرع المنتزه",
    city: "الإسكندرية",
    address: "العنوان الرسمي المعتمد",
    phone: "+20XXXXXXXXXX"          // اختياري — يظهر زر "اتصل بالفرع"
  }
];
```

وإذا تُركت المصفوفة فارغة تظهر رسالة «قريبًا نكون أقرب ليك» تلقائيًا.

### 3) تغيير رقم واتساب

غيّر الثابت في أول ملف `js/app.js`:

```js
const WHATSAPP_NUMBER = "201130049823"; // بالصيغة الدولية بدون + أو أصفار
```

وغيّر الرقم أيضًا في روابط `wa.me` داخل `index.html` (زر الواتساب العائم، وبانر الطلب، والفوتر).

### 4) الألوان والهوية

الألوان والخطوط والمسافات كلها في `style.css`. الهوية الحالية تعتمد على الأزرق الداكن (`#0F1B3D`) مع لمسات ذهبية.

---

## 🌍 النشر على GitHub Pages

1. ارفع المشروع إلى مستودع على GitHub.
2. اذهب إلى **Settings → Pages**.
3. في **Source** اختر **Deploy from a branch**.
4. اختر الفرع `main` والمجلد `/ (root)` ثم **Save**.
5. بعد دقائق سيكون الموقع متاحًا على:

```text

```

> الموقع ثابت بالكامل (Static) فيعمل أيضًا على **Netlify** و **Vercel** و **Cloudflare Pages** بدون أي إعدادات.

---

## 🔄 آلية الطلب

```text
العميل يتصفح المنتجات
        ↓
يضيف المنتجات إلى السلة
        ↓
يضغط «إرسال الطلب عبر واتساب»
        ↓
تُفتح محادثة واتساب مع رسالة جاهزة بالمنتجات والكميات
        ↓
الفريق يؤكد الأسعار والتوافر والتوصيل
```

مثال على الرسالة المُرسلة:

```text
أهلاً ركن الحلو، عايز أأكد الطلب ده:

• كنافة بالقشطة × 2
• بسبوسة × 1

من فضلكم أكدوا الأسعار والتوافر وتفاصيل التوصيل.
```

> الأسعار غير معروضة في الموقع عمدًا؛ يتم تأكيدها مع العميل قبل اعتماد الطلب.

---

## 🖼️ لقطات الشاشة

> أضف لقطات الشاشة في مجلد `docs/screenshots/` ثم فعّل الأسطر التالية:

<!--
| الرئيسية | المنتجات | السلة |
|---|---|---|
| ![Home](docs/screenshots/home.png) | ![Products](docs/screenshots/products.png) | ![Cart](docs/screenshots/cart.png) |
-->

---

## 🗺️ خطة التطوير

- [ ] إضافة أسعار المنتجات واختيار الأوزان/الأحجام
- [ ] حفظ السلة في `localStorage` حتى بعد إغلاق الصفحة
- [ ] إضافة عناوين وخرائط الفروع الرسمية
- [ ] تحسين الصور محليًا (WebP) بدل الروابط الخارجية
- [ ] إضافة قسم آراء العملاء
- [ ] دعم الإنجليزية كلغة ثانية

---

## ⚠️ ملاحظات مهمة

- **صور المنتجات:** بعض الصور الحالية محمّلة من مصادر خارجية لأغراض العرض فقط. قبل الاستخدام التجاري يُنصح باستبدالها بصور المنتجات الحقيقية الخاصة بالمحل وحفظها داخل المشروع (`assets/products/`) لضمان الجودة وحقوق الاستخدام وسرعة التحميل.
- **الأسعار والتوافر:** تُؤكَّد عند التواصل ولا تُعرض في الموقع.

---

## 🤝 المساهمة

المساهمات مرحّب بها:

1. اعمل **Fork** للمستودع.
2. أنشئ فرعًا جديدًا: `git checkout -b feature/my-feature`
3. نفّذ تعديلاتك ثم `git commit -m "Add: my feature"`
4. ادفع الفرع: `git push origin feature/my-feature`
5. افتح **Pull Request**.

---

## 📄 الترخيص

كود الموقع متاح بموجب ترخيص **MIT** (يمكن تغييره حسب رغبة المالك).

> الشعار والاسم التجاري «رُكن الحلو» وصور المنتجات الخاصة بالمحل **مملوكة لأصحابها** وغير مشمولة بترخيص الكود.

---

## 📞 التواصل

- 💬 **واتساب:** [01130049823](https://wa.me/201130049823)

text align="center"

صُنع بحُب للحلو الشرقي ✦

**© رُكن الحلو — منذ 2002**

</div>

</div>

---

## 🇬🇧 English Summary

**Rukn El Helw** is a lightweight, fully responsive Arabic (RTL) website for an eastern-sweets brand founded in 2002. Visitors can browse the product catalogue, search and filter by category, build a cart, and send the order as a pre-formatted message to WhatsApp.

**Highlights**

- Pure HTML, CSS and vanilla JavaScript — zero dependencies, no build step
- Data-driven: products and branches live in standalone JS files
- Instant Arabic-aware search, dynamic categories, sorting
- Slide-in cart with quantity controls and WhatsApp checkout
- Accessible (ARIA, keyboard support) and XSS-safe rendering
- Deployable to GitHub Pages, Netlify, Vercel or any static host

**Quick start**



**Customize:** edit `js/products.js` (catalogue), `js/branches.js` (branches), `WHATSAPP_NUMBER` in `js/app.js`, and `style.css` (theme).
## ملحوضه هامه!!
هذا المشروع لتدريب فقط وصمم لغرض التعليم ولا يوجد محل اسمه ركن الحلو 
ولوجو المستخدم مصمم من قبل المبرمج :احمد مجدي    
والارقام الموضوعه هي رقم المبرمج :احمد مجدي 

