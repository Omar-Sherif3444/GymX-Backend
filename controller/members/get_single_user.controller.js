const USER = require("../../model/users/users.model.js");

const get_single_user = async (req, res, next) => {
    try {
        const { id } = req.user;

        const user = await USER.findById(id);

        if (!user) {
            return res.status(404).json({
                status: 404,
                message: "User not found",
                data: null,
            });
        }

        return res.status(200).json({
            status: 200,
            message: "User data retrieved successfully",
            data: user,
        });

    } catch (error) {
        next(error);
    }
};

module.exports = get_single_user;
