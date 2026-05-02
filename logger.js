const config = require("./config");

function logger(message) {
  console.log(`[${config.appName}] ${message}`);
}

module.exports = logger;
