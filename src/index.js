const password = require("./commands/password");
const username = require("./commands/username");
const text = require("./commands/text");
const log = require("./utils/logger");

function run(args) {
  const command = args[0];

  switch (command) {
    case "password":
      password.check(args[1]);
      break;

    case "username":
      username.generate(args[1]);
      break;

    case "text":
      text.analyze(args.slice(1).join(" "));
      break;

    default:
      log.error("Unknown command");
      log.info("Commands: password <value>, username <name>, text <string>");
  }
}

module.exports = { run };
