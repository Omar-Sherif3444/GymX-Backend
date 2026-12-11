const machines_model = require("../../model/machines/machines.model");
const machinesData = require("./machine.data");

const machines_seeding = async () => {
  let bool = true;

  try {
    if (bool) {
      await machines_model.insertMany(machinesData);
      bool = false;
    }
    throw Error("data added successfully");
  } catch (e) {
    console.log(e);
  }
};
module.exports = machines_seeding;
