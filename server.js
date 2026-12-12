const app = require("./app.js");
require("dotenv").config();

const server = app.listen(process.env.PORT, () => {
  console.log("server running");
});

server.on("error", (error) => {
  console.log("Server error:", error.message);
  console.log("Error code:", error.code);

  process.exit(1);
});
module.exports = server;
