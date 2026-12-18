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
  { id: "food", prompt: "Have you had a meal or snack today?" },
  { id: "water", prompt: "Have you had some water today?" },
  { id: "play", prompt: "Did you get a chance to move or play?" },
  { id: "colorful", prompt: "Did you enjoy a colorful food today?" },
  { id: "fruit-veg", prompt: "Did you enjoy a fruit or veggie today?" },
  { id: "breakfast", prompt: "Did you have breakfast today?" },
  { id: "rest", prompt: "Did you get a little time to rest today?" },
  { id: "food-fun", prompt: "Did you help choose or make a food today?" },
  { id: "hand-wash", prompt: "Did you wash your hands before eating today?" },
  { id: "new-flavor", prompt: "Did you try a new flavor or texture today?" },
  { id: "slow-meal", prompt: "Did you take your time to enjoy a meal or snack?" },
  { id: "body-cues", prompt: "Did you listen to your body when it felt hungry or full?" },
  { id: "shared-food", prompt: "Did you share a meal or snack with someone today?" },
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

function getTodaysCheckin() {
  try {
    const saved = localStorage.getItem("health-matters-daily-checkin");
    if (!saved) return null;
    const checkin = JSON.parse(saved);
    return checkin?.date === getTodayKey() ? checkin : null;
  } catch (error) {
    console.error("Could not load today's Health Matters check-in:", error);
    return null;
  }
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
            <div class="routine-questions">
              ${routineQuestions.map((question) => `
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
            <div class="checkin-actions">
              <button type="submit" class="checkin-save">${todaysCheckin ? "Update answers" : "Save check-in"}</button>
              <button type="button" class="checkin-skip" id="skip-checkin">Skip for today</button>
            </div>
            <p class="checkin-status" id="checkin-status" role="status" aria-live="polite">${
              todaysCheckin ? "You've checked in today. You can update your answers if you'd like." : ""
            }</p>
          </form>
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

      try {
        localStorage.setItem(
          "health-matters-daily-checkin",
          JSON.stringify({ date: getTodayKey(), answers }),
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
