/**
 * Authentication Module
 * ---------------------
 * Simple client-side password protection using localStorage.
 *
 * To change the course access phrase:
 *   1. Open browser console on login page
 *   2. Run: hashPhrase("yournewphrase")
 *   3. Replace PHRASE_HASH below with the returned number
 */

/* djb2 string hash */
function hashPhrase(str) {
  var h = 5381;
  for (var i = 0; i < str.length; i++) {
    h = ((h << 5) + h) + str.charCodeAt(i);
    h = h & h;
  }
  return h;
}

// Hash of the course access phrase — update via instructions above
var PHRASE_HASH = -934006912;

/* ===== Auth Check ===== */
function checkAuth() {
  if (localStorage.getItem("auth") !== "true") {
    window.location.href = "login.html";
    return false;
  }
  return true;
}

/* ===== Login Handler ===== */
function handleLogin(e) {
  e.preventDefault();

  var input = document.getElementById("passwordInput");
  var errorEl = document.getElementById("loginError");
  var value = input.value.trim();

  if (hashPhrase(value) === PHRASE_HASH) {
    localStorage.setItem("auth", "true");
    window.location.href = "dashboard.html";
  } else {
    errorEl.classList.add("show");
    input.value = "";
    input.focus();

    var card = document.querySelector(".login-card");
    card.style.animation = "none";
    void card.offsetHeight;
    card.style.animation = "shake 0.4s ease";
  }
}

/* ===== Logout Handler ===== */
function handleLogout() {
  localStorage.removeItem("auth");
  window.location.href = "login.html";
}

/* ===== Toggle Password Visibility ===== */
function togglePasswordVisibility() {
  var input = document.getElementById("passwordInput");
  var btn = document.querySelector(".toggle-password");
  if (input.type === "password") {
    input.type = "text";
    btn.innerHTML = "&#128064;";
  } else {
    input.type = "password";
    btn.innerHTML = "&#128065;";
  }
}

/* ===== Shake Keyframe (injected once) ===== */
(function injectShakeKeyframe() {
  var style = document.createElement("style");
  style.textContent = "\
    @keyframes shake {\
      0%, 100% { transform: translateX(0); }\
      20% { transform: translateX(-8px); }\
      40% { transform: translateX(8px); }\
      60% { transform: translateX(-6px); }\
      80% { transform: translateX(6px); }\
    }";
  document.head.appendChild(style);
})();
