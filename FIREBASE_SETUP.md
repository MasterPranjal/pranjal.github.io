# Cloud saving for the dashboards (Firebase) - one-time setup

This makes the **dashboard**, **daily** and **progress** trackers save your
entries to the cloud and sync across all your devices - privately. Only the
Google account you choose can read or write the data. Anyone else who opens
the page (or inspects it) sees nothing and cannot edit.

It is free. Takes about 10 minutes. You only do this once.

Until you finish this, the dashboards still work - they just save in your
browser only. Nothing is broken in the meantime.

---

## Step 1 - Create a Firebase project

1. Go to [console.firebase.google.com](https://console.firebase.google.com/) and sign in with your Google account.
2. Click **Add project**. Give it any name (e.g. "pranjal-dashboards"). You can turn Google Analytics **off**. Click through to **Create project**.

## Step 2 - Register a web app and copy the config

1. On the project home, click the **`</>`** (Web) icon to add a web app.
2. Give it a nickname (anything). You do **not** need Firebase Hosting. Click **Register app**.
3. You will see a `firebaseConfig = { ... }` block. Keep this page open - you will copy these values in Step 6.

## Step 3 - Turn on Google sign-in

1. Left menu -> **Build** -> **Authentication** -> **Get started**.
2. Under **Sign-in method**, click **Google**, toggle **Enable**, pick a support email, **Save**.
3. Go to the **Settings** tab (in Authentication) -> **Authorized domains** -> **Add domain** -> enter:
   ```
   pranjal-jain-hci.github.io
   ```
   (Also keep `localhost` if you ever test locally.)

## Step 4 - Create the database

1. Left menu -> **Build** -> **Firestore Database** -> **Create database**.
2. Choose a location near you (e.g. `europe-west2` for the UK). Start in **production mode**. **Enable**.

## Step 5 - Lock the database to only you

1. In **Firestore Database**, open the **Rules** tab.
2. Replace everything there with the rules below, putting **your Google email**
   (the one you will sign in with) in the two quote marks:

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /dashboards/{docId} {
         allow read, write: if request.auth != null
           && request.auth.token.email == "your-google-email@gmail.com";
       }
     }
   }
   ```

3. Click **Publish**. This is what guarantees nobody but you can read or write.

## Step 6 - Put your keys into the site

1. Open `assets/js/firebase-config.js` in this repo (on GitHub: click the file, then the pencil icon).
2. Set `DASHBOARD_OWNER_EMAIL` to the **same** Google email you used in the rules.
3. Replace each `PASTE_...` value in `FIREBASE_CONFIG` with the matching value from the `firebaseConfig` block you saw in Step 2.
4. Commit the change. Wait ~2 minutes for the site to rebuild.

## Step 7 - Use it

1. Open the **dashboard**, **daily** or **progress** page on the live site.
2. Bottom-left you will see a small pill. Click **Sign in** and choose your Google account.
3. It now says **Synced to cloud**. Your changes save automatically and appear on any device where you sign in.

---

## Everyday notes

- The pill (bottom-left) always tells you the state: "Saved on this device" (not signed in), "Synced to cloud" / "Saved to cloud" (signed in as you), or "This dashboard is private" (someone else signed in).
- Signing in on a new device pulls your latest saved data down automatically.
- If two devices edit at once, the most recent change wins.
- The three trackers are stored as separate documents (`dashboard`, `daily`, `progress`) in a `dashboards` collection, so they never clash.
- Your API key being visible in the page is normal and safe for Firebase - the database rules in Step 5 are what keep your data private.
