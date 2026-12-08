const machines_model = require("../../model/machines/machines.model.js");

const machines_delete = async (req, res, next) => {
  const { id } = req.params;
  if (!id) {
    return res.status(404).json({
      status: 404,
      message: "invaild not input",
      data: null,
    });
  }
  try {
    const deletedMachine = await machines_model.findOneAndDelete({ id });

    if (!deletedMachine) {
      return res.status(404).json({
        status: 404,
        message: "machine not found",
        data: null,
      });
    }

    return res.status(200).json({
      status: 200,
      message: "machine deleted successfully",
      data: null,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = machines_delete;
