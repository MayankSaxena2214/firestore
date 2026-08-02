const userService = require("../services/user.service");
const crypto = require("crypto");

const createUser = async (req, res) => {

    try {
        const id=crypto.randomUUID();
        const user = await userService.createUser({ ...req.body, id });

        res.status(201).json({
            success: true,
            data: user
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

const getUser = async (req, res) => {

    try {

        const user = await userService.getUser(req.params.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        return res.json({
            success: true,
            data: user,
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

const updateUser = async (req, res) => {
    try {

        const user = await userService.updateUser(
            req.params.id,
            req.body
        );

        return res.json({
            success: true,
            data: user
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const deleteUser = async (req, res) => {

    try {

        await userService.deleteUser(req.params.id);

        return res.json({
            success: true,
            message: "User deleted successfully"
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    createUser,
    getUser,
    updateUser,
    deleteUser
};

