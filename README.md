# Remas POS (Offline)

## GitHub দিয়ে EXE বানানো (Windows কম্পিউটার থেকে)

1. ZIP ফাইলটা Extract করুন।
2. github.com-এ নতুন **Private** repository খুলুন (branch: `main`)।
3. "uploading an existing file"-এ ক্লিক করে `remas-pos` ফোল্ডারের **ভেতরের সবকিছু** টেনে দিন, `.github` ফোল্ডারসহ। তারপর **Commit changes**।
4. **Actions** ট্যাবে "Build Windows EXE" সবুজ হওয়া পর্যন্ত অপেক্ষা করুন।
5. ওই build খুলে নিচের **Artifacts** থেকে `Remas-POS-Windows` ডাউনলোড করে Extract করুন।
   - `Remas-POS-Setup.exe`: ইনস্টল করে চালানোর জন্য (এটাই ব্যবহার করুন)
   - `Remas-POS-Portable.exe`: ইনস্টল ছাড়া চালানোর জন্য

Actions-এ কিছু না দেখালে `.github` ফোল্ডার আপলোড হয়নি। **Add file → Create new file**-এ নাম দিন `.github/workflows/build.yml`, আর ZIP-এর ওই ফাইলের লেখা পেস্ট করুন।

## ডেটা

- Settings পাতার নিচে ডেটা ও Backup-এর জায়গা লেখা আছে।
- প্রতিদিনের Backup: `Documents\Remas POS Backup` (শেষ ৩০ দিনের)।
- মাঝে মাঝে Backup ফোল্ডারটা USB-তে কপি করে রাখুন। কম্পিউটার নষ্ট হলে শুধু সেটাই থাকবে।
- দোকানের আসল ইনভয়েস বা Backup ফাইল GitHub-এ দেবেন না।

## প্রথমবার চালু

- মালিকের পাসওয়ার্ড দিন। যে **Recovery code** দেখাবে সেটা কাগজে লিখে রাখুন, পাসওয়ার্ড ভুললে ওটাই একমাত্র উপায়।
- কর্মচারীর জন্য Settings → Users থেকে আলাদা login দিন।
- ভুল ইনভয়েস মোছা বা বদলানো যায় না। ইনভয়েস খুলে **Return** দিয়ে Credit note করুন।

## ZATCA

এই অ্যাপ শুধু Phase 1-এর জন্য। Fatoora-র সঙ্গে সংযুক্ত নয় (Phase 2)।

## আপডেট

GitHub-এ নতুন ফাইলগুলো আপলোড করে নতুন Setup চালান। আগের ডেটা থেকে যাবে।
