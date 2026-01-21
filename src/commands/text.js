const log = require("../utils/logger");

function analyze(text = "") {
  if (!text.trim()) {
    return log.error("Text input required");
  }

  const words = text.match(/\b\w+\b/g) || [];
  const sentences = text.match(/[^.!?]+[.!?]/g) || [];
  const characters = text.length;

  log.success("Text Analysis:");
  console.log({
    words: words.length,
    sentences: sentences.length,
    characters
  });
}

module.exports = { analyze };
