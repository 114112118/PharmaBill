# PharmaBill Pro — Android APK Build Folder

এই ফোল্ডারে (`android-apk/`) **PharmaBill Pro** অ্যাপটির Android APK বানানোর জন্য সম্পূর্ণ Capacitor প্রজেক্ট এবং অটোমেটিক বিল্ড স্ক্রিপ্ট দেওয়া হয়েছে।

> **নোট:** এই ক্লাউড এনভায়রনমেন্টে Java (JDK) এবং Android SDK ইনস্টল না থাকায় সরাসরি ফাইনাল বাইনারি `.apk` ফাইল এখানে কম্পাইল করা যায় না। নিচের যেকোনো একটি সহজ উপায়ে **real, installable `.apk`** বানিয়ে নিতে পারবেন।

---

## পদ্ধতি ১: Android Studio ছাড়াই GitHub Actions দিয়ে APK ডাউনলোড (সবচেয়ে সহজ)

1. এই প্রজেক্টটি আপনার **GitHub** রিপোজিটরিতে Push করুন।
2. GitHub-এ **Actions** ট্যাবে যান।
3. বাম পাশে **Build Android APK** সিলেক্ট করে **Run workflow** চাপুন (অথবা `main` শাখায় push করলেই অটোমেটিক চালু হবে)।
4. বিল্ড শেষ হলে নিচের **Artifacts** সেকশন থেকে **`PharmaBill-Pro-APK`** ডাউনলোড করুন — এর ভেতরে `PharmaBill-Pro.apk` পেয়ে যাবেন।

*(GitHub Actions ফাইলটি ইতিমধ্যেই তৈরি করা আছে: `.github/workflows/build-apk.yml`)*

---

## পদ্ধতি ২: নিজের কম্পিউটারে এক কমান্ডে APK তৈরি

### প্রয়োজনীয় সফটওয়্যার:
- Node.js 20+
- Java JDK 21
- Android Studio / Android SDK (`ANDROID_HOME` সেট করা থাকতে হবে)

### Windows-এ:
`android-apk/build-apk.bat` ফাইলটিতে ডাবল-ক্লিক করুন অথবা কমান্ড প্রম্পটে চালান:
```bat
android-apk\build-apk.bat
```

### Linux / macOS-এ:
```bash
chmod +x android-apk/build-apk.sh
./android-apk/build-apk.sh
```

বিল্ড শেষ হলে আপনার APK ফাইলটি এখানে সেভ হবে:
```
android-apk/output/PharmaBill-Pro.apk
```

---

## পদ্ধতি ৩: Android Studio দিয়ে ওপেন করে Build

```bash
npm install
npm run build
cd android-apk
npm install
npx cap sync android
npx cap open android
```

Android Studio খুলে গেলে:
- **Build → Build Bundle(s) / APK(s) → Build APK(s)** ক্লিক করুন।

---

## Google Sign-In ও Offline Mode

- Android-এ Google Login-এর জন্য `@capgo/capacitor-social-login` native plugin ব্যবহার করা হয়েছে; Web build-এ Firebase popup login থাকবে।
- Android Google Sign-In কাজ করতে Firebase Authentication-এ Google provider Enable করতে হবে এবং Google Cloud Console-এ `com.pharmabill.pro` package name + build-এর SHA-1 দিয়ে Android OAuth client তৈরি করতে হবে।
- GitHub Actions Build-এর পর APK-এর SHA-1 workflow summary-তে দেখাবে। Google Cloud Console → APIs & Services → Credentials → Create Credentials → OAuth client ID → Android-এ package name ও SHA-1 দিন। Web OAuth client ID-টি `webClientId` হিসেবে কোডে ব্যবহৃত হয়; Android client ID কোডে বসাবেন না।
- যদি OAuth consent screen Testing mode-এ থাকে, যে Google account দিয়ে পরীক্ষা করবেন সেটিকে Test users-এ যোগ করুন।
- `src/firebase.ts`-এ Firestore persistent IndexedDB cache চালু আছে। আগে অনলাইনে Google Login করে ডেটা লোড করার পর, পরবর্তী সময়ে ইন্টারনেট না থাকলেও ক্যাশ করা Medicine/Billing ডেটা পড়া ও পরিবর্তন করা যাবে; নেটওয়ার্ক ফিরে এলে Firestore queued writes sync করবে। প্রথম Google Login-এর জন্য ইন্টারনেট প্রয়োজন।
- APK Build হলে Actions → workflow run → Artifacts → `PharmaBill-Pro-APK` থেকে APK ডাউনলোড করুন।
- এই workflow Debug APK তৈরি করে। একই workflow-তে প্রতিবার নতুন GitHub runner-এর debug signing key তৈরি হতে পারে; তাই নতুন build-এ SHA-1 পরিবর্তিত হতে পারে। নিয়মিত বিতরণের জন্য স্থায়ী release keystore GitHub Secrets-এ রেখে signed release build configure করা উচিত।
