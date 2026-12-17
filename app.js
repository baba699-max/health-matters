const form = document.querySelector("#onboarding-form");
const steps = [...document.querySelectorAll(".form-step")];
const ageInput = document.querySelector("#age-value");
const genderInput = document.querySelector("#gender-value");
const continueButton = document.querySelector("#continue-button");
const continueLabel = document.querySelector("#continue-label");
const backButton = document.querySelector("#back-button");
const message = document.querySelector("#form-message");
const stepNumber = document.querySelector("#step-number");
const progressFill = document.querySelector("#progress-fill");
const stepKicker = document.querySelector("#step-kicker");
const cardHeading = document.querySelector("#step-title");
let currentStep = 1;

const accents = {
  blue: { color: "#4c8fce", soft: "#edf6ff" },
  cherry: { color: "#d94359", soft: "#fff0f1" },
  pink: { color: "#e95d72", soft: "#fff0f1" },
};

function setTheme(value) {
  const accent = accents[value] || accents.pink;
  document.documentElement.style.setProperty("--accent", accent.color);
  document.documentElement.style.setProperty("--accent-soft", accent.soft);
  document.querySelector('meta[name="theme-color"]').content = "#e7f2dc";
}

function showStep(step) {
  currentStep = step;
  steps.forEach((element) => {
    const active = Number(element.dataset.step) === step;
    element.hidden = !active;
    element.classList.toggle("is-active", active);
  });
  stepNumber.textContent = String(step);
  progressFill.style.width = step === 1 ? "50%" : "100%";
  stepKicker.textContent = step === 1 ? "FIRST, A LITTLE ABOUT YOU" : "YOUR HAPPY FOOD ADVENTURE";
  cardHeading.textContent = step === 1 ? "Let's make this yours!" : "Pick what makes you smile!";
  backButton.hidden = step === 1;
  continueLabel.textContent = step === 1 ? "Let's go!" : "Make it mine!";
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
    const theme = { boy: "blue", girl: "cherry", any: "pink" }[button.dataset.gender];
    setTheme(theme);
  });
});

continueButton.addEventListener("click", () => {
  if (currentStep === 1) {
    if (!ageInput.value) {
      message.textContent = "Choose an age group to get started.";
      document.querySelector(".age-options").scrollIntoView({ block: "nearest", behavior: "smooth" });
      return;
    }
    showStep(2);
    return;
  }

  const interests = [...form.querySelectorAll('input[name="interest"]:checked')].map(
    (input) => input.value,
  );
  const profile = {
    age: ageInput.value,
    theme: { boy: "blue", girl: "cherry", any: "pink" }[genderInput.value] || "pink",
    interests,
  };
  let saveError = false;
  try {
    localStorage.setItem("health-matters-profile", JSON.stringify(profile));
  } catch (error) {
    saveError = true;
    console.error("Could not save Health Matters preferences:", error);
  }
  showWelcome(profile, saveError);
});

backButton.addEventListener("click", () => showStep(1));

function showWelcome(profile, saveError = false) {
  const card = document.querySelector(".onboarding-card");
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
  document.querySelector("#edit-choices").addEventListener("click", () => window.location.reload());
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
      setTheme(profile.theme);
      showWelcome(profile);
    }
  } catch (error) {
    console.error("Could not load Health Matters preferences:", error);
  }
}

loadSavedProfile();
