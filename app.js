const form = document.querySelector("#onboarding-form");
const steps = [...document.querySelectorAll(".form-step")];
const ageInput = document.querySelector("#age-value");
const genderInput = document.querySelector("#gender-value");
const continueButton = document.querySelector("#continue-button");
const continueLabel = document.querySelector("#continue-label");
const backButton = document.querySelector("#back-button");
const cancelEditButton = document.querySelector("#cancel-edit-button");
const message = document.querySelector("#form-message");
const stepNumber = document.querySelector("#step-number");
const progressFill = document.querySelector("#progress-fill");
const stepKicker = document.querySelector("#step-kicker");
const cardHeading = document.querySelector("#step-title");
let currentStep = 1;
let editingOriginalProfile = null;
const routineQuestions = [
  {
    id: "food",
    prompt: "Have you had a meal or snack today?",
    tips: {
      yes: "Keep enjoying regular meals and snacks with foods you like.",
      "a-little": "If you feel hungry later, ask a grown-up for a snack you enjoy.",
      "not-yet": "If you feel hungry, let a grown-up know so they can help find something to eat.",
    },
  },
  {
    id: "water",
    prompt: "Have you had some water today?",
    tips: {
      yes: "Keep water nearby and have some when you feel thirsty.",
      "a-little": "Try a few sips of water the next time you take a break.",
      "not-yet": "If you feel thirsty, ask a grown-up for some water.",
    },
  },
  {
    id: "play",
    prompt: "Did you get a chance to move or play?",
    tips: {
      yes: "Keep choosing movement that feels fun, like dancing or a walk.",
      "a-little": "A little stretch or a dance to a favorite song can be fun.",
      "not-yet": "If you feel up to it, ask someone to join you for a gentle play break.",
    },
  },
  {
    id: "colorful",
    prompt: "Did you enjoy a colorful food today?",
    tips: {
      yes: "Notice which colors you enjoy; there are lots of tasty ones to explore.",
      "a-little": "Next time, you could add a color you like to a meal or snack.",
      "not-yet": "No rush—if you want, explore a colorful food another time.",
    },
  },
  {
    id: "fruit-veg",
    prompt: "Did you enjoy a fruit or veggie today?",
    tips: {
      yes: "Enjoy a fruit or veggie you like again whenever it sounds good.",
      "a-little": "You could pick one fruit or veggie you enjoy for another snack.",
      "not-yet": "If you feel curious, ask a grown-up to help you explore one you like.",
    },
  },
  {
    id: "breakfast",
    prompt: "Did you have breakfast today?",
    tips: {
      yes: "Enjoy breakfast in a way that works for you and your family.",
      "a-little": "If you feel hungry later, ask a grown-up about a snack.",
      "not-yet": "If you feel hungry, ask a grown-up what food is available.",
    },
  },
  {
    id: "rest",
    prompt: "Did you get a little time to rest today?",
    tips: {
      yes: "Keep making room for little pauses when you need them.",
      "a-little": "A quiet moment, a book, or a few calm breaths can be a nice pause.",
      "not-yet": "When you can, ask a grown-up to help you find a calm moment to rest.",
    },
  },
  {
    id: "food-fun",
    prompt: "Did you help choose or make a food today?",
    tips: {
      yes: "Keep sharing your ideas; a grown-up can help with kitchen tasks.",
      "a-little": "You could choose a fruit, snack, or recipe idea with a grown-up.",
      "not-yet": "If it sounds fun, ask a grown-up to help you choose or prepare a food.",
    },
  },
  {
    id: "hand-wash",
    prompt: "Did you wash your hands before eating today?",
    tips: {
      yes: "Great habit—keep washing with soap and water before you eat.",
      "a-little": "Next time before eating, wash with soap and water or ask for help.",
      "not-yet": "Before your next meal or snack, ask a grown-up to help you wash your hands.",
    },
  },
  {
    id: "new-flavor",
    prompt: "Did you try a new flavor or texture today?",
    tips: {
      yes: "Keep exploring at your own pace; it's okay if you don't like every new food.",
      "a-little": "You can explore a new food by looking, smelling, or tasting it if you want.",
      "not-yet": "No pressure—if you're curious another time, explore a new food with a grown-up.",
    },
  },
  {
    id: "slow-meal",
    prompt: "Did you take your time to enjoy a meal or snack?",
    tips: {
      yes: "Notice what you enjoy about your food and the moment.",
      "a-little": "If it feels comfortable, take a little pause to enjoy your next bite.",
      "not-yet": "Next time, you can pause when you want—there's no need to rush or finish.",
    },
  },
  {
    id: "body-cues",
    prompt: "Did you listen to your body when it felt hungry or full?",
    tips: {
      yes: "Keep noticing how you feel, and ask a trusted grown-up if you need help.",
      "a-little": "You can pause and notice how your body feels; there's no right or wrong answer.",
      "not-yet": "That's okay—your body can be hard to read sometimes. Talk with a trusted grown-up.",
    },
  },
  {
    id: "shared-food",
    prompt: "Did you share a meal or snack with someone today?",
    tips: {
      yes: "Enjoy the company, and remember sharing food is always your choice.",
      "a-little": "A meal together can be a nice way to connect, if you feel like it.",
      "not-yet": "If you want, you could enjoy a meal or snack with someone another time.",
    },
  },
];
const routinePageSizes = [5, 4, 4];
const checkinHistoryKey = "health-matters-checkin-history";
let nextRoutineQuestion = 0;
const routineQuestionPages = routinePageSizes.map((pageSize) => {
  const page = routineQuestions.slice(nextRoutineQuestion, nextRoutineQuestion + pageSize);
  nextRoutineQuestion += pageSize;
  return page;
});
const fruitRecipes = [
  {
    title: "Fresh rainbow fruit salad",
    description: "A colorful fruit bowl with no added sugar.",
    ingredients: [
      "About 450 g (1 lb) fresh fruit: strawberries, seedless green grapes, blueberries, and/or mandarin segments.",
    ],
    steps: [
      "Wash the fruit under cool running water and pat it dry.",
      "Ask a grown-up to cut the fruit into small, easy-to-eat pieces. Cut grapes lengthwise into quarters for young children.",
      "Mix the fruit gently in a bowl and enjoy. No sugar syrup or skewers needed.",
    ],
  },
  {
    title: "Candied fruit · grown-up only",
    description: "A sugary occasional treat—not the healthy fruit salad.",
    warning:
      "Hot sugar at 150°C (300°F) can cause severe burns. A grown-up must do every cooking and dipping step; children should stay away from the stove, hot pan, syrup, and skewers. The hard coating and skewers can also be a choking or tooth hazard.",
    ingredients: [
      "450 g (1 lb) firm fresh fruit: strawberries, seedless green grapes, blueberries, or mandarin segments.",
      "400 g (2 cups) granulated sugar and 240 ml (1 cup) water.",
      "Equipment for the adult: wooden or bamboo skewers, a small heavy-bottomed saucepan, candy thermometer, and a bowl of ice water.",
    ],
    steps: [
      "An adult washes the fruit and pats it completely dry.",
      "An adult threads 2–3 pieces of fruit onto each skewer. Children should not handle the skewers.",
      "An adult sets a bowl of ice water beside the stove, well away from children.",
      "An adult heats the sugar and water in the saucepan over medium heat. Do not stir after heating begins; gently swirl the pan if crystals form on its sides.",
      "An adult uses a candy thermometer to check for 150°C (300°F). Do not test hot syrup by hand or with a drop in ice water.",
      "An adult turns off the heat, carefully dips the fruit, and cools it using the ice bath. Keep children away until the fruit and coating are completely cool.",
      "Before serving, an adult removes the skewers and decides whether the hard coating is suitable. Avoid serving to young children.",
    ],
    cleanup:
      "For cleanup, let the pan cool completely before soaking it in warm water. Never pour water into a pan of hot syrup.",
  },
];

const accents = {
  blue: {
    color: "#4c8fce",
    soft: "#edf6ff",
    glow: "rgba(76, 143, 206, .22)",
    wallpaperStart: "#e7f2df",
    wallpaperEnd: "#e4effa",
  },
  cherry: {
    color: "#d94359",
    soft: "#fff0f1",
    glow: "rgba(217, 67, 89, .2)",
    wallpaperStart: "#eaf3e3",
    wallpaperEnd: "#f8e3e4",
  },
  pink: {
    color: "#e95d72",
    soft: "#fff0f1",
    glow: "rgba(233, 93, 114, .1)",
    wallpaperStart: "#eaf3e3",
    wallpaperEnd: "#edf3df",
  },
  green: {
    color: "#6b9653",
    soft: "#eef5e8",
    glow: "rgba(107, 150, 83, .18)",
    wallpaperStart: "#edf4df",
    wallpaperEnd: "#dfeeda",
  },
};

function setTheme(value) {
  const accent = accents[value] || accents.pink;
  document.documentElement.style.setProperty("--accent", accent.color);
  document.documentElement.style.setProperty("--accent-soft", accent.soft);
  document.documentElement.style.setProperty("--wallpaper-glow", accent.glow);
  document.documentElement.style.setProperty("--wallpaper-start", accent.wallpaperStart);
  document.documentElement.style.setProperty("--wallpaper-end", accent.wallpaperEnd);
  document.querySelector('meta[name="theme-color"]').content = "#e7f2dc";
}

function getTodayKey() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${today.getFullYear()}-${month}-${day}`;
}

function normalizeCheckin(checkin) {
  if (
    !checkin ||
    typeof checkin.date !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(checkin.date) ||
    !checkin.answers ||
    typeof checkin.answers !== "object" ||
    Array.isArray(checkin.answers)
  ) {
    return null;
  }
  const answers = Object.fromEntries(
    routineQuestions.flatMap((question) => {
      const answer = checkin.answers[question.id];
      return ["yes", "a-little", "not-yet"].includes(answer)
        ? [[question.id, answer]]
        : [];
    }),
  );
  return Object.keys(answers).length > 0 ? { date: checkin.date, answers } : null;
}

function getCheckinHistory() {
  try {
    const saved = localStorage.getItem(checkinHistoryKey);
    if (saved !== null) {
      const history = JSON.parse(saved);
      if (!Array.isArray(history)) {
        throw new TypeError("Saved Health Matters check-in history is not a list.");
      }
      return history.map(normalizeCheckin).filter(Boolean);
    }

    const previousCheckin = localStorage.getItem("health-matters-daily-checkin");
    if (!previousCheckin) return [];
    const migratedCheckin = normalizeCheckin(JSON.parse(previousCheckin));
    return migratedCheckin ? [migratedCheckin] : [];
  } catch (error) {
    console.error("Could not load Health Matters check-in history:", error);
    return [];
  }
}

function getTodaysCheckin() {
  return getCheckinHistory().find((checkin) => checkin.date === getTodayKey()) || null;
}

function renderPastCheckins(container, checkins) {
  container.replaceChildren();
  const pastCheckins = checkins
    .filter((checkin) => checkin.date !== getTodayKey())
    .sort((first, second) => second.date.localeCompare(first.date));
  if (pastCheckins.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.textContent = "No other saved days yet. Your check-ins from earlier days will appear here.";
    container.append(emptyMessage);
    return;
  }

  pastCheckins.forEach((checkin) => {
    const details = document.createElement("details");
    details.className = "past-day";
    const summary = document.createElement("summary");
    const dateLabel = new Date(`${checkin.date}T00:00:00`).toLocaleDateString(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    const answerCount = Object.keys(checkin.answers).length;
    summary.textContent = `${dateLabel} · ${answerCount} ${answerCount === 1 ? "answer" : "answers"}`;
    const answerList = document.createElement("ul");

    routineQuestions.forEach((question) => {
      const answer = checkin.answers[question.id];
      if (!answer) return;
      const item = document.createElement("li");
      const label = { yes: "Yes", "a-little": "A little", "not-yet": "Not yet" }[answer];
      const prompt = document.createElement("strong");
      const tip = document.createElement("span");
      prompt.textContent = `${question.prompt} — ${label}`;
      tip.textContent = question.tips[answer];
      item.append(prompt, tip);
      answerList.append(item);
    });

    details.append(summary, answerList);
    container.append(details);
  });
}

function updateRoutineTips(answers) {
  const section = document.querySelector("#routine-tips");
  const list = document.querySelector("#routine-tip-list");
  list.replaceChildren();

  routineQuestions.forEach((question) => {
    const answer = answers[question.id];
    const tip = question.tips[answer];
    if (!tip) return;

    const item = document.createElement("li");
    const prompt = document.createElement("strong");
    const suggestion = document.createElement("span");
    const answerLabel = { yes: "Yes", "a-little": "A little", "not-yet": "Not yet" }[answer];
    prompt.textContent = `${question.prompt} — ${answerLabel}`;
    suggestion.textContent = tip;
    item.append(prompt, suggestion);
    list.append(item);
  });

  section.hidden = list.childElementCount === 0;
}

function showStep(step) {
  currentStep = step;
  steps.forEach((element) => {
    const active = Number(element.dataset.step) === step;
    element.hidden = !active;
    element.classList.toggle("is-active", active);
  });
  stepNumber.textContent = String(step);
  progressFill.style.width = `${(step / steps.length) * 100}%`;
  const stepTitles = [
    ["FIRST, A LITTLE ABOUT YOU", "What's your gender?"],
    ["NEXT, A LITTLE ABOUT YOU", "How old are you?"],
  ];
  stepKicker.textContent = editingOriginalProfile
    ? `EDIT YOUR ADVENTURE · STEP ${step} OF ${steps.length}`
    : stepTitles[step - 1][0];
  cardHeading.textContent = stepTitles[step - 1][1];
  backButton.hidden = step === 1;
  cancelEditButton.hidden = !editingOriginalProfile;
  continueLabel.textContent = editingOriginalProfile
    ? step === steps.length ? "Save changes" : "Next"
    : step === steps.length ? "Show me!" : "Next";
  message.textContent = "";
}

document.querySelectorAll(".age-option").forEach((button) => {
  button.setAttribute("aria-pressed", "false");
  button.addEventListener("click", () => {
    ageInput.value = button.dataset.age;
    document.querySelectorAll(".age-option").forEach((option) => {
      option.setAttribute("aria-pressed", String(option === button));
    });
    message.textContent = "";
  });
});

document.querySelectorAll(".gender-option").forEach((button) => {
  button.setAttribute("aria-pressed", "false");
  button.addEventListener("click", () => {
    genderInput.value = button.dataset.gender;
    document.querySelectorAll(".gender-option").forEach((option) => {
      option.setAttribute("aria-pressed", String(option === button));
    });
    const theme = { boy: "blue", girl: "cherry", any: "green" }[button.dataset.gender];
    setTheme(theme);
  });
});

continueButton.addEventListener("click", () => {
  if (currentStep === 2) {
    if (!ageInput.value) {
      message.textContent = "Choose an age group to get started.";
      document.querySelector(".age-options").scrollIntoView({ block: "nearest", behavior: "smooth" });
      return;
    }
  }
  if (currentStep === 1) {
    showStep(2);
    return;
  }

  const profile = {
    age: ageInput.value,
    theme:
      { boy: "blue", girl: "cherry", any: "green" }[genderInput.value] ||
      editingOriginalProfile?.theme ||
      "pink",
    interests: editingOriginalProfile?.interests || [],
    setupVersion: 3,
  };
  editingOriginalProfile = null;
  let saveError = false;
  try {
    localStorage.setItem("health-matters-profile", JSON.stringify(profile));
  } catch (error) {
    saveError = true;
    console.error("Could not save Health Matters preferences:", error);
  }
  showWelcome(profile, saveError);
});

backButton.addEventListener("click", () => showStep(Math.max(currentStep - 1, 1)));
cancelEditButton.addEventListener("click", () => {
  const profile = editingOriginalProfile;
  if (profile) {
    editingOriginalProfile = null;
    showWelcome(profile);
  }
});

function startEditing(profile) {
  editingOriginalProfile = profile;
  ageInput.value = profile.age;
  document.querySelectorAll(".age-option").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.age === profile.age));
  });
  genderInput.value = "";
  document.querySelectorAll(".gender-option").forEach((button) => {
    button.setAttribute("aria-pressed", "false");
  });
  setTheme(profile.theme);
  showStep(1);
}

function showWelcome(profile, saveError = false) {
  setTheme(profile.theme);
  const card = document.querySelector(".onboarding-card");
  const todaysCheckin = getTodaysCheckin();
  const ideas = [
    { emoji: "🍓", title: "Berry breakfast", detail: "Yogurt, oats & berries" },
    { emoji: "🥕", title: "Rainbow crunch", detail: "Carrot, cucumber & hummus" },
    { emoji: "🍎", title: "Apple snack", detail: "Apple slices & a cheesy smile" },
  ];
  card.innerHTML = `
    <div class="dashboard">
      <div class="dashboard-heading">
        <div>
          <div class="step-kicker">YOUR HAPPY FOOD ADVENTURE</div>
          <h2>You're all set, superstar! <span aria-hidden="true">✨</span></h2>
          <p>Small, yummy discoveries make a happy day.</p>
        </div>
        <button type="button" class="change-choices" id="edit-choices">Edit choices</button>
      </div>
      <div class="quest-card">
        <span class="quest-icon" aria-hidden="true">🌈</span>
        <div><strong>Today's tiny mission</strong><p>Can you spot three different colors on your plate? Every color is a fun new discovery.</p></div>
      </div>
      <section class="checkin-card" id="routine-checkin" aria-labelledby="checkin-title">
        <div class="checkin-heading">
          <span class="checkin-emoji" aria-hidden="true">🌼</span>
          <div>
            <h3 id="checkin-title">A little daily check-in <span>(optional)</span></h3>
            <p>How's your day going? There are no right or wrong answers.</p>
          </div>
        </div>
        <div id="checkin-content">
          <form id="routine-checkin-form">
            ${routineQuestionPages.map((questions, pageIndex) => `
              <div class="routine-question-page" data-routine-page="${pageIndex}"${pageIndex === 0 ? "" : " hidden"}>
                <p class="routine-page-range">Questions ${routinePageSizes
                  .slice(0, pageIndex)
                  .reduce((total, size) => total + size, 1)}–${routinePageSizes
                    .slice(0, pageIndex + 1)
                    .reduce((total, size) => total + size, 0)} of ${routineQuestions.length}</p>
                <div class="routine-questions">
                  ${questions.map((question) => `
                    <fieldset class="routine-question">
                      <legend>${question.prompt}</legend>
                      <div class="routine-options">
                        ${[
                          { value: "yes", label: "Yes" },
                          { value: "a-little", label: "A little" },
                          { value: "not-yet", label: "Not yet" },
                        ].map((option) => `
                          <label class="routine-option">
                            <input type="radio" name="${question.id}" value="${option.value}" ${
                              todaysCheckin?.answers?.[question.id] === option.value ? "checked" : ""
                            } />
                            <span>${option.label}</span>
                          </label>
                        `).join("")}
                      </div>
                    </fieldset>
                  `).join("")}
                </div>
              </div>
            `).join("")}
            <section class="routine-question-page fruit-recipes-page" data-routine-page="${routineQuestionPages.length}" hidden aria-label="Fruit recipes">
              <p class="routine-page-range">Fruit ideas</p>
              <div class="fruit-recipes">
                ${fruitRecipes.map((recipe) => `
                  <article class="fruit-recipe">
                    <h4>${recipe.title}</h4>
                    <p>${recipe.description}</p>
                    ${recipe.warning ? `<p class="fruit-recipe-warning"><strong>Adult supervision required:</strong> ${recipe.warning}</p>` : ""}
                    <h5>Ingredients</h5>
                    <ul>${recipe.ingredients.map((ingredient) => `<li>${ingredient}</li>`).join("")}</ul>
                    <h5>Steps</h5>
                    <ol>${recipe.steps.map((step) => `<li>${step}</li>`).join("")}</ol>
                    ${recipe.cleanup ? `<p class="fruit-recipe-cleanup"><strong>Safe cleanup:</strong> ${recipe.cleanup}</p>` : ""}
                  </article>
                `).join("")}
              </div>
            </section>
            <div class="routine-page-actions">
              <button type="button" class="routine-page-button" id="routine-page-back" hidden>← Back</button>
              <span class="routine-page-count" id="routine-page-count">Slide 1 of ${routineQuestionPages.length + 1}</span>
              <button type="button" class="routine-page-button" id="routine-page-next">Next →</button>
              <button type="submit" class="checkin-save" id="routine-page-save" hidden>${todaysCheckin ? "Update answers" : "Save check-in"}</button>
            </div>
            <button type="button" class="checkin-skip" id="skip-checkin">Skip for today</button>
            <p class="checkin-status" id="checkin-status" role="status" aria-live="polite">${
              todaysCheckin ? "You've checked in today. You can update your answers if you'd like." : ""
            }</p>
          </form>
          <section class="routine-tips" id="routine-tips" aria-live="polite" hidden>
            <h4>Tips based on your answers</h4>
            <ul id="routine-tip-list"></ul>
          </section>
          <button type="button" class="past-days-toggle" id="past-days-toggle" aria-expanded="false" aria-controls="past-days-panel">
            See my past healthy days
          </button>
          <section class="past-days-panel" id="past-days-panel" aria-label="Past healthy days" hidden>
            <p>Your saved check-ins stay on this device.</p>
            <div id="past-days-list"></div>
          </section>
        </div>
      </section>
      <div class="idea-heading">Pick a happy bite to explore</div>
      <div class="idea-grid">
        ${ideas.map((idea, index) => `
          <button type="button" class="idea-card" data-idea="${index}" aria-pressed="false">
            <span class="idea-emoji" aria-hidden="true">${idea.emoji}</span>
            <strong>${idea.title}</strong>
            <small>${idea.detail}</small>
          </button>
        `).join("")}
      </div>
      <p class="dashboard-status" id="dashboard-status" role="status" aria-live="polite"></p>
      ${saveError ? '<p class="save-warning" role="alert">Your choices could not be saved on this device, so they may reset when you close this page.</p>' : ""}
      <p class="dashboard-note">These are just ideas—there's no right or wrong way to eat. Try new foods with a grown-up.</p>
    </div>
  `;
  document.querySelector("#edit-choices").addEventListener("click", () => {
    const url = new URL(window.location.href);
    url.searchParams.set("edit", "1");
    window.location.assign(url);
  });
  const checkinForm = document.querySelector("#routine-checkin-form");
  if (checkinForm) {
    const routinePages = [...checkinForm.querySelectorAll(".routine-question-page")];
    const pageBackButton = document.querySelector("#routine-page-back");
    const pageNextButton = document.querySelector("#routine-page-next");
    const pageSaveButton = document.querySelector("#routine-page-save");
    const pageCount = document.querySelector("#routine-page-count");
    let activeRoutinePage = 0;
    const showRoutinePage = (pageIndex) => {
      activeRoutinePage = pageIndex;
      routinePages.forEach((page, index) => {
        page.hidden = index !== activeRoutinePage;
      });
      pageBackButton.hidden = activeRoutinePage === 0;
      pageNextButton.hidden = activeRoutinePage === routinePages.length - 1;
      pageSaveButton.hidden = activeRoutinePage !== routinePages.length - 1;
      pageCount.textContent = `Slide ${activeRoutinePage + 1} of ${routinePages.length}`;
    };
    pageBackButton.addEventListener("click", () => showRoutinePage(activeRoutinePage - 1));
    pageNextButton.addEventListener("click", () => showRoutinePage(activeRoutinePage + 1));
    updateRoutineTips(todaysCheckin?.answers || {});
    checkinForm.addEventListener("change", () => {
      const answers = Object.fromEntries(
        [...checkinForm.querySelectorAll('input[type="radio"]:checked')].map((input) => [
          input.name,
          input.value,
        ]),
      );
      updateRoutineTips(answers);
    });
    checkinForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const answers = Object.fromEntries(
        [...checkinForm.querySelectorAll('input[type="radio"]:checked')].map((input) => [
          input.name,
          input.value,
        ]),
      );
      const status = document.querySelector("#checkin-status");
      if (Object.keys(answers).length === 0) {
        status.textContent = "Choose an answer, or skip for today.";
        return;
      }

      updateRoutineTips(answers);
      try {
        const date = getTodayKey();
        const history = getCheckinHistory().filter((checkin) => checkin.date !== date);
        history.push({ date, answers });
        history.sort((first, second) => first.date.localeCompare(second.date));
        localStorage.setItem(
          checkinHistoryKey,
          JSON.stringify(history),
        );
        status.textContent = "Thanks for checking in today! You can update your answers anytime. 💚";
        checkinForm.querySelector(".checkin-save").textContent = "Update answers";
      } catch (error) {
        console.error("Could not save today's Health Matters check-in:", error);
        status.textContent = "We couldn't save this check-in on your device. You can still keep exploring!";
      }
    });
    document.querySelector("#skip-checkin").addEventListener("click", () => {
      document.querySelector("#routine-checkin").hidden = true;
    });
  }
  const pastDaysToggle = document.querySelector("#past-days-toggle");
  const pastDaysPanel = document.querySelector("#past-days-panel");
  pastDaysToggle.addEventListener("click", () => {
    pastDaysPanel.hidden = !pastDaysPanel.hidden;
    pastDaysToggle.setAttribute("aria-expanded", String(!pastDaysPanel.hidden));
    pastDaysToggle.textContent = pastDaysPanel.hidden
      ? "See my past healthy days"
      : "Hide my past healthy days";
    if (!pastDaysPanel.hidden) {
      renderPastCheckins(document.querySelector("#past-days-list"), getCheckinHistory());
    }
  });
  document.querySelectorAll(".idea-card").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".idea-card").forEach((idea) => {
        idea.setAttribute("aria-pressed", String(idea === button));
      });
      document.querySelector("#dashboard-status").textContent =
        `Lovely choice! ${ideas[Number(button.dataset.idea)].title} is ready to explore.`;
    });
  });
}

function loadSavedProfile() {
  try {
    const saved = localStorage.getItem("health-matters-profile");
    if (!saved) return;
    const profile = JSON.parse(saved);
    if (profile?.age && Array.isArray(profile.interests)) {
      if (new URLSearchParams(window.location.search).get("edit") === "1") {
        window.history.replaceState(null, "", `${window.location.pathname}${window.location.hash}`);
      }
      startEditing(profile);
    }
  } catch (error) {
    console.error("Could not load Health Matters preferences:", error);
  }
}

loadSavedProfile();
