const express = require("express");
const machine_data = require("../../controller/machines/get_single_machine.controller.js");
const machines_data = require("../../controller/machines/get_all_machines.controller.js");
const add_machine = require("../../controller/machines/add_machine.controller.js");
const machines_edit = require("../../controller/machines/edit_machine.controller.js");
const machines_delete = require("../../controller/machines/delete_machine.controller.js");
const upload = require("../../middleware/mullter.middleware.js");

const machines_router = express.Router();

machines_router.get("/data", machines_data);
machines_router.get("/data/:id", machine_data);
machines_router.post("/add", upload.single("image"), add_machine);
machines_router.patch("/edit/:id", upload.single("image"), machines_edit);
machines_router.delete("/delete/:id", machines_delete);

machines_router.use((req, res) => {
  return res.status(404).json({
    status: 404,
    message: "route not found !",
    data: null,
  });
});

module.exports = machines_router;
