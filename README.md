# GrandSlamStats 🎾

### **Real-time Tennis Match Tracker**
A web app for tracking live tennis scores, player stats, and Grand Slam tournaments, with personalized notifications.

## 🚀 Features
- 🔴 **Live Scores** – Get real-time match updates
- 📊 **Player Stats** – View player profiles and head-to-head records
- ⭐ **Favorites** – Follow your favorite players and matches
- 🔔 **Notifications** – Get alerts for upcoming matches and results
- 🔐 **Authentication** – Sign up/login with Firebase Auth
- 🌍 **Responsive Design** – Works on mobile and desktop

## 🛠 Tech Stack
- **Frontend:** `React`, `TypeScript`, `Next.js`, `TailwindCSS`
- **State Management:** `React Query`, `Zustand`
- **Backend & Auth:** `Firebase (Firestore & Auth)`
- **Live Data:** `Sports API (e.g., SportRadar, API-FOOTBALL)`
- **Charts & Visuals:** `Recharts`, `D3.js`
- **Notifications:** `Web Push API`, `Firebase Cloud Messaging`
- **Deployment:** `Vercel`

## 📦 Installation & Setup
1. Clone the repository:
   ```sh
   git clone https://github.com/your-username/GrandSlamStats.git
   cd GrandSlamStats
2. Install dependencies:
   ```sh
   npm install
3. Create a .env.local file for API keys:
   ```sh
   NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   SPORTS_API_KEY=your_sports_api_key
4. Run the development server:
   ```sh
   npm run dev

### Optional: secondary live-score source

Live and upcoming matches can fall back to a second provider when the primary
one is unavailable (trial quota exhausted, outage). It is off unless you set a
key, and nothing changes while the key is unset:

```sh
NEXT_PUBLIC_LIVETENNISAPI_KEY=your_key   # https://livetennisapi.com
```

The fallback is only reached after the primary request has already failed. If it
fails too, the primary provider's error is surfaced unchanged.

## 📝 Future Enhancements

- **📅 Tournament schedules**
- **📺 Live match streaming links**
- **🏆 Leaderboards and rankings**

   

   
