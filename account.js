const TEST_IDS = ["js", "html", "css"];

function readAccounts() {
  try {
    return JSON.parse(localStorage.getItem("azim-accounts")) || [];
  } catch {
    return [];
  }
}

function currentUser() {
  const email = localStorage.getItem("azim-session");
  return readAccounts().find(user => user.email === email);
}

function saveUser(user) {
  const accounts = readAccounts().filter(account => account.email !== user.email);
  accounts.push(user);
  localStorage.setItem("azim-accounts", JSON.stringify(accounts));
}

async function hashPassword(password, salt) {
  const bytes = new TextEncoder().encode(salt + ":" + password);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, "0")).join("");
}
