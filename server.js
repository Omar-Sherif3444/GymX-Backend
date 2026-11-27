const app = require("./app.js");
require("dotenv").config();

const server = app.listen(process.env.PORT, () => {
  console.log("server running");
});

server.on("error", () => {
  console.log("server down");

  process.exit(1);
});

module.exports = server;
