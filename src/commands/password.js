const log = require("../utils/logger");

function check(password = "") {
  if (!password) {
    return log.error("Password required");
  }

  let score = 0;
  const rules = [
    password.length >= 8,
    password.length >= 12,
    /[A-Z]/.test(password),
    /[a-z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password)
  ];

  score = rules.filter(Boolean).length;

  const levels = {
    0: "Very Weak",
    2: "Weak",
    4: "Moderate",
    5: "Strong",
    6: "Very Strong"
  };

  log.success(`Strength: ${levels[score] || "Very Weak"}`);
}

module.exports = { check };
