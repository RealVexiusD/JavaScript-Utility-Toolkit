function success(msg) {
  console.log(`✔ ${msg}`);
}

function error(msg) {
  console.error(`✖ ${msg}`);
}

function info(msg) {
  console.log(`ℹ ${msg}`);
}

module.exports = { success, error, info };
