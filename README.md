# Sparkly ✨

A chat app for friends, designed by Selma. Colourful, fun messaging with status updates, plans, and 9 languages.

## Quick Start (for development)

```bash
npm install
npm run dev
```

Open `http://localhost:5173` on your phone (same WiFi network).

## Deploy for Friends

The easiest way to share Sparkly with friends is to deploy it as a website they can add to their home screen.

### Option 1: Netlify (Free, easiest)

1. Go to [netlify.com](https://netlify.com) and sign up
2. Run `npm run build` locally
3. Drag the `dist/` folder onto Netlify's deploy page
4. Share the URL with friends!

### Option 2: Vercel (Free)

1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com), connect the repo
3. It auto-deploys. Share the URL!

### Option 3: Cloudflare Pages (Free)

1. Push to GitHub
2. Go to [pages.cloudflare.com](https://pages.cloudflare.com)
3. Connect repo, set build command: `npm run build`, output: `dist`
4. Share the URL!

## Install on Phone (Add to Home Screen)

Once deployed, friends visit the URL on their phone:

**iPhone (Safari):**
1. Open the link in Safari
2. Tap the Share button (box with arrow)
3. Tap "Add to Home Screen"
4. Tap "Add"

**Android (Chrome):**
1. Open the link in Chrome
2. Tap the three dots menu
3. Tap "Add to Home screen" or "Install app"
4. Tap "Add"

The app will appear on their home screen like a real app - full screen, no browser bar!

## Features

- 💬 Chat with friends (DMs and group chats)
- ⭕ Status updates (text, photo, video)
- 🗓️ Plan activities with friends
- 👤 Customisable profiles with emoji or photo avatars
- 🎤 Voice messages (records real audio!)
- 🌍 9 languages (English, Deutsch, Français, Español, Italiano, Português, Türkçe, العربية, 日本語)
- 📱 Works on iPhone and Android as a PWA

## Adding Real Chat (Firebase)

To make this a real messaging app (not just a demo), you'll need to set up Firebase:

1. Create a project at [firebase.google.com](https://firebase.google.com)
2. Enable Authentication (Phone), Firestore, and Storage
3. Create `src/lib/firebase.js` with your config
4. Wire up the Firestore real-time listeners

The current version works as a fully interactive demo with mock data.
