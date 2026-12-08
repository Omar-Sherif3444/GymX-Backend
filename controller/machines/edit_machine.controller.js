const machines_edit = (req, res, next) => {
  const { id } = req.params;
  const updateData = req.body;

  console.log(updateData);

  res.status(200).json({
    status: 200,
    message: "machines edit route for admin",
    data: null,
  });
};
module.exports = machines_edit;
