# 📱 Hacker News Mobile Challenge

React Native mobile application that fetches and displays Hacker News articles related to **Android** and **iOS**, with offline support, favorites, deleted articles management, and push notifications.

Built as part of a **React Native Developer Challenge**.

---

## ✨ Features

### Core Functionality

- 📡 Fetches latest articles from **Hacker News Algolia API**
- 🔄 Pull-to-refresh
- 📱 Offline access (last session articles are persisted)
- 🧾 Articles sorted by date (newest first)
- 🌐 In-app WebView to read articles
- 🗑 Swipe to delete articles (persistent)

### Enhanced Features

- ⭐ Mark articles as favorites
- 📂 Favorites screen
- 🧹 Deleted articles screen
- 💾 Persistent state using AsyncStorage

### Push Notifications

- 🔔 Notification permission request on first launch
- ⚙️ User preferences:
  - Android only
  - iOS only
  - Both
  - Disabled
- ⏱ Background fetch to check for new articles
- 👉 Tapping a notification opens the article
- 🧪 **Test notification button** for instant validation during development

> ℹ️ Background fetch execution is managed by the OS and may not trigger immediately.  
> A test notification button is provided to validate notification behavior instantly.

---

## 🛠 Tech Stack

- **React Native**
- **Expo (SDK 54)**
- **TypeScript**
- **Expo Router**
- **Redux Toolkit**
- **AsyncStorage**
- **Expo Notifications**
- **Expo Background Fetch**
- **Jest** (unit testing)

---

## 📦 API

Articles are fetched from:
https://hn.algolia.com/api/v1/search_by_date?query=mobile

---

## ▶️ Getting Started

### 1️⃣ Install dependencies

npm install

### 2️⃣ Run the app(Expo Go)

npx expo start

### 3️⃣(optional) iOS/Android Dev Build

npx expo run:ios
npx expo run:android
npx expo start --dev-client

### 🔔 Testing Notifications 1. Open the app 2. Go to Settings 3. Enable notifications 4. Select a topic (Android / iOS / Both) 5. Tap “Test notification now” 6. Tap the notification → opens the article

🧪 Tests

Unit tests cover the core business logic (Redux reducer):
• Favorites toggle behavior
• Persistent deletion
• Deleted articles are not re-added on refresh
• Articles sorted by date

Run test with:
npm test

### 📁 Project Structure

app/
├─ (tabs)/
│ ├─ index.tsx
│ ├─ favorites.tsx
│ ├─ deleted.tsx
│ ├─ settings.tsx
│ └─ \_layout.tsx
├─ article/[url].tsx
└─ \_layout.tsx

src/
├─ api/
├─ components/
├─ notifications/
├─ services/
├─ store/
└─ types/

**tests**/
└─ articlesSlice.test.ts

### 🧠 Notes & Decisions

    •	Keyword matching is used to determine whether an article is Android or iOS related, as the API does not provide explicit platform tags.
    •	Deleted articles are persisted to ensure they never reappear on refresh.
    •	Background fetch timing is controlled by the OS and may vary.
    •	Unit tests focus on business logic reliability rather than UI snapshots.

### ✅ Status

✔️ All challenge requirements implemented
✔️ Unit tests included
✔️ Ready for review
