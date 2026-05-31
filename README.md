# 🎂 Birthday Surprise Website

A heartfelt, interactive birthday surprise website built for **Nandini Malkin**. Designed to be shared as a link — she opens it, enters the magic number, and experiences a personalized journey of memories, challenges, and a grand birthday reveal.

> **⚠️ Keep this repo PRIVATE** — she shouldn't find it before June 9th!

---

## ✨ Features

### 🔐 Gatekeeper Entrance
- Magic number question (answer: **9** or **09**)
- Start.gif reveal with "Are you excited what's next?" text
- Yes/No buttons — No button dodges away with angry emojis

### 🎈 Balloon Pop Section
- 3 interactive balloons with tap-to-burst animations
- Each balloon reveals a GIF with a heartfelt message:
  - **littleGirl.gif** — "The Girl Who Never Grew Up"
  - **fight.gif** — "Our Beautiful Mess"
  - **Console.gif** — "I'll Always Be Here"

### 🎬 Villa Connection Challenge (Quiz)
1. **Song** — "What's your entrance anthem?"
2. **Cake** — Pick from 7 real cake images
3. **Dance** — "Will you dance with me?" (No button dodges)
4. **Heartfelt Message** — "Are you happy?" moment
5. **Challenge Complete** — Celebration with selected cake + recap

### 🖼️ Frames of Us (Photo Gallery)
- 4 anime-styled photos in a 2×2 grid
- Tap any photo to reveal its backstory
- Premium frames with gradient borders, vignettes, and ambient glow

### 🎉 Climax Section (Grand Reveal)
- Surprise birthday event invitation
- June 9th date card
- Dress reaction GIF reveal
- **Finale**: Birthday wish with balloons, cake GIF, and 6 dance celebration GIFs

### 🎵 Background Music
- Plays "Treat You Better" with floating mute/unmute button

### ⏰ Countdown Timer
- Live countdown to June 9th birthday

### 📊 Google Sheets Integration
- Captures quiz answers (Song, Cake, Dance) via API route
- Sends data to Google Sheets via Apps Script webhook

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 16.2.6 | Framework (App Router) |
| React | 19.2.6 | UI Library |
| TypeScript | 6.0.3 | Type Safety |
| Tailwind CSS | 4.3.0 | Styling |
| Framer Motion | 12.40.0 | Animations |
| canvas-confetti | 1.9.4 | Confetti Effects |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout + metadata + favicon
│   ├── page.tsx            # Main orchestrator (section flow)
│   ├── globals.css         # Design tokens, glassmorphism, gradients
│   └── api/preferences/
│       └── route.ts        # Google Sheets webhook API
├── components/
│   ├── Gatekeeper.tsx      # Entry gate (magic number + reveal)
│   ├── CountdownHeader.tsx # Countdown to June 9th
│   ├── BalloonPop.tsx      # Balloon pop with GIF reveals
│   ├── BirthdayQuiz.tsx    # Multi-step quiz challenge
│   ├── PhotoGallery.tsx    # Photo gallery ("Frames of Us")
│   ├── BirthdayReveal.tsx  # Grand finale + birthday wish
│   └── MusicPlayer.tsx     # Background music player
public/
├── Gifs/                   # All GIF assets
├── Anime/                  # Anime-styled photos
├── cakes/                  # 7 cake images
└── TreatYouBetter.mp3      # Background music
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Install & Run

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Open in browser
# → http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```

---

## 🌐 Deploy to Vercel

1. Push to a **private** GitHub repo
2. Go to [vercel.com](https://vercel.com) → Sign in with GitHub
3. Click **"Add New Project"** → Select your repo
4. Framework auto-detects as Next.js → Click **Deploy**
5. Done! Share the Vercel URL with her on her birthday 🎉

---

## 📊 Google Sheets Setup

1. Create a Google Sheet with headers: `Timestamp | Song | Cake | Dance`
2. Go to **Extensions → Apps Script** and paste:

```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSheet();
  const data = JSON.parse(e.postData.contents);
  sheet.appendRow([new Date(), data.song, data.cake, data.dance]);
  return ContentService.createTextOutput(
    JSON.stringify({ status: "ok" })
  ).setMimeType(ContentService.MimeType.JSON);
}
```

3. **Deploy → New Deployment → Web App** (Execute as: Me, Access: Anyone)
4. Copy the URL and paste it in `src/app/api/preferences/route.ts`

---

## 💜 Section Flow

```
Gatekeeper (locked)
    ↓ enter magic number (9)
Countdown Header
    ↓
Balloon Pop (burst all 3)
    ↓
Villa Challenge (5-step quiz)
    ↓
Frames of Us (photo gallery)
    ↓
Climax Section (surprise reveal + birthday wish + dance GIFs)
```

---

*crafted with overthinking, caffeine & a lot of heart 💜*
