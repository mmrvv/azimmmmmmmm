const form = document.querySelector(".start-form");
const info = document.querySelector("#account-message");
const testId = new URLSearchParams(location.search).get("test");
const next = TEST_IDS.includes(testId) ? "?test=" + testId : "";
const destination = next ? "index.html" + next : "profil.html";
const user = currentUser();

if (form.id === "profile-form") {
  if (!user) location.replace("kirish.html");
  else setupProfile();
} else if (user) {
  location.replace(destination);
} else {
  setupAuth();
}

function setupAuth() {
  const registering = form.id === "register-form";
  document.querySelector("#account-switch").href += next;
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const email = form.elements.email.value.trim().toLowerCase();
    const password = form.elements.password.value;
    const account = readAccounts().find(item => item.email === email);
    const button = form.querySelector("button");
    button.disabled = true;
    try {
      if (registering) {
        if (account) {
          info.textContent = "Bu email bilan hisob bor. Kirish sahifasidan foydalaning.";
          return;
        }
        const firstName = form.elements.firstName.value.trim();
        const lastName = form.elements.lastName.value.trim();
        if (!firstName || !lastName) {
          info.textContent = "Ism va familiyangizni kiriting.";
          return;
        }
        const salt = crypto.randomUUID();
        const hash = await hashPassword(password, salt);
        saveUser({ firstName, lastName, email, salt, hash, results: [] });
      } else if (!account || account.hash !== await hashPassword(password, account.salt)) {
        info.textContent = "Email yoki parol noto‘g‘ri.";
        return;
      }
      localStorage.setItem("azim-session", email);
      location.replace(destination);
    } catch {
      info.textContent = "Hisobni ochib bo‘lmadi. Sahifani localhost orqali ochib ko‘ring.";
    } finally {
      button.disabled = false;
    }
  });
}

function setupProfile() {
  form.elements.firstName.value = user.firstName;
  form.elements.lastName.value = user.lastName;
  document.querySelector("#profile-email").textContent = user.email;
  form.addEventListener("submit", event => {
    event.preventDefault();
    const firstName = form.elements.firstName.value.trim();
    const lastName = form.elements.lastName.value.trim();
    if (!firstName || !lastName) {
      info.textContent = "Ism va familiyangizni kiriting.";
      return;
    }
    try {
      saveUser({ ...currentUser(), firstName, lastName });
      info.textContent = "Profil saqlandi.";
    } catch {
      info.textContent = "Profilni saqlab bo‘lmadi.";
    }
  });
  document.querySelector("#logout").addEventListener("click", () => {
    localStorage.removeItem("azim-session");
    location.replace("index.html");
  });
  const list = document.querySelector("#result-history");
  if (!user.results?.length) list.textContent = "Hozircha test yakunlanmagan.";
  for (const result of [...(user.results || [])].reverse()) {
    const item = document.createElement("li");
    item.textContent = result.title + " · " + result.correct + "/" + result.total + " · "
      + new Date(result.date).toLocaleDateString("uz-UZ");
    list.append(item);
  }
}
