"use strict";

/* ---------- Config ---------- */
// Hardcoded credentials for the lab (Q1).
const CREDENTIALS = { cnic: "12345-1234567-1", password: "Admin@123" };
const MIN_DOB = "1950-10-01";
const NAME_PATTERN = /^[A-Za-z][A-Za-z\s'’-]*$/;

/* ---------- Helpers ---------- */
const $ = (id) => document.getElementById(id);

// Local date as YYYY-MM-DD (toISOString would shift the date by timezone).
function todayLocal() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function setError(input, message) {
  const el = $(`${input.id}-error`);
  el.textContent = message || "";
  if (message) input.setAttribute("aria-invalid", "true");
  else input.removeAttribute("aria-invalid");
  return !message;
}

function showInfo(message) {
  $("info-message").textContent = message;
  $("info-dialog").showModal();
}

/* ---------- Tabs ---------- */
const tabs = [...document.querySelectorAll(".tab")];

function selectTab(tab) {
  tabs.forEach((t) => {
    const active = t === tab;
    t.setAttribute("aria-selected", active);
    t.tabIndex = active ? 0 : -1;
    $(t.getAttribute("aria-controls")).hidden = !active;
  });
}

tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = tabs[(i + step + tabs.length) % tabs.length];
    selectTab(next);
    next.focus();
  });
});

/* ---------- Q1: Login ---------- */
const loginForm = $("login-form");
const cnicInput = $("cnic");
const passwordInput = $("password");
const loginAlert = $("login-alert");

// Format CNIC as 12345-1234567-1 while typing.
cnicInput.addEventListener("input", () => {
  const d = cnicInput.value.replace(/\D/g, "").slice(0, 13);
  cnicInput.value = [d.slice(0, 5), d.slice(5, 12), d.slice(12)].filter(Boolean).join("-");
  setError(cnicInput, "");
  loginAlert.hidden = true;
});

passwordInput.addEventListener("input", () => {
  setError(passwordInput, "");
  loginAlert.hidden = true;
});

$("toggle-password").addEventListener("click", (e) => {
  const btn = e.currentTarget;
  const show = passwordInput.type === "password";
  passwordInput.type = show ? "text" : "password";
  btn.textContent = show ? "Hide" : "Show";
  btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
  btn.setAttribute("aria-pressed", show);
});

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  loginAlert.hidden = true;

  const cnic = cnicInput.value.trim();
  const password = passwordInput.value;

  const cnicOk = setError(
    cnicInput,
    !cnic ? "Enter your CNIC."
      : cnic.replace(/\D/g, "").length !== 13 ? "A CNIC has 13 digits, like 12345-1234567-1."
      : ""
  );
  const passOk = setError(passwordInput, password ? "" : "Enter your password.");

  if (!cnicOk || !passOk) {
    (cnicOk ? passwordInput : cnicInput).focus();
    return;
  }

  if (cnic === CREDENTIALS.cnic && password === CREDENTIALS.password) {
    loginForm.reset();
    showInfo("Login successful. Welcome back!");
  } else {
    loginAlert.textContent = "The CNIC or password is incorrect. Check both and try again.";
    loginAlert.hidden = false;
    passwordInput.select();
  }
});

/* ---------- Q2: Registration ---------- */
const regForm = $("register-form");
const firstName = $("first-name");
const lastName = $("last-name");
const dob = $("dob");

function initDob() {
  const today = todayLocal();
  dob.min = MIN_DOB;
  dob.max = today;
  dob.value = today; // default: current date
}

function validateName(input, label) {
  const v = input.value.trim();
  if (!v) return setError(input, `Enter your ${label}.`);
  if (!NAME_PATTERN.test(v)) return setError(input, `${label[0].toUpperCase() + label.slice(1)} can only contain letters, spaces, hyphens and apostrophes.`);
  return setError(input, "");
}

function validateDob() {
  const v = dob.value;
  if (!v) return setError(dob, "Choose your date of birth.");
  if (v < MIN_DOB) return setError(dob, "Date of birth can't be earlier than 1 October 1950.");
  if (v > todayLocal()) return setError(dob, "Date of birth can't be in the future.");
  return setError(dob, "");
}

firstName.addEventListener("input", () => setError(firstName, ""));
lastName.addEventListener("input", () => setError(lastName, ""));
dob.addEventListener("change", validateDob);

regForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const results = [validateName(firstName, "first name"), validateName(lastName, "last name"), validateDob()];
  if (results.includes(false)) {
    [firstName, lastName, dob].find((el) => el.hasAttribute("aria-invalid")).focus();
    return;
  }
  showInfo(`Welcome ${firstName.value.trim()} ${lastName.value.trim()}`);
});

// Reset restores defaults (Male selected, DOB = today) and clears errors.
regForm.addEventListener("reset", () => {
  [firstName, lastName, dob].forEach((el) => setError(el, ""));
  setTimeout(initDob);
});

initDob();
