const themeQuery = window.matchMedia("(prefers-color-scheme: dark)");
let savedTheme;
try {
  savedTheme = localStorage.getItem("azim-theme");
} catch {}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const toggle = document.querySelector("#theme-toggle");
  if (toggle) {
    const dark = theme === "dark";
    toggle.setAttribute("aria-pressed", String(dark));
    toggle.textContent = dark ? "☀" : "☾";
    toggle.title = dark ? "Yorug‘ rejimga o‘tish" : "Qorong‘i rejimga o‘tish";
  }
}

function systemTheme() {
  return themeQuery.matches ? "dark" : "light";
}

applyTheme(savedTheme || systemTheme());
themeQuery.addEventListener("change", () => {
  if (!savedTheme) applyTheme(systemTheme());
});

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector("#theme-toggle");
  applyTheme(savedTheme || systemTheme());
  toggle.addEventListener("click", () => {
    savedTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("azim-theme", savedTheme);
    } catch {}
    applyTheme(savedTheme);
  });

  const account = document.querySelector(".account-link");
  if (currentUser()) {
    account.href = "profil.html";
    account.textContent = "Profil";
    if (location.pathname.endsWith("/profil.html")) account.setAttribute("aria-current", "page");
  }
});
