# English Coach

مدرّب إنجليزي شخصي على الآيفون (PWA) يشتغل بدون إنترنت. التقدّم محفوظ على الجهاز نفسه مع نسخة احتياطية JSON.
A personal, offline-first English-learning PWA for iPhone. Plain HTML/CSS/JS ES modules — no build step, no npm dependencies.

الخطة كاملة: [`PLAN.md`](PLAN.md) · قواعد المشروع: [`CLAUDE.md`](CLAUDE.md) · الأسلوب: [`docs/STYLE.md`](docs/STYLE.md)

---

## التشغيل محلياً · Run locally

يحتاج Node 20 أو أحدث (للأدوات فقط؛ التطبيق نفسه ما يحتاج Node).
Requires Node 20+ for the dev tools only.

```bash
node scripts/serve.mjs          # http://localhost:8080  (PORT=xxxx to change)
```

افتح الرابط في المتصفح، واضبط أدوات المطوّر على حجم آيفون (375×812).
Open it in a browser with DevTools device mode at 375×812.

**ملاحظة عن الكاش · Cache note:** the service worker is cache-first. After editing any file, bump `VERSION` in `sw.js`
(or tick *Update on reload* in DevTools → Application → Service workers), then reload twice.
بعد أي تعديل: غيّر `VERSION` في `sw.js` ثم حدّث الصفحة مرتين.

## الاختبارات · Tests

```bash
node scripts/test.mjs
```

اختبارات `node:test` للوحدات البحتة: التواريخ والسلسلة الأسبوعية، مشغّل الترحيل بمخزن وهمي، التحقق من ملف التصدير/الاستيراد، التذكير الأسبوعي بالنسخة الاحتياطية، فلترة الأصوات.
Covers stats date/streak functions, the migration runner with a fake store, export/import validation, the weekly backup prompt and voice filtering.

## الأيقونات · Icons

```bash
node scripts/make-icons.mjs     # writes icons/*.png (180, 192, 512, apple-touch-icon)
```

## النشر على GitHub Pages · Deploy

1. ارفع المستودع على GitHub (الملفات في الجذر: `index.html`, `sw.js`, …).
   Push the repo to GitHub with the app files at the root.
2. **Settings → Pages → Build and deployment → Source: Deploy from a branch**، اختر `main` والمجلد `/ (root)`.
   Choose branch `main`, folder `/ (root)`.
3. الرابط يصير `https://<user>.github.io/<repo>/` — كل المسارات نسبية، فيشتغل تحت أي اسم مستودع.
   All paths are relative, so it works under `/<repo>/`.
4. **قبل كل نشر:** غيّر `VERSION` في `sw.js` (مثلاً `m1-4` ← `m1-5`) عشان الآيفون يجيب الملفات الجديدة. التحديث يظهر في الفتحة اللي بعدها.
   **Before every release** bump `VERSION` in `sw.js`; phones pick up the new version on the next launch.
5. لو أضفت ملف JS أو CSS جديد، أضفه لقائمة `SHELL` في `sw.js`.
   New shell files must be added to `SHELL` in `sw.js`.

## التثبيت على الآيفون · Install on iPhone

Safari ← افتح الرابط ← مشاركة ← «إضافة إلى الشاشة الرئيسية». افتحه مرة وحدة بالنت، وبعدها يشتغل بوضع الطيران.
Open in Safari → Share → Add to Home Screen. Open once online; it then works in airplane mode.

بعد التثبيت: الرئيسية ← «جرّب الصوت والمايك» واتبع الخطوات، ثم «انسخ الملخص» وأرسله.
Then run the speech check (Home → «جرّب الصوت والمايك») and send back the copied summary.

## الملفات · Layout

```
index.html  manifest.webmanifest  sw.js
css/app.css                 STYLE.md tokens, light/dark, safe areas, 44px taps
js/app.js                   entry: SW registration, storage init, routes
js/router.js                hash router (#/, #/onboarding, #/settings, #/speech)
js/db.js                    IndexedDB wrapper, SCHEMA_VERSION, migrations
js/backup.js                export / import / weekly backup prompt
js/stats.js                 local dates, days this week, weekly streak, welcome back
js/speech.js                speechSynthesis voices + speak
js/profile.js               daily minutes, study cue, voice settings
js/ui.js                    small DOM helpers
js/screens/*.js             home, onboarding, settings, speech-check, cue-picker
scripts/                    serve.mjs, test.mjs, make-icons.mjs (dev only)
```

## البيانات · Data

IndexedDB `english-coach`, `SCHEMA_VERSION = 1`. Stores: `meta, profile, stats, session, cards, attempts, listens, checks`.
A schema change = add an entry to `MIGRATIONS` in `js/db.js` with `schema(api)` (IndexedDB upgrade) and, if record
shapes change, `data(dump)` so old backup files still import. Content ids never change.
