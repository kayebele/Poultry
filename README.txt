POULTRY MANAGER - OFFLINE VERSION
=================================

This folder is the app as an installable web app. Once installed, it opens
from your home screen and works without internet.

FILES (keep them together in one folder)
  index.html            the app
  sw.js                 makes it work offline
  manifest.webmanifest  lets the phone install it
  icon-192.png, icon-512.png, icon-maskable-192.png,
  icon-maskable-512.png, apple-touch-icon.png   the app icon (your logo)

STEP 1. PUT THE FOLDER ON FREE HOSTING (one time, on a computer or phone)
The app must come from a web address that starts with https://. Pick one:

  Option A: Netlify Drop
    1. Go to app.netlify.com/drop and sign up for a free account.
    2. Unzip this file. Drag the whole folder onto the page.
    3. Netlify gives you a web address. Copy it.

  Option B: GitHub Pages
    1. Make a free GitHub account and a new public repository.
    2. Upload all the files in this folder (not README.txt, if you prefer) to it.
    3. In the repository, open Settings, then Pages. Choose the main branch
       and save. Wait a few minutes for the address.

  The screens on these sites change from time to time. If a step does not
  match, look for their "deploy a static site" guide.

STEP 2. INSTALL ON THE PHONE (needs internet this one time)
  Android (Chrome):
    1. Open your web address in Chrome.
    2. Wait about 10 seconds so the app can save itself.
    3. Tap the three dots, then "Install app" (or "Add to Home screen").
  iPhone (Safari):
    1. Open the address in Safari. Wait about 10 seconds.
    2. Tap Share, then "Add to Home Screen".

STEP 3. CHECK THAT IT WORKS OFFLINE
  1. Open the app from the home screen icon.
  2. Switch on airplane mode.
  3. Close the app and open it again. It should open and show your records.

YOUR RECORDS
  - Records are kept on the phone only. There is no copy in your Claude
    account. If you clear the browser data, or lose the phone, they are gone.
  - Save a backup file at the end of every month (Settings, then
    "Save backup file"). Keep a copy in Drive or WhatsApp.
  - This version starts empty. To bring your records from the Claude version,
    save a backup file there, then restore it here (Settings, Restore).

SAVING PDF REPORTS
  The PDF tool is loaded from the internet. It is saved on the phone the
  first time you open the app online. If "Save as PDF" says its tool did not
  load, open the app once with internet and try again. "Save as spreadsheet"
  always works.

UPDATING THE APP LATER
  Upload a new index.html and change the number in sw.js
  (VERSION="pm-v1" becomes "pm-v2"). Phones pick up the change the next time
  they open the app with internet, and show it on the following open.
