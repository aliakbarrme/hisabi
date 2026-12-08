# Month-end agent (scheduled task)

**Schedule:** `CRON_TZ=Asia/Dhaka 35 22 28-31 * *` — runs 22:35 on days 28–31; exits unless tomorrow is the 1st.

**Steps:** check last day → read `app/settings` + `months/YYYY-MM` from the artifact DB → compute totals with code → Bangla headline, praise, 3–5 savings tips, next-month goal → 6-month review in June/December → merge `report` into the month doc (never sets `closed`) → render Bengali PDF (Hind Siliguri from `@fontsource/hind-siliguri`, Playwright) → upload `Hisabi-YYYY-MM.pdf` to Google Drive (skip if already backed up) → push a Bangla summary.
