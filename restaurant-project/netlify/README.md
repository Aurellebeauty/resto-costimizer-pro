# RestoPro — نظام إدارة المطاعم

## هيكل المشروع

```
restaurant-project/
├── index.html                 ← نموذج تخصيص النظام
├── netlify.toml               ← إعدادات Netlify
├── netlify/
│   └── functions/
│       └── sheets.js          ← وسيط Google Sheets (سري)
└── README.md
```

## خطوات الإعداد

### ١. رفع على GitHub
```
git init
git add .
git commit -m "RestoPro initial"
git push
```

### ٢. ربط Netlify بـ GitHub
- افتح Netlify
- New site → Import from GitHub
- اختر الـ repository

### ٣. إضافة رابط Google Sheets (سري)
```
Netlify → Site settings
→ Environment variables
→ Add variable:
   Key:   SHEETS_URL
   Value: https://script.google.com/macros/s/YOUR_URL/exec
```

### ٤. تشغيل النظام
- افتح رابط Netlify
- خصص النظام لكل عميل
- الرابط الحقيقي لـ Google Sheets لن يظهر أبداً في المتصفح ✅

## الأمان
- رابط Google Sheets في Environment Variables فقط
- المتصفح يتصل بـ `/.netlify/functions/sheets` فقط
- لا يمكن لأحد رؤية الرابط الحقيقي
