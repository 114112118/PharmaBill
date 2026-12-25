# PharmaBill Pro — GitHub থেকে APK Build (বাংলা)

## এই সংস্করণে পরিবর্তন
- Android-এ Google popup-এর বদলে native Google account picker ব্যবহার করা হয়েছে।
- Firebase Auth credential দিয়ে native Google ID token যাচাই করে Firebase session তৈরি হয়।
- Firestore persistent IndexedDB cache চালু করা হয়েছে; offline অবস্থায় cached data ও queued writes ব্যবহৃত হবে।
- `google-services.json` Android app folder-এ যোগ করা হয়েছে।
- GitHub Actions Debug APK তৈরি করে এবং APK-এর signing SHA-1 workflow summary-তে দেখায়।

## GitHub-এ আপলোড
1. ZIP extract করুন।
2. সব ফাইল আপনার `main` branch-এ upload/commit করুন (existing project-এর ফাইল overwrite করে)।
3. GitHub Repository → Actions → `Build Android APK` → `Run workflow` চাপুন।
4. Build complete হলে workflow run-এর Summary-তে `APK signing SHA-1` দেখুন এবং Artifacts থেকে `PharmaBill-Pro-APK` ডাউনলোড করুন।

## Google Sign-In একবার Configure করুন
1. Firebase Console → Authentication → Sign-in method → Google Enable করুন এবং Support email নির্বাচন করে Save করুন।
2. Google Cloud Console → APIs & Services → Credentials-এ যান।
3. Create Credentials → OAuth client ID → Android নির্বাচন করুন।
4. Package name দিন: `com.pharmabill.pro`।
5. GitHub Actions Summary-তে পাওয়া SHA-1 certificate fingerprint দিন এবং Create করুন।
6. OAuth consent screen Testing mode-এ থাকলে Audience/Test users-এ আপনার Google account যোগ করুন।
7. একই build করা APK ইনস্টল করে Google Login পরীক্ষা করুন।

**নোট:** OAuth Android client-এর package name এবং SHA-1 যে APK ইনস্টল করছেন তার signing certificate-এর সঙ্গে হুবহু মিলতে হবে। GitHub runner-এর debug key নতুন run-এ বদলাতে পারে; ভবিষ্যতের release-এর জন্য স্থায়ী keystore ব্যবহার করুন।

## Offline ব্যবহারের সীমা
প্রথমবার Google Login এবং প্রথমবার Firestore ডেটা cache করার জন্য ইন্টারনেট লাগবে। এরপর একই ডিভাইসে একই Google account signed-in থাকলে ক্যাশ করা ডেটা offline-এ ব্যবহার করা যাবে। ডিভাইস থেকে Sign out করলে offline re-login সম্ভব হবে না। অন্য ডিভাইসে offline ডেটা স্বয়ংক্রিয়ভাবে পাওয়া যাবে না; Cloud Sync-এর জন্য ইন্টারনেট প্রয়োজন।
