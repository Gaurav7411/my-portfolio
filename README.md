# Gaurav Kumar — Full-Stack Developer Portfolio (BCA & MCA)

Complete Full-Stack Portfolio Website with **GK Monogram Logo**, **Live Telemetry & Real-Time APIs**, and **Direct Gmail Integration** (Node.js + Express + Nodemailer + Smart Gmail Fallback).

## VS Code Mein Kaise Chalayein (Step-by-Step)

1. **ZIP Extract Karein:** Is ZIP file ko extract karein aur folder ko **VS Code** mein open karein (`File > Open Folder...`).
2. **Terminal Open Karein:** VS Code mein `Ctrl + ~` (ya `Terminal > New Terminal`) dabayein.
3. **Dependencies Install Karein:**
   ```bash
   npm install
   ```
4. **Server Start Karein:**
   ```bash
   npm start
   ```
5. **URL Open Karein:** Terminal mein aapko link dikhega:
   `http://localhost:5000`
   `Ctrl + Click` karke browser mein website open karein!

## Real Gmail Par Direct Message Kaise Receive Karein?

1. Project folder mein `.env.example` file ko rename karke `.env` banayein.
2. Google Account > Security > 2-Step Verification > **App Passwords** mein jaakar 16-digit App Password generate karein.
3. `.env` file mein apna `GMAIL_USER` aur `GMAIL_APP_PASSWORD` save karein aur server restart (`npm start`) karein.
4. Agar `.env` set nahi bhi hai, toh bhi Contact Form smartly kaam karega aur seedha Gmail compose/app ke zariye aapki mail par message bhej dega.
