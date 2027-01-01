# The Cursed Curiosity - Phase 1

Playable prototype: the enchanted forest campsite. Phaser 3.90.0, plain HTML/CSS/JavaScript, no build step.
Internet is required (Phaser and the Persian font load from jsDelivr).

## وضعیت آزمایش
بازی هنوز با Phaser واقعی و روی گوشی اجرا نشده است. منطق بازی و رابط کاربری با یک شبیه‌ساز سادهٔ Phaser آزمایش شده‌اند.

## انتشار روی GitHub Pages فقط با گوشی
1. در github.com یک مخزن **Public** بسازید و گزینهٔ Add a README را روشن کنید. (مخزن عمومی یعنی کد و تصاویر برای همه دیده می‌شوند.)
2. دکمهٔ Code، بخش Codespaces، گزینهٔ Create codespace on main را بزنید. اگر گزینه‌ها دیده نمی‌شوند، حالت Desktop site مرورگر را روشن کنید.
3. فایل ZIP را در فهرست فایل‌ها آپلود کنید (Upload...).
4. در Terminal این دستور را اجرا کنید:

       unzip The_Cursed_Curiosity.zip && cp -r The_Cursed_Curiosity/. . && rm -rf The_Cursed_Curiosity The_Cursed_Curiosity.zip && git add -A && git commit -m "Phase 1" && git push

5. در مخزن: Settings، بخش Pages. در Source گزینهٔ Deploy from a branch، شاخهٔ main و پوشهٔ / (root) را انتخاب و Save کنید.
6. چند دقیقه بعد بازی در `https://USERNAME.github.io/REPO/` باز می‌شود.

در کامپیوتر می‌توانید فایل‌های داخل پوشه را مستقیم در مخزن آپلود کنید و از مرحلهٔ ۵ ادامه دهید.
برای اجرای محلی: `python3 -m http.server` و بعد `http://localhost:8000` (باز کردن مستقیم index.html کار نمی‌کند).

## کنترل‌ها
- گوشی: دستهٔ سمت چپ، دکمهٔ تعامل سمت راست.
- کامپیوتر: WASD یا کلیدهای جهت، E یا Space برای تعامل، I کوله، Esc توقف.

## چک‌لیست آزمایش روی گوشی
- [ ] منو و متن فارسی درست نمایش داده می‌شود
- [ ] حرکت در هشت جهت و دوربین نرم است
- [ ] شخصیت از دیوار، آتش و صخره رد نمی‌شود
- [ ] پشت حصار و دیگ، شخصیت زیر آن‌ها دیده می‌شود
- [ ] دکمهٔ تعامل هنگام نگه داشتن دسته هم کار می‌کند
- [ ] بعد از بستن و باز کردن صفحه، «ادامهٔ بازی» جای قبلی را برمی‌گرداند

آدرس را با `?debug=1` باز کنید تا محدوده‌های برخورد دیده شوند.

## موقتی‌ها
- `assets/backgrounds/campsite_a0.jpg`: تصویر A0 به‌عنوان پس‌زمینهٔ موقت.
- `assets/environment/occ_*.png`: برش‌های A0 برای رفتن پشت اشیا.
- `assets/characters/player_placeholder.png`: آدمک موقت. طراحی شخصیت بازی نیست.
- اعداد سلامت و انرژی و متن‌های تعامل اولیه‌اند.

برای جایگزینی تصاویر: فایل جدید را بگذارید و مختصات را در `src/config.js` تنظیم کنید.
