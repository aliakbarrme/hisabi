# হিসাবি · Hisabi

**Free Bangla/English monthly expense tracker that installs on your phone. All your data stays on your own device.**

**Open the app:** https://aliakbarrme.github.io/hisabi/

Each month you add your salary. Then you type or say your spending in Bangla, Banglish or English, for example `দুপুরের খাবার 180, rickshaw 60, gotokal oshud 350`. Hisabi splits that into separate entries, puts each in a category, stamps it with the date and time, and subtracts it from your balance.

## Install on your phone

| Phone | Steps |
|---|---|
| Android (Chrome) | Open the link → menu **⋮** → **Install app** / **Add to Home screen** |
| iPhone (Safari) | Open the link → **Share** → **Add to Home Screen** |

Once installed, Hisabi opens like a normal app and works offline.

## Features

- **Monthly salary credit.** The default is ৳40,000 and you can change it. Salary can come in parts: tap **+ Add more money** any time in the month for the rest of it, a bonus or other income.
- **Voice or text entry.** Use the 🎤 button, or type several items at once. Clear entries save straight away with an Undo; unclear ones ask you first. "গতকাল/yesterday" dates an item to the day before. "বেতন পেলাম 5000" is recorded as income.
- **13 categories** (Food, Groceries, Rent, Transport, Bills, Family, Health…) with progress bars.
- **Today's limit and forecast.** Shows how much you can still spend today, and about how much will be left at month end.
- **Learns from you.** Things you buy often become one-tap buttons, and a category you correct is remembered.
- **Two warnings.** A yellow alert at ৳10,000 and a red one at ৳5,000. You can change both.
- **Automatic new month.** A leftover balance is added to the new month. A shortfall is subtracted from it.
- **Month-end report.** You get savings tips and a full PDF that you can download or share to Google Drive or WhatsApp.
- **Weekly review of extra spending.** Tap any expense to mark it as “extra” (something you could have done without) and it stays highlighted in yellow. With AI on, one tap lets the agent check the week and mark them for you, with a short reason and tips. The ledger can show only extra spending.
- **Yearly savings goal.** Set this year's goal in Settings. Home shows how far you've got, whether you're on track, how much to save each month, and last year's total savings.
- **Fresh start.** Settings can delete all records from earlier years (a JSON backup downloads first).
- **6-month review.** Shows which month went over budget and which category caused it.
- **Bangla / English switch.** Shows ৳ in Bangla and Tk in English.
- **Your own app name and photo,** with round crop, zoom and rotate.
- **JSON backup and restore,** so you can move your data to a new phone.
- **Optional AI (Gemini).** Paste your own free Gemini API key in Settings, from [aistudio.google.com/apikey](https://aistudio.google.com/apikey). The agent then reads entries more accurately and writes personal month-end and 6-month advice. If you add no key, it uses simple built-in rules instead.

## Privacy

Hisabi has no server and no login. Everything is saved in your browser's storage on your phone, so nobody else, including the developer, can see your data. Your Gemini key is also kept only on your phone. With AI turned on, the text of your entries is sent to Google Gemini. If you clear your browser data, the app's data is deleted too. Take a JSON backup from **Settings** once a month.

## Files

```
index.html            the page and its styles (no build step)
app.js                the app itself
words.js              all Bangla and English text
cats.js               spending categories, keywords and icons
runtime.js            on-phone storage, voice, downloads, optional Gemini
manifest.webmanifest  install info (name, icon, colours)
sw.js                 offline cache
icons/                app icons
docs/                 month-end agent notes for the Claude edition
```

## Publish with GitHub Pages

**Settings → Pages → Source: Deploy from a branch → `main` / root → Save.** After about a minute the app is live at `https://<user>.github.io/hisabi/`.

---

Made by **Ali Akbar**, [BD Webhut](https://github.com/aliakbarrme).
