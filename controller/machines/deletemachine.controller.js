const machines_delete = (req, res) => {
  const { id } = req.params;
  res.status(200).json({
    status: 200,
    message: "machines deletion route for admin",
    data: null,
  });
};
module.exports = machines_delete;
