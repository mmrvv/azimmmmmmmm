"use strict";

const DURATION_MINUTES = 30;
const LETTERS = ["A", "B", "C", "D"];

const tests = [
  {
    id: "js",
    title: "JavaScript",
    mark: "{ JS }",
    snippet: "const ready = true;",
    description: "O‘zgaruvchilar, funksiyalar va mantiq.",
    questions: [
      {
        prompt: "Qayta qiymat beriladigan blok doirasidagi o‘zgaruvchi qanday e’lon qilinadi?",
        options: ["const", "let", "var", "function"],
        correctIndex: 1,
      },
      {
        prompt: "Massiv oxiriga element qo‘shadigan metod qaysi?",
        options: ["pop()", "shift()", "push()", "slice()"],
        correctIndex: 2,
      },
      {
        prompt: "Qaysi operator tur va qiymatni birga solishtiradi?",
        options: ["===", "==", "=", "!="],
        correctIndex: 0,
      },
      {
        prompt: 'typeof "42" natijasi qanday?',
        options: ["number", "object", "boolean", "string"],
        correctIndex: 3,
      },
      {
        prompt: "Massivning elementlari sonini qaysi xususiyat qaytaradi?",
        options: ["size", "count", "length", "index"],
        correctIndex: 2,
      },
      {
        prompt: "JSON matnini JavaScript qiymatiga qaysi metod aylantiradi?",
        options: ["JSON.stringify()", "JSON.parse()", "Object.keys()", "String()"],
        correctIndex: 1,
      },
      {
        prompt: "Math.floor(4.9) natijasi nima?",
        options: ["5", "4.9", "0", "4"],
        correctIndex: 3,
      },
      {
        prompt: "Massivdan shartga mos elementlarni tanlash uchun qaysi metod ishlatiladi?",
        options: ["filter()", "map()", "join()", "reverse()"],
        correctIndex: 0,
      },
      {
        prompt: "Boolean(0) qanday qiymat qaytaradi?",
        options: ["true", "null", "false", "undefined"],
        correctIndex: 2,
      },
      {
        prompt: "console.log() nima uchun ishlatiladi?",
        options: ["Sahifani yangilash", "Konsolga qiymat chiqarish", "Fayl yaratish", "Satrni qisqartirish"],
        correctIndex: 1,
      },
      {
        prompt: "Obyektning o‘ziga tegishli sanaladigan satr kalitlari ro‘yxatini qaysi metod qaytaradi?",
        options: ["Object.keys()", "Object.values()", "Array.from()", "Object.freeze()"],
        correctIndex: 0,
      },
      {
        prompt: "Arrow funksiyasi qanday yoziladi?",
        options: ["(x) -> x * 2", "arrow(x): x * 2", "func x => x * 2", "(x) => x * 2"],
        correctIndex: 3,
      },
      {
        prompt: "Massivning har bir elementini o‘zgartirib, yangi massiv yaratadigan metod qaysi?",
        options: ["forEach()", "map()", "find()", "includes()"],
        correctIndex: 1,
      },
      {
        prompt: "Template literal qaysi belgi bilan chegaralanadi?",
        options: ["Gravis (`)", "Yulduzcha (*)", "Ikki nuqta (:)", "Qavs (())"],
        correctIndex: 0,
      },
      {
        prompt: "[10, 20, 30][1] qanday qiymat qaytaradi?",
        options: ["10", "30", "20", "undefined"],
        correctIndex: 2,
      },
      {
        prompt: "Document.querySelector() mos keladigan nechta elementni qaytaradi?",
        options: ["Hammasini", "Birinchisini", "Faqat oxirgisini", "Faqat ikkitasini"],
        correctIndex: 1,
      },
      {
        prompt: "Hodisa uchun tinglovchi qo‘shadigan metod qaysi?",
        options: ["addEventListener()", "removeEventListener()", "querySelector()", "appendChild()"],
        correctIndex: 0,
      },
      {
        prompt: '"5" + 2 ifodasi natijasi nima?',
        options: ["7", '"7"', '"52"', "NaN"],
        correctIndex: 2,
      },
      {
        prompt: "try blokida xato yuz bersa, uni qaysi blok tutadi?",
        options: ["else", "switch", "while", "catch"],
        correctIndex: 3,
      },
      {
        prompt: "Async funksiya har doim qanday turdagi qiymat qaytaradi?",
        options: ["Boolean", "Promise", "Array", "String"],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "html",
    title: "HTML",
    mark: "< HTML >",
    snippet: "<main>  </main>",
    description: "Teglar, semantika va sahifa tuzilishi.",
    questions: [
      {
        prompt: "Sahifadagi eng yuqori darajali sarlavha uchun qaysi teg ishlatiladi?",
        options: ["<h6>", "<h1>", "<title>", "<header>"],
        correctIndex: 1,
      },
      {
        prompt: "Havola manzili qaysi atribut bilan beriladi?",
        options: ["src", "alt", "href", "target"],
        correctIndex: 2,
      },
      {
        prompt: "Rasmning matnli muqobili qaysi atributda yoziladi?",
        options: ["alt", "href", "name", "id"],
        correctIndex: 0,
      },
      {
        prompt: "Tartiblangan ro‘yxat uchun qaysi teg ishlatiladi?",
        options: ["<ul>", "<li>", "<dl>", "<ol>"],
        correctIndex: 3,
      },
      {
        prompt: "Hujjatning tilini belgilash uchun qaysi atribut ishlatiladi?",
        options: ["type", "charset", "lang", "name"],
        correctIndex: 2,
      },
      {
        prompt: "Sahifaning asosiy mazmuni uchun qaysi semantik teg ishlatiladi?",
        options: ["<aside>", "<main>", "<footer>", "<nav>"],
        correctIndex: 1,
      },
      {
        prompt: "Yangi satrga o‘tish uchun qaysi teg ishlatiladi?",
        options: ["<p>", "<hr>", "<span>", "<br>"],
        correctIndex: 3,
      },
      {
        prompt: "Forma yorlig‘ini maydon bilan bog‘lash uchun label elementining qaysi atributidan foydalaniladi?",
        options: ["for", "action", "value", "placeholder"],
        correctIndex: 0,
      },
      {
        prompt: "Faqat bitta variant tanlanadigan guruh uchun qaysi input turi to‘g‘ri?",
        options: ["checkbox", "file", "radio", "text"],
        correctIndex: 2,
      },
      {
        prompt: "Jadvaldagi sarlavha katagi uchun qaysi teg ishlatiladi?",
        options: ["<td>", "<th>", "<tr>", "<table>"],
        correctIndex: 1,
      },
      {
        prompt: "Brauzer yorlig‘idagi sahifa nomi qayerda yoziladi?",
        options: ["<title>", "<h1>", "<nav>", "<caption>"],
        correctIndex: 0,
      },
      {
        prompt: "Rasm faylining manzili img elementining qaysi atributida beriladi?",
        options: ["alt", "href", "rel", "src"],
        correctIndex: 3,
      },
      {
        prompt: "Qaysi input turi elektron pochta manzilini tekshirishga yordam beradi?",
        options: ["search", "email", "url", "password"],
        correctIndex: 1,
      },
      {
        prompt: "HTML izohi qanday yoziladi?",
        options: ["<!-- izoh -->", "// izoh", "/* izoh */", "# izoh"],
        correctIndex: 0,
      },
      {
        prompt: "Navigatsiya havolalari uchun eng mos semantik teg qaysi?",
        options: ["<section>", "<article>", "<nav>", "<figure>"],
        correctIndex: 2,
      },
      {
        prompt: "Forma qaysi manzilga yuborilishini qaysi atribut belgilaydi?",
        options: ["method", "action", "value", "autocomplete"],
        correctIndex: 1,
      },
      {
        prompt: "Bir nechta qatorli matn maydoni uchun qaysi teg ishlatiladi?",
        options: ["<select>", "<input>", "<fieldset>", "<textarea>"],
        correctIndex: 3,
      },
      {
        prompt: "Identifikator bir hujjatda noyob bo‘lishi uchun qaysi atribut beriladi?",
        options: ["id", "class", "style", "title"],
        correctIndex: 0,
      },
      {
        prompt: "Majburiy forma maydonini qaysi atribut belgilaydi?",
        options: ["readonly", "disabled", "required", "hidden"],
        correctIndex: 2,
      },
      {
        prompt: "UTF-8 kodlash qaysi teg bilan e’lon qilinadi?",
        options: ['<html lang="UTF-8">', '<meta charset="UTF-8">', '<link rel="UTF-8">', "<title>UTF-8</title>"],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "css",
    title: "CSS",
    mark: ".CSS { }",
    snippet: "display: grid;",
    description: "Uslublar, maket va moslashuvchan dizayn.",
    questions: [
      {
        prompt: "Elementdagi matn rangini qaysi xususiyat o‘zgartiradi?",
        options: ["background-color", "color", "border-color", "fill"],
        correctIndex: 1,
      },
      {
        prompt: "Klass selektori qaysi belgi bilan boshlanadi?",
        options: ["#", "*", ".", ":"],
        correctIndex: 2,
      },
      {
        prompt: "Elementning ichki bo‘shlig‘i uchun qaysi xususiyat ishlatiladi?",
        options: ["padding", "margin", "gap", "outline"],
        correctIndex: 0,
      },
      {
        prompt: "Flexbox maketini ishga tushiradigan qoida qaysi?",
        options: ["position: flex;", "layout: flex;", "flex: display;", "display: flex;"],
        correctIndex: 3,
      },
      {
        prompt: "Matn o‘lchamini belgilovchi xususiyat qaysi?",
        options: ["line-height", "font-family", "font-size", "text-align"],
        correctIndex: 2,
      },
      {
        prompt: "Burchaklarni yumaloqlash uchun nima ishlatiladi?",
        options: ["border-width", "border-radius", "outline-style", "box-shadow"],
        correctIndex: 1,
      },
      {
        prompt: "Kursor element ustiga kelgan holat qaysi psevdoklass bilan belgilanadi?",
        options: [":hover", ":active", ":visited", ":checked"],
        correctIndex: 0,
      },
      {
        prompt: "Grid ustunlari o‘lchamini qaysi xususiyat belgilaydi?",
        options: ["grid-template-rows", "column-gap", "grid-template-columns", "grid-auto-flow"],
        correctIndex: 2,
      },
      {
        prompt: "Elementni maketdagi o‘rni bilan birga yashiradigan qoida qaysi?",
        options: ["visibility: hidden;", "display: none;", "opacity: 0;", "color: transparent;"],
        correctIndex: 1,
      },
      {
        prompt: "rem birligi nimaga bog‘liq?",
        options: ["Ildiz elementining shrift o‘lchamiga", "Ekran kengligiga", "Ota elementning kengligiga", "Matn qatorlari soniga"],
        correctIndex: 0,
      },
      {
        prompt: "Flex elementlarini asosiy o‘q bo‘yicha markazlaydigan qoida qaysi?",
        options: ["align-items: center;", "text-align: center;", "justify-content: center;", "align-self: center;"],
        correctIndex: 2,
      },
      {
        prompt: "Hamma elementga mos keladigan CSS selektori qaysi?",
        options: ["#", ".", "&", "*"],
        correctIndex: 3,
      },
      {
        prompt: "Moslashuvchan dizaynda ekran o‘lchamiga qarab qoida qo‘llaydigan direktiva qaysi?",
        options: ["@font-face", "@media", "@keyframes", "@import"],
        correctIndex: 1,
      },
      {
        prompt: "Element shaffofligini qaysi xususiyat boshqaradi?",
        options: ["opacity", "overflow", "visibility", "z-index"],
        correctIndex: 0,
      },
      {
        prompt: "Matnni qalinlashtirish uchun qaysi xususiyat ishlatiladi?",
        options: ["text-transform", "font-style", "font-weight", "letter-spacing"],
        correctIndex: 2,
      },
      {
        prompt: "CSS maxsus xususiyatini chaqirish uchun qaysi funksiyadan foydalaniladi?",
        options: ["calc()", "var()", "attr()", "url()"],
        correctIndex: 1,
      },
      {
        prompt: "Flex yoki Grid ichida elementlar orasidagi masofani nima belgilaydi?",
        options: ["gap", "padding", "line-height", "text-indent"],
        correctIndex: 0,
      },
      {
        prompt: "Satr ichidagi matnni gorizontal markazlaydigan qoida qaysi?",
        options: ["font-align: center;", "vertical-align: center;", "text-align: center;", "display: center;"],
        correctIndex: 2,
      },
      {
        prompt: "Elementni sahifa aylantirilganda ham ekranga bog‘lab turadigan qiymat qaysi?",
        options: ["position: relative;", "position: fixed;", "position: static;", "display: block;"],
        correctIndex: 1,
      },
      {
        prompt: "border-box qiymatida width o‘lchamiga nimalar kiradi?",
        options: ["Mazmun, padding va border", "Faqat mazmun", "Mazmun va margin", "Faqat border"],
        correctIndex: 0,
      },
    ],
  },
];

const shell = document.getElementById("home");
const homeEl = document.getElementById("home-content");
const viewEl = document.getElementById("test-view");
const navEl = shell.querySelector("nav");

let state = null; // { test, user, answers, currentIndex, deadline, screen, expired }
let timerId = null;
let activeDialog = null;

const pad2 = (n) => String(n).padStart(2, "0");

const escapeHTML = (str) =>
  String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

function syncNav() {
  const hash = location.hash.slice(1);
  const current = ["testlar", "biz-haqimizda"].includes(hash) ? hash : "home";

  navEl.querySelectorAll("a").forEach((link) => {
    if (!state && link.hash === `#${current}`) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function closeDialog() {
  if (!activeDialog) return;
  activeDialog.close();
  activeDialog.remove();
  activeDialog = null;
}

function openDialog(title, bodyHTML) {
  closeDialog();

  const dialog = document.createElement("dialog");
  dialog.className = "modal";
  dialog.innerHTML = `
    <div class="modal-inner">
      <div class="modal-top">
        <button type="button" class="icon-button" data-close aria-label="Yopish">✕</button>
      </div>
      <h2>${title}</h2>
      ${bodyHTML}
    </div>
  `;

  dialog.addEventListener("cancel", (e) => {
    e.preventDefault();
    closeDialog();
  });
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog || e.target.closest("[data-close]")) closeDialog();
  });

  shell.append(dialog);
  dialog.showModal();
  activeDialog = dialog;
  return dialog;
}

function showConfirmModal(title, message, confirmText, onConfirm) {
  const dialog = openDialog(
    title,
    `
      <p>${message}</p>
      <div class="modal-actions">
        <button class="button button-secondary" type="button" data-close>Davom etish</button>
        <button class="button button-primary" type="button" data-confirm>${confirmText}</button>
      </div>
    `
  );
  dialog.querySelector("[data-confirm]").addEventListener("click", onConfirm);
}

function startTest(test, user) {
  closeDialog();
  clearInterval(timerId);

  state = {
    test,
    user,
    answers: Array(test.questions.length).fill(null),
    currentIndex: 0,
    deadline: Date.now() + DURATION_MINUTES * 60_000,
    screen: "quiz",
    expired: false,
  };

  homeEl.hidden = true;
  viewEl.hidden = false;
  syncNav();
  window.scrollTo(0, 0);

  renderQuizLayout();
  renderCurrentQuestion();
  updateTimer();
  timerId = setInterval(updateTimer, 500);
}

function updateTimer() {
  if (!state || state.screen !== "quiz") return;

  const secondsLeft = Math.max(0, Math.ceil((state.deadline - Date.now()) / 1000));
  if (secondsLeft === 0) {
    finishTest(true);
    return;
  }

  const clock = viewEl.querySelector(".timer");
  if (!clock) return;

  clock.classList.toggle("timer-warning", secondsLeft < 60);
  const mins = pad2(Math.floor(secondsLeft / 60));
  const secs = pad2(secondsLeft % 60);
  clock.querySelector("strong").textContent = `${mins}:${secs}`;
}

function renderQuizLayout() {
  const { test, user, answers } = state;

  viewEl.innerHTML = `
    <main class="wrap workspace">
      <div class="workspace-top">
        <div>
          <span class="eyebrow">TEST / ${test.title}</span>
          <h1>${test.title} testi</h1>
          <p class="person">${escapeHTML(user.firstName)} ${escapeHTML(user.lastName)}</p>
        </div>
        <div class="timer" role="timer">
          <div><small>QOLGAN VAQT</small><strong></strong></div>
        </div>
      </div>

      <div class="quiz-layout">
        <section class="panel question-panel">
          <div class="question-caption">
            <span id="q-counter"></span>
            <span>BITTA JAVOB</span>
          </div>
          <h2 id="q-prompt"></h2>
          <div id="q-options" class="options" role="radiogroup"></div>
          <div class="question-actions">
            <button class="button button-secondary" type="button" data-nav="prev">← Oldingi</button>
            <button class="button button-primary" type="button" data-nav="next">Keyingi →</button>
          </div>
        </section>

        <aside class="panel quiz-aside">
          <h2>Savollar</h2>
          <div class="progress-label">
            <span>Javob berildi</span>
            <strong id="progress-text">0 / ${answers.length}</strong>
          </div>
          <progress id="progress-bar" max="${answers.length}" value="0"></progress>
          <div class="question-grid">
            ${answers
              .map(
                (_, i) =>
                  `<button class="question-number" type="button" data-jump="${i}">${pad2(i + 1)}</button>`
              )
              .join("")}
          </div>
          <button class="button button-secondary finish-button" type="button" data-action="finish">
            Testni yakunlash
          </button>
        </aside>
      </div>
    </main>
  `;
}

function renderCurrentQuestion() {
  const { test, answers, currentIndex } = state;
  const total = test.questions.length;
  const q = test.questions[currentIndex];
  const isLast = currentIndex === total - 1;

  viewEl.querySelector("#q-counter").textContent = `SAVOL ${pad2(currentIndex + 1)} / ${pad2(total)}`;
  viewEl.querySelector("#q-prompt").textContent = q.prompt;

  viewEl.querySelector("#q-options").innerHTML = q.options
    .map(
      (opt, i) => `
      <label class="option">
        <input type="radio" name="currentQuestion" value="${i}" ${answers[currentIndex] === i ? "checked" : ""}>
        <span class="option-letter">${LETTERS[i]}</span>
        <span>${escapeHTML(opt)}</span>
      </label>
    `
    )
    .join("");

  const prevBtn = viewEl.querySelector('[data-nav="prev"]');
  const nextBtn = viewEl.querySelector('[data-nav="next"]');
  prevBtn.disabled = currentIndex === 0;
  nextBtn.textContent = isLast ? "Yakunlash" : "Keyingi →";
  nextBtn.dataset.action = isLast ? "finish" : "";

  viewEl.querySelectorAll(".question-number").forEach((btn, i) => {
    if (i === currentIndex) btn.setAttribute("aria-current", "step");
    else btn.removeAttribute("aria-current");
  });

  updateProgressUI();
}

function updateProgressUI() {
  const { answers } = state;
  const answeredCount = answers.filter((a) => a !== null).length;

  viewEl.querySelector("#progress-text").textContent = `${answeredCount} / ${answers.length}`;
  viewEl.querySelector("#progress-bar").value = answeredCount;

  viewEl.querySelectorAll(".question-number").forEach((btn, i) => {
    btn.classList.toggle("answered", answers[i] !== null);
  });
}

function requestFinish() {
  const unanswered = state.answers.filter((a) => a === null).length;
  if (unanswered === 0) {
    finishTest(false);
    return;
  }

  showConfirmModal(
    "Testni yakunlaysizmi?",
    `${unanswered} ta savol javobsiz qoldi. Yakunlasangiz, javoblarni o‘zgartira olmaysiz.`,
    "Yakunlash",
    () => finishTest(false)
  );
}

function finishTest(expiredByTimer) {
  if (!state || state.screen !== "quiz") return;

  clearInterval(timerId);
  closeDialog();
  state.screen = "results";
  state.expired = expiredByTimer || Date.now() >= state.deadline;
  window.scrollTo(0, 0);
  renderResults();

  const account = currentUser();
  if (account) {
    const correct = state.test.questions.filter((question, i) => question.correctIndex === state.answers[i]).length;
    const result = { title: state.test.title, correct, total: state.answers.length, date: new Date().toISOString() };
    try {
      saveUser({ ...account, results: [...(account.results || []), result] });
    } catch {
      const note = document.createElement("p");
      note.textContent = "Natija profilga saqlanmadi.";
      viewEl.querySelector("main").prepend(note);
    }
  }
}

function renderResults() {
  const { test, user, answers, expired } = state;
  const total = test.questions.length;

  let correct = 0;
  let skipped = 0;

  test.questions.forEach((q, i) => {
    if (answers[i] === null) skipped++;
    else if (answers[i] === q.correctIndex) correct++;
  });

  const wrong = total - correct - skipped;
  const percent = Math.round((correct / total) * 100);

  const feedback =
    percent >= 80
      ? "Ajoyib! Mavzuni yaxshi o‘zlashtiribsiz."
      : percent >= 50
        ? "Yaxshi! Xatolaringizni ko‘rib, bilimingizni mustahkamlang."
        : "Javoblaringizni ko‘rib chiqing va yana urinib ko‘ring.";

  const reviewItemsHTML = test.questions
    .map((q, i) => {
      const chosen = answers[i];
      const isCorrect = chosen === q.correctIndex;
      const status = chosen === null ? "skipped" : isCorrect ? "correct" : "wrong";

      return `
        <li>
          <span class="review-index ${status}">${pad2(i + 1)}</span>
          <div>
            <h3>${escapeHTML(q.prompt)}</h3>
            <p>Javobingiz: <b>${chosen === null ? "Belgilanmagan" : escapeHTML(q.options[chosen])}</b></p>
            ${isCorrect ? "" : `<p>To‘g‘ri javob: <b>${escapeHTML(q.options[q.correctIndex])}</b></p>`}
          </div>
        </li>
      `;
    })
    .join("");

  viewEl.innerHTML = `
    <main class="wrap results workspace">
      <div class="results-heading">
        <span class="eyebrow">NATIJA / ${test.title}</span>
        <h1>Test natijasi</h1>
        <p class="person">${escapeHTML(user.firstName)} ${escapeHTML(user.lastName)}</p>
      </div>

      ${expired ? `<p class="time-note">Vaqt tugadi. Natija belgilangan javoblar asosida hisoblandi.</p>` : ""}

      <section class="panel score-panel">
        <div class="score-top">
          <div class="score-ring">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <circle cx="60" cy="60" r="54"></circle>
              <circle class="score-arc" cx="60" cy="60" r="54" pathLength="100" stroke-dasharray="${percent} 100"></circle>
            </svg>
            <strong>${percent}%</strong>
          </div>
          <div>
            <span class="score-label">UMUMIY NATIJA</span>
            <h2>${correct} / ${total} ball</h2>
            <p>${feedback}</p>
          </div>
        </div>
        <div class="score-stats">
          <div><span>To‘g‘ri</span><strong>${correct}</strong></div>
          <div><span>Noto‘g‘ri</span><strong>${wrong}</strong></div>
          <div><span>Javobsiz</span><strong>${skipped}</strong></div>
        </div>
      </section>

      <div class="results-actions">
        <button class="button button-secondary" type="button" data-action="home">← Testlarga qaytish</button>
        <button class="button button-primary" type="button" data-action="retry">Qayta urinish ↻</button>
      </div>

      <details class="panel review">
        <summary><span>Javoblarni ko‘rish</span></summary>
        <ol>${reviewItemsHTML}</ol>
      </details>
    </main>
  `;
}

function goHome(sectionId = "home") {
  closeDialog();
  clearInterval(timerId);
  state = null;

  viewEl.hidden = true;
  viewEl.innerHTML = "";
  homeEl.hidden = false;

  history.replaceState(history.state, "", `#${sectionId}`);
  syncNav();

  if (sectionId === "home") window.scrollTo(0, 0);
  else document.getElementById(sectionId)?.scrollIntoView();
}

// Hodisalar (Event listeners)
homeEl.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-start]");
  if (!btn) return;
  const selectedTest = tests.find((t) => t.id === btn.dataset.start);
  if (!selectedTest) return;
  const user = currentUser();
  if (user) startTest(selectedTest, user);
  else location.href = "kirish.html?test=" + selectedTest.id;
});

viewEl.addEventListener("change", (e) => {
  if (state?.screen !== "quiz" || !e.target.matches('input[type="radio"]')) return;
  if (Date.now() >= state.deadline) {
    finishTest(true);
    return;
  }
  state.answers[state.currentIndex] = Number(e.target.value);
  updateProgressUI();
});

viewEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn || !state) return;

  if (btn.dataset.action === "finish") return requestFinish();
  if (btn.dataset.action === "retry") return startTest(state.test, state.user);
  if (btn.dataset.action === "home") return goHome("testlar");

  if (btn.dataset.nav === "prev" && state.currentIndex > 0) {
    state.currentIndex--;
    renderCurrentQuestion();
  } else if (btn.dataset.nav === "next" && state.currentIndex < state.test.questions.length - 1) {
    state.currentIndex++;
    renderCurrentQuestion();
  } else if (btn.dataset.jump !== undefined) {
    state.currentIndex = Number(btn.dataset.jump);
    renderCurrentQuestion();
  }
});

shell.addEventListener("click", (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (!link || !state) return;

  e.preventDefault();
  const target = link.hash.slice(1);

  if (link.classList.contains("footer-up")) return window.scrollTo(0, 0);
  if (state.screen === "results") return goHome(target);

  showConfirmModal(
    "Testdan chiqasizmi?",
    "Testdan chiqsangiz, joriy javoblaringiz saqlanmaydi.",
    "Chiqish",
    () => goHome(target)
  );
});

window.addEventListener("hashchange", syncNav);
syncNav();
const accountLink = document.querySelector(".account-link");
const signedInUser = currentUser();

accountLink.addEventListener("click", event => {
  if (state?.screen !== "quiz") return;
  event.preventDefault();
  showConfirmModal("Testdan chiqasizmi?", "Joriy javoblaringiz saqlanmaydi.", "Profilga o‘tish",
    () => { location.href = accountLink.href; });
});

// Kirishdan keyin foydalanuvchi tanlagan testni ochamiz.
const search = new URLSearchParams(location.search);
const requestedTest = tests.find(test => test.id === search.get("test"));
if (requestedTest) {
  if (signedInUser) {
    search.delete("test");
    history.replaceState(null, "", location.pathname + (search.size ? "?" + search : "") + location.hash);
    startTest(requestedTest, signedInUser);
  } else {
    location.replace("kirish.html?test=" + requestedTest.id);
  }
}
