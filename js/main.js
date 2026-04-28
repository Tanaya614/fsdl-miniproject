/* ============================================
   RogCheck - main.js
   Covers: Variables, Operators, Conditions,
   Loops, Functions, Events, Classes & Objects,
   Error Handling, Validations, Arrays,
   String methods, Date
   ============================================ */

"use strict";

// ========== VARIABLES ==========
// var, let, const
const APP_NAME = "RogCheck";
const VERSION = "1.0.0";
let currentPage = window.location.pathname;

// ========== ARRAYS ==========
const symptoms = [
  { id: "fever",        label: "🌡️ Fever",           weight: 2 },
  { id: "headache",     label: "🤕 Headache",         weight: 1 },
  { id: "bodyache",     label: "💪 Body Ache",        weight: 1 },
  { id: "cough",        label: "😮‍💨 Cough",           weight: 1 },
  { id: "cold",         label: "🤧 Cold / Runny Nose",weight: 1 },
  { id: "sore_throat",  label: "🗣️ Sore Throat",      weight: 1 },
  { id: "vomiting",     label: "🤢 Vomiting",         weight: 2 },
  { id: "diarrhea",     label: "🚽 Diarrhea",         weight: 2 },
  { id: "rash",         label: "🔴 Skin Rash",        weight: 2 },
  { id: "fatigue",      label: "😴 Fatigue / Weakness",weight: 1 },
  { id: "chest_pain",   label: "💔 Chest Pain",       weight: 4 },
  { id: "breathless",   label: "😤 Breathlessness",   weight: 4 },
  { id: "abdominal",    label: "🫃 Abdominal Pain",   weight: 2 },
  { id: "joint_pain",   label: "🦴 Joint Pain",       weight: 2 },
  { id: "eye_pain",     label: "👁️ Eye Pain / Redness",weight: 1 },
  { id: "dizziness",    label: "😵 Dizziness",        weight: 2 },
  { id: "loss_appetite",label: "🍽️ Loss of Appetite", weight: 1 },
  { id: "jaundice",     label: "🟡 Yellowish Skin",   weight: 3 },
  { id: "bleeding",     label: "🩸 Bleeding / Bruising",weight: 4 },
  { id: "confusion",    label: "😵‍💫 Confusion",       weight: 4 }
];

const emergencySymptoms = ["chest_pain", "breathless", "confusion", "bleeding"];

const diseaseMap = {
  dengue:     { symptoms: ["fever","headache","rash","joint_pain","eye_pain","bleeding"], label: "Dengue", icon: "🦟" },
  typhoid:    { symptoms: ["fever","headache","abdominal","diarrhea","loss_appetite","fatigue"], label: "Typhoid", icon: "🦠" },
  malaria:    { symptoms: ["fever","bodyache","headache","vomiting","fatigue","dizziness"], label: "Malaria", icon: "🩸" },
  viral:      { symptoms: ["fever","cold","cough","sore_throat","bodyache","fatigue"], label: "Viral Fever", icon: "🌡️" },
  heatstroke: { symptoms: ["fever","dizziness","vomiting","confusion","fatigue"], label: "Heat Stroke", icon: "☀️" },
  gastro:     { symptoms: ["vomiting","diarrhea","abdominal","fatigue","loss_appetite"], label: "Gastroenteritis", icon: "🤢" }
};

// ========== CLASSES ==========
class SymptomChecker {
  // Class constructor
  constructor() {
    this.selectedSymptoms = [];
    this.severity = "";
    this.duration = "";
    this.age = "";
    this.currentStep = 1;
    this.totalSteps = 3;
  }

  // Method: add symptom
  addSymptom(id) {
    // Conditions + Array method: includes
    if (!this.selectedSymptoms.includes(id)) {
      this.selectedSymptoms.push(id);
    }
  }

  // Method: remove symptom
  removeSymptom(id) {
    // Array method: filter
    this.selectedSymptoms = this.selectedSymptoms.filter(s => s !== id);
  }

  // Method: toggle symptom
  toggleSymptom(id) {
    if (this.selectedSymptoms.includes(id)) {
      this.removeSymptom(id);
    } else {
      this.addSymptom(id);
    }
  }

  // Method: check for emergency symptoms
  hasEmergency() {
    // Array method: some
    return emergencySymptoms.some(s => this.selectedSymptoms.includes(s));
  }

  // Method: calculate score using operators
  calculateScore() {
    let score = 0;
    // Loop: for...of
    for (const sid of this.selectedSymptoms) {
      const symptom = symptoms.find(s => s.id === sid);
      if (symptom) {
        score += symptom.weight; // += operator
      }
    }

    // Severity multiplier — conditions
    if (this.severity === "severe") score *= 2;
    else if (this.severity === "moderate") score *= 1.5;

    // Duration multiplier
    if (this.duration === "more3") score += 3;
    else if (this.duration === "1to3") score += 1;

    return Math.round(score); // Math object
  }

  // Method: get verdict
  getVerdict() {
    if (this.hasEmergency()) {
      return { level: "emergency", label: "Go to Emergency", icon: "🚨",
               color: "result-emergency", action: "Go to the nearest hospital emergency immediately. Do not wait.",
               doctor: "Emergency Department" };
    }

    const score = this.calculateScore();

    // Conditions
    if (score >= 12) {
      return { level: "emergency", label: "Go to Emergency", icon: "🚨",
               color: "result-emergency", action: "Multiple serious symptoms. Go to emergency now.",
               doctor: "Emergency Department" };
    } else if (score >= 7) {
      return { level: "doctor", label: "See a Doctor", icon: "🏥",
               color: "result-doctor", action: "Book an appointment within the next 24 hours.",
               doctor: this.suggestDoctor() };
    } else if (score >= 4) {
      return { level: "monitor", label: "Monitor for 48-72 hrs", icon: "👀",
               color: "result-monitor", action: "Rest and monitor. If symptoms worsen, see a doctor.",
               doctor: "General Physician if worsens" };
    } else {
      return { level: "home", label: "Home Remedy", icon: "🏠",
               color: "result-home", action: "Rest, stay hydrated, and take OTC medicine if needed.",
               doctor: "Not required" };
    }
  }

  // Method: suggest doctor type based on symptoms
  suggestDoctor() {
    // String comparisons + conditions
    if (this.selectedSymptoms.includes("chest_pain") || this.selectedSymptoms.includes("breathless")) {
      return "Cardiologist / Emergency";
    } else if (this.selectedSymptoms.includes("rash") || this.selectedSymptoms.includes("jaundice")) {
      return "Dermatologist / General Physician";
    } else if (this.selectedSymptoms.includes("abdominal") || this.selectedSymptoms.includes("vomiting")) {
      return "Gastroenterologist / General Physician";
    } else if (this.selectedSymptoms.includes("sore_throat") || this.selectedSymptoms.includes("cold")) {
      return "ENT Specialist / General Physician";
    }
    return "General Physician";
  }

  // Method: guess possible diseases
  guessDiseases() {
    const matches = [];
    // Loop: for...in
    for (const disease in diseaseMap) {
      const d = diseaseMap[disease];
      // Array method: filter
      const matched = d.symptoms.filter(s => this.selectedSymptoms.includes(s));
      // Operator: comparison
      if (matched.length >= 3) {
        matches.push({
          ...d,
          matchCount: matched.length,
          // String template literal
          matchPercent: `${Math.round((matched.length / d.symptoms.length) * 100)}%`
        });
      }
    }
    // Array method: sort
    return matches.sort((a, b) => b.matchCount - a.matchCount).slice(0, 3);
  }

  // Method: reset
  reset() {
    this.selectedSymptoms = [];
    this.severity = "";
    this.duration = "";
    this.age = "";
    this.currentStep = 1;
  }

  // Method: validate step
  validateStep(step) {
    // Error handling: try-catch
    try {
      if (step === 1 && this.selectedSymptoms.length === 0) {
        throw new Error("Please select at least one symptom.");
      }
      if (step === 2 && !this.severity) {
        throw new Error("Please select severity level.");
      }
      if (step === 2 && !this.duration) {
        throw new Error("Please select symptom duration.");
      }
      return { valid: true, message: "" };
    } catch (err) {
      return { valid: false, message: err.message };
    }
  }
}

// ========== OBJECTS ==========
const HomeRemedies = {
  fever:       "Take paracetamol (500mg), drink fluids, rest. Sponge with lukewarm water.",
  headache:    "Rest in a quiet dark room. Apply cold compress. Stay hydrated.",
  cough:       "Honey + warm water, steam inhalation, avoid cold drinks.",
  cold:        "Steam inhalation, saline nasal drops, warm soup/kadha.",
  sore_throat: "Gargle with warm salt water 3x daily. Honey + ginger tea.",
  vomiting:    "Sip ORS/coconut water. Avoid solid food for 2-4 hours. Rest.",
  diarrhea:    "ORS every 30 mins. Avoid spicy food. Rice, curd, banana diet.",
  fatigue:     "Rest. Eat iron-rich foods. Check if vitamin D/B12 deficient.",
  bodyache:    "Rest. Warm compress. Paracetamol if severe. Stay hydrated."
};

// ========== DATE ==========
function getCurrentDate() {
  const now = new Date();
  // Date methods
  const day = now.getDate();
  const month = now.toLocaleString("en-IN", { month: "long" }); // String method
  const year = now.getFullYear();
  const hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0"); // String method: padStart
  const ampm = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 || 12;
  return `${day} ${month} ${year}, ${hour12}:${minutes} ${ampm}`;
}

// ========== FUNCTIONS ==========
// Function: show toast notification
function showToast(message, type = "info") {
  // String method: includes
  const colors = { info: "#17a2b8", error: "#dc3545", success: "#28a745", warning: "#f0a44a" };
  const toast = document.createElement("div");
  toast.style.cssText = `
    position:fixed;bottom:24px;right:24px;padding:12px 20px;
    background:${colors[type] || colors.info};color:#fff;
    border-radius:10px;font-size:0.9rem;font-weight:600;
    z-index:9999;box-shadow:0 4px 20px rgba(0,0,0,0.2);
    animation:fadeInUp 0.3s ease;
  `;
  toast.textContent = message;
  document.body.appendChild(toast);
  // setTimeout — async function
  setTimeout(() => toast.remove(), 3000);
}

// Function: set footer year using Date
function setFooterYear() {
  const el = document.getElementById("footer-year");
  if (el) el.textContent = new Date().getFullYear();
}

// Function: format number to Indian locale
function formatIndian(num) {
  return num.toLocaleString("en-IN"); // String/Number method
}

// ========== CHECKER PAGE LOGIC ==========
let checker = null; // Global instance

function initChecker() {
  const checkerPage = document.getElementById("checker-form");
  if (!checkerPage) return;

  checker = new SymptomChecker();

  // Render symptom buttons using loop
  const grid = document.getElementById("symptom-grid");
  if (grid) {
    // Array method: forEach
    symptoms.forEach(s => {
      const btn = document.createElement("button");
      btn.className = "symptom-btn";
      btn.dataset.id = s.id;
      btn.textContent = s.label;
      // Event listener
      btn.addEventListener("click", function () {
        checker.toggleSymptom(s.id);
        this.classList.toggle("selected");
        updateSelectedCount();
      });
      grid.appendChild(btn);
    });
  }

  // Severity buttons — Event delegation
  document.querySelectorAll(".severity-btn").forEach(btn => {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".severity-btn").forEach(b => b.classList.remove("selected"));
      this.classList.add("selected");
      checker.severity = this.dataset.value;
    });
  });

  // Duration select — Event listener
  const durationSel = document.getElementById("duration-select");
  if (durationSel) {
    durationSel.addEventListener("change", function () {
      checker.duration = this.value;
    });
  }

  // Age input
  const ageInput = document.getElementById("age-input");
  if (ageInput) {
    ageInput.addEventListener("input", function () {
      checker.age = this.value;
    });
  }
}

function updateSelectedCount() {
  const el = document.getElementById("selected-count");
  if (el) {
    const count = checker.selectedSymptoms.length;
    // Ternary operator
    el.textContent = count > 0 ? `${count} symptom${count > 1 ? "s" : ""} selected` : "No symptoms selected";
  }
}

function nextStep(toStep) {
  const validation = checker.validateStep(checker.currentStep);
  if (!validation.valid) {
    showToast(validation.message, "error");
    return;
  }

  // Hide current, show next
  document.querySelectorAll(".checker-step").forEach(s => s.classList.remove("active"));
  const next = document.getElementById(`step-${toStep}`);
  if (next) next.classList.add("active");

  checker.currentStep = toStep;
  updateStepDots(toStep);

  // If step 3 — show results
  if (toStep === 3) showResults();
}

function prevStep(toStep) {
  document.querySelectorAll(".checker-step").forEach(s => s.classList.remove("active"));
  const prev = document.getElementById(`step-${toStep}`);
  if (prev) prev.classList.add("active");
  checker.currentStep = toStep;
  updateStepDots(toStep);
}

function updateStepDots(step) {
  document.querySelectorAll(".step-dot").forEach((dot, i) => {
    dot.classList.toggle("active", i + 1 === step);
  });
}

function showResults() {
  const verdict = checker.getVerdict();
  const diseases = checker.guessDiseases();

  // Result card
  const resultCard = document.getElementById("result-card");
  if (resultCard) {
    resultCard.className = `result-card ${verdict.color}`;
    resultCard.innerHTML = `
      <div class="result-icon">${verdict.icon}</div>
      <div class="result-title">${verdict.label}</div>
      <div class="result-subtitle">${verdict.action}</div>
    `;
  }

  // Doctor suggestion
  const doctorEl = document.getElementById("doctor-type");
  if (doctorEl) {
    doctorEl.textContent = verdict.doctor;
  }

  // Possible diseases
  const diseaseEl = document.getElementById("possible-diseases");
  if (diseaseEl) {
    if (diseases.length > 0) {
      diseaseEl.innerHTML = diseases.map(d => `
        <div class="disease-match-row">
          <span>${d.icon} ${d.label}</span>
          <span class="match-pct">${d.matchPercent} match</span>
        </div>
      `).join("");
    } else {
      diseaseEl.innerHTML = "<p class='text-muted'>No specific pattern matched. Could be a general viral infection.</p>";
    }
  }

  // Home remedies
  const remedyEl = document.getElementById("home-remedies");
  if (remedyEl) {
    const relevantRemedies = checker.selectedSymptoms
      .filter(s => HomeRemedies[s]) // Array filter
      .map(s => `<li><strong>${symptoms.find(x => x.id === s)?.label || s}:</strong> ${HomeRemedies[s]}</li>`) // Array map
      .join("");
    remedyEl.innerHTML = relevantRemedies || "<li>Rest, stay hydrated, eat light food.</li>";
  }

  // Timestamp using Date
  const tsEl = document.getElementById("result-timestamp");
  if (tsEl) tsEl.textContent = `Checked on: ${getCurrentDate()}`;
}

function resetChecker() {
  if (checker) checker.reset();
  document.querySelectorAll(".symptom-btn").forEach(b => b.classList.remove("selected"));
  document.querySelectorAll(".severity-btn").forEach(b => b.classList.remove("selected"));
  const dur = document.getElementById("duration-select");
  if (dur) dur.value = "";
  updateSelectedCount();
  prevStep(1);
}

// ========== CONTACT FORM VALIDATION ==========
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Error handling: try-catch
    try {
      const name = document.getElementById("contact-name").value.trim();
      const email = document.getElementById("contact-email").value.trim();
      const message = document.getElementById("contact-message").value.trim();

      // Validations
      if (name.length < 2) throw new Error("Name must be at least 2 characters.");
      // String method: includes, regex test
      if (!email.includes("@") || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new Error("Please enter a valid email address.");
      }
      if (message.length < 10) throw new Error("Message must be at least 10 characters.");

      showToast("Message sent successfully! We'll get back to you.", "success");
      form.reset();

    } catch (err) {
      showToast(err.message, "error");
    }
  });
}

// ========== EVENTS ==========
// DOMContentLoaded event
document.addEventListener("DOMContentLoaded", function () {
  setFooterYear();
  initChecker();
  initContactForm();

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Navbar scroll effect — Event listener
  const nav = document.getElementById("mainNav");
  if (nav) {
    window.addEventListener("scroll", function () {
      // Condition + operators
      if (window.scrollY > 50) {
        nav.style.boxShadow = "0 2px 20px rgba(0,0,0,0.08)";
      } else {
        nav.style.boxShadow = "none";
      }
    });
  }

  // Pre-fill from URL param
  const params = new URLSearchParams(window.location.search);
  const catParam = params.get("cat");
  if (catParam && checker) {
    const matching = symptoms.filter(s => s.id === catParam);
    matching.forEach(s => {
      checker.addSymptom(s.id);
      const btn = document.querySelector(`[data-id="${s.id}"]`);
      if (btn) btn.classList.add("selected");
    });
    updateSelectedCount();
  }
});
