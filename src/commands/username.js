const log = require("../utils/logger");

function generate(name = "user") {
  const adjectives = ["iron", "silent", "brave", "swift", "dark"];
  const nouns = ["wolf", "hawk", "lion", "viper", "raven"];

  const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  const number = Math.floor(100 + Math.random() * 900);

  log.success(`${adj}_${noun}_${name}_${number}`);
}

module.exports = { generate };
