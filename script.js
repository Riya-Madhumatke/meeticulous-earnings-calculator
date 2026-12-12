/* ==========================================================
   Meeticulous Earnings Calculator
   Approximate calculation based on published plan rates.
   Typical platform comparison uses an assumed 12% fee.
   ========================================================== */


/* ---------- Plan Rates ---------- */

const RATES = {
  starter: {
    appointment: 0.09,
    goods: 0.12
  },

  pro: {
    appointment: 0.0,
    goods: 0.06,
    yearlyFee: 1199
  },

  // Assumed illustrative comparison, not a verified market average.
  typicalPlatform: 0.12
};


/* ---------- Input Configuration ---------- */

const FIELDS = {

  price: {
    range: "price-range",
    num: "price-num",
    error: "price-error",
    min: 500,
    max: 50000,
    step: 100,
    message: "Price ₹500 se ₹50,000 ke beech honi chahiye. ₹100 ke increments use karein."
  },

  sessions: {
    range: "sessions-range",
    num: "sessions-num",
    error: "sessions-error",
    min: 1,
    max: 550,
    step: 1,
    message: "Sessions 1 se 550 ke beech whole number mein honi chahiye."
  },

  sales: {
    range: "sales-range",
    num: "sales-num",
    error: "sales-error",
    min: 0,
    max: 200000,
    step: 500,
    message: "Monthly sales ₹0 se ₹2,00,000 ke beech ₹500 ke increments mein honi chahiye."
  }

};


/* ---------- State ---------- */

const state = {
  period: "yearly"
};

let lastValid = {
  price: 5000,
  sessions: 12,
  sales: 0
};


/* ---------- Helper Functions ---------- */

const $ = (id) => document.getElementById(id);


const formatINR = (value) => {

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(Math.round(value));

};


/* ---------- Calculation ---------- */

function calculateYearly({ price, sessions, sales }) {

  // Annual appointment revenue
  const appointmentsYearly = price * sessions * 12;

  // Annual product revenue
  const goodsYearly = sales * 12;


  // Starter Plan
  const starter =
    appointmentsYearly * (1 - RATES.starter.appointment) +
    goodsYearly * (1 - RATES.starter.goods);


  // Pro Plan
  const pro =
    appointmentsYearly * (1 - RATES.pro.appointment) +
    goodsYearly * (1 - RATES.pro.goods) -
    RATES.pro.yearlyFee;


  // Typical Platform (Assumed 12%)
  const typical =
    (appointmentsYearly + goodsYearly) *
    (1 - RATES.typicalPlatform);


  return {
    starter,
    pro,
    typical
  };

}


/* ---------- Input Validation ---------- */

function readField(key) {

  const config = FIELDS[key];

  const raw = $(config.num).value.trim();

  const value = Number(raw);

  const valid =
    raw !== "" &&
    Number.isFinite(value) &&
    value >= config.min &&
    value <= config.max &&
    Number.isInteger((value - config.min) / config.step);

  return {
    valid,
    value
  };

}


/* ---------- Error Handling ---------- */

function setFieldError(key, message) {

  const config = FIELDS[key];

  const errorEl = $(config.error);

  const wrapper = $(config.num).closest(".field");


  if (message) {

    errorEl.textContent = message;

    errorEl.hidden = false;

    wrapper.classList.add("is-invalid");

    $(config.num).setAttribute("aria-invalid", "true");

  } else {

    errorEl.textContent = "";

    errorEl.hidden = true;

    wrapper.classList.remove("is-invalid");

    $(config.num).removeAttribute("aria-invalid");

  }

}


/* ---------- Slider Fill ---------- */

function updateRangeFill(key) {

  const config = FIELDS[key];

  const slider = $(config.range);

  const pct =
    ((slider.value - config.min) /
    (config.max - config.min)) * 100;

  slider.style.setProperty("--p", `${pct}%`);

}


/* ---------- Sync Slider to Number ---------- */

function syncFromRange(key) {

  const config = FIELDS[key];

  $(config.num).value = $(config.range).value;

  setFieldError(key, "");

  updateRangeFill(key);

  update();

}


/* ---------- Sync Number to Slider ---------- */

function syncFromNumber(key) {

  const config = FIELDS[key];

  const { valid, value } = readField(key);


  if (valid) {

    $(config.range).value = value;

    setFieldError(key, "");

    updateRangeFill(key);

  } else {

    setFieldError(key, config.message);

  }

  update();

}


/* ---------- Render Results ---------- */

function render(values) {

  const {
    starter,
    pro,
    typical
  } = values;


  // Yearly / Monthly conversion
  const divisor =
    state.period === "monthly" ? 12 : 1;

  const suffix =
    state.period === "monthly"
      ? "per month"
      : "per year";


  const proAmount = pro / divisor;

  const starterAmount = starter / divisor;

  const typicalAmount = typical / divisor;

  const diff = (pro - starter) / divisor;


  // Main Result
  $("result-amount").textContent =
    formatINR(proAmount);

  $("result-period").textContent =
    suffix;


  // Difference between Pro and Starter
  $("result-diff").textContent =
    diff >= 0
      ? `${formatINR(diff)} more than Starter`
      : `${formatINR(Math.abs(diff))} less than Starter`;


  // Earnings Breakdown
  $("mini-starter").textContent =
    formatINR(starterAmount);

  $("mini-pro").textContent =
    formatINR(proAmount);

  $("mini-typical").textContent =
    formatINR(typicalAmount);


  // Comparison Bars
  const max = Math.max(
    starterAmount,
    proAmount,
    typicalAmount,
    1
  );


  setBar("starter", starterAmount, max);

  setBar("pro", proAmount, max);

  setBar("typical", typicalAmount, max);

}


/* ---------- Comparison Bars ---------- */

function setBar(name, amount, max) {

  const pct = Math.max(
    0,
    (amount / max) * 100
  );

  $(`bar-${name}`).style.width =
    `${pct}%`;

  $(`bar-${name}-val`).textContent =
    formatINR(amount);

}


/* ---------- Main Update ---------- */

function update() {

  const keys = Object.keys(FIELDS);

  const allValid = keys.every(
    (key) => readField(key).valid
  );


  // Update last valid values only when all inputs are valid
  if (allValid) {

    lastValid = {
      price: readField("price").value,
      sessions: readField("sessions").value,
      sales: readField("sales").value
    };

  }


  // Calculate using last valid values
  const values = calculateYearly(lastValid);

  render(values);

}


/* ---------- Yearly / Monthly Toggle ---------- */

function setPeriod(period) {

  state.period = period;


  document.querySelectorAll(".toggle-btn").forEach((btn) => {

    const active =
      btn.dataset.period === period;

    btn.classList.toggle(
      "is-active",
      active
    );

    btn.setAttribute(
      "aria-pressed",
      String(active)
    );

  });


  update();

}


/* ---------- Initialize Calculator ---------- */

function init() {

  Object.keys(FIELDS).forEach((key) => {

    const config = FIELDS[key];


    // Slider event
    $(config.range).addEventListener(
      "input",
      () => syncFromRange(key)
    );


    // Number input event
    $(config.num).addEventListener(
      "input",
      () => syncFromNumber(key)
    );


    // Restore last valid value on blur
    $(config.num).addEventListener(
      "blur",
      () => {

        const { valid } = readField(key);

        if (!valid) {

          $(config.num).value =
            lastValid[key];

          $(config.range).value =
            lastValid[key];

          setFieldError(key, "");

          updateRangeFill(key);

          update();

        }

      }
    );


    updateRangeFill(key);

  });


  // Period Toggle Events
  document.querySelectorAll(".toggle-btn").forEach((btn) => {

    btn.addEventListener(
      "click",
      () => setPeriod(btn.dataset.period)
    );

  });


  // Default Period
  setPeriod("yearly");

}


/* ---------- DOM Ready ---------- */

document.addEventListener(
  "DOMContentLoaded",
  init
);