/* ======================================================================
   cloud-sync.js - private cloud saving for the dashboards (Firebase)
   ----------------------------------------------------------------------
   You do not normally need to edit this file. It:
     - shows a small status pill (bottom-left) with a Sign in / Sign out button
     - when signed in as the owner, loads your saved data from Firestore and
       saves every change back to it (last change wins across devices)
     - when Firebase is not configured yet, silently falls back to browser-only
       saving so nothing breaks

   Each dashboard calls:
     CloudSync.init({ docId: "daily", storageKey: "pj-daily-v1" });
   and, inside its own save function:
     if (window.CloudSync) CloudSync.save(stateObject);
   ====================================================================== */
(function () {
  var CS = (window.CloudSync = {});
  var cfg = window.FIREBASE_CONFIG || {};
  var owner = (window.DASHBOARD_OWNER_EMAIL || "").toLowerCase().trim();
  var configured = cfg.apiKey && cfg.apiKey.indexOf("PASTE") === -1 && owner && owner.indexOf("paste") === -1;

  var db = null,
    auth = null,
    user = null;
  var docId = null,
    storageKey = null;
  var saveTimer = null,
    pill = null,
    label = null,
    btn = null;

  function buildPill() {
    pill = document.createElement("div");
    pill.style.cssText =
      "position:fixed;left:12px;bottom:12px;z-index:9999;display:flex;align-items:center;gap:8px;" +
      "background:rgba(22,27,39,0.92);color:#d4d8e8;border:1px solid #2a3147;border-radius:999px;" +
      "padding:6px 10px 6px 12px;font:500 12px/1.2 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;" +
      "box-shadow:0 2px 8px rgba(0,0,0,0.25);backdrop-filter:blur(4px);";
    label = document.createElement("span");
    btn = document.createElement("button");
    btn.style.cssText = "border:none;border-radius:999px;padding:4px 10px;cursor:pointer;font:600 11px/1 inherit;" + "background:#2e5fa3;color:#fff;";
    pill.appendChild(label);
    pill.appendChild(btn);
    document.body.appendChild(pill);
  }

  function setStatus(state, email) {
    if (!pill) return;
    var map = {
      local: ["Saved on this device", "", null],
      signedout: ["Not signed in", "Sign in", signIn],
      denied: ["This dashboard is private", "Sign out", signOut],
      syncing: ["Loading your data...", "", null],
      synced: ["Synced to cloud", "Sign out", signOut],
      saving: ["Saving...", "Sign out", signOut],
      saved: ["Saved to cloud", "Sign out", signOut],
      error: ["Save error - check connection", "Sign out", signOut],
    };
    var m = map[state] || map.local;
    label.textContent = m[0] + (email && (state === "synced" || state === "saved" || state === "saving") ? " (" + email + ")" : "");
    if (m[1]) {
      btn.style.display = "";
      btn.textContent = m[1];
      btn.onclick = m[2];
    } else {
      btn.style.display = "none";
    }
  }

  CS.init = function (opts) {
    docId = opts.docId;
    storageKey = opts.storageKey;
    if (document.body) buildPill();
    else document.addEventListener("DOMContentLoaded", buildPill);

    if (!configured) {
      // browser-only mode
      var show = function () {
        buildPillIfNeeded();
        setStatus("local");
      };
      if (document.body) show();
      else document.addEventListener("DOMContentLoaded", show);
      return;
    }

    try {
      firebase.initializeApp(cfg);
      auth = firebase.auth();
      db = firebase.firestore();
    } catch (e) {
      afterBody(function () {
        setStatus("local");
      });
      return;
    }

    afterBody(function () {
      setStatus("signedout");
    });
    auth.onAuthStateChanged(function (u) {
      user = u;
      if (u && u.email && u.email.toLowerCase() === owner) {
        setStatus("syncing", u.email);
        loadDoc();
      } else if (u) {
        setStatus("denied", u.email);
      } else {
        setStatus("signedout");
      }
    });
  };

  function buildPillIfNeeded() {
    if (!pill && document.body) buildPill();
  }
  function afterBody(fn) {
    if (document.body) {
      buildPillIfNeeded();
      fn();
    } else {
      document.addEventListener("DOMContentLoaded", function () {
        buildPillIfNeeded();
        fn();
      });
    }
  }

  function loadDoc() {
    db.collection("dashboards")
      .doc(docId)
      .get()
      .then(function (snap) {
        if (snap.exists && snap.data().state != null) {
          var cloudJSON = JSON.stringify(snap.data().state);
          var localJSON = null;
          try {
            localJSON = localStorage.getItem(storageKey);
          } catch (e) {}
          var flag = "cs-synced-" + docId;
          var alreadySynced = false;
          try {
            alreadySynced = sessionStorage.getItem(flag) === "1";
          } catch (e) {}
          if (cloudJSON !== localJSON && !alreadySynced) {
            // pull cloud down into local storage, then reload so the dashboard renders it
            try {
              localStorage.setItem(storageKey, cloudJSON);
              sessionStorage.setItem(flag, "1");
            } catch (e) {}
            location.reload();
            return;
          }
        } else {
          // no cloud copy yet: push whatever is local up as the first copy
          try {
            var cur = localStorage.getItem(storageKey);
            if (cur) CS.save(JSON.parse(cur));
          } catch (e) {}
        }
        setStatus("synced", user && user.email);
      })
      .catch(function () {
        setStatus("error");
      });
  }

  CS.save = function (state) {
    if (!configured || !user || !user.email || user.email.toLowerCase() !== owner) return;
    setStatus("saving", user.email);
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      db.collection("dashboards")
        .doc(docId)
        .set({ state: state, updated: Date.now(), email: user.email })
        .then(function () {
          setStatus("saved", user.email);
        })
        .catch(function () {
          setStatus("error");
        });
    }, 600);
  };

  function signIn() {
    try {
      var p = new firebase.auth.GoogleAuthProvider();
      auth.signInWithPopup(p).catch(function () {
        setStatus("error");
      });
    } catch (e) {
      setStatus("error");
    }
  }
  function signOut() {
    try {
      // forget the one-time per-session sync flag so a fresh sign-in re-pulls
      sessionStorage.removeItem("cs-synced-" + docId);
    } catch (e) {}
    if (auth) auth.signOut();
  }
})();
