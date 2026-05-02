const logger = require("./logger");

logger("scheduler.js started");

function scheduleTask(name, interval, task) {
  if (typeof name !== "string") throw new Error("name must be a string");
  if (typeof interval !== "number" || interval <= 0)
    throw new Error("interval must be a positive number");
  if (typeof task !== "function") throw new Error("task must be a function");

  const intervalId = setInterval(() => {
    task();
  }, interval);

  return intervalId;
}

scheduleTask("running", 10000, () => {
  logger("running");
});
