const express = require("express");
const machine_data = require("../../controller/machines/getsinglemachine.controller.js");
const machines_data = require("../../controller/machines/getallmachine.controller.js");
const add_machine = require("../../controller/machines/addmachine.controller.js");
const machines_edit = require("../../controller/machines/editmachine.controller.js");
const machines_delete = require("../../controller/machines/deletemachine.controller.js");

const machines_router = express.Router();

machines_router.get("/data", machines_data);
machines_router.get("/data/:id", machine_data);
machines_router.post("/add", add_machine);
machines_router.patch("/edit/:id", machines_edit);
machines_router.delete("/delete/:id", machines_delete);

module.exports = machines_router;
