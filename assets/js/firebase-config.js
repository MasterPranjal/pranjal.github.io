/* ======================================================================
   FIREBASE CONFIG - fill this in to turn on cloud saving for the dashboards
   ----------------------------------------------------------------------
   Until you paste your real keys below, the dashboards save in your browser
   only (nothing breaks). Once you fill this in and set the database rules,
   your data saves privately to the cloud and syncs across your devices.

   Setup steps are in FIREBASE_SETUP.md (step by step, ~10 minutes).

   1. OWNER_EMAIL: the Google account you will sign in with. Only this
      account can read or write your dashboards. Set it to the Google/Gmail
      address you will use to sign in (it does NOT have to be your Swansea
      email - use whatever Google account you have).

   2. FIREBASE_CONFIG: paste the config object from your Firebase project
      (Firebase console -> Project settings -> "Your apps" -> SDK setup).
   ====================================================================== */

window.DASHBOARD_OWNER_EMAIL = "PASTE_YOUR_GOOGLE_EMAIL_HERE";

window.FIREBASE_CONFIG = {
  apiKey: "PASTE_API_KEY_HERE",
  authDomain: "PASTE_PROJECT.firebaseapp.com",
  projectId: "PASTE_PROJECT_ID",
  storageBucket: "PASTE_PROJECT.appspot.com",
  messagingSenderId: "PASTE_SENDER_ID",
  appId: "PASTE_APP_ID",
};
