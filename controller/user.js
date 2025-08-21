const userService = require('../service/user');
const User = require('../model/user');
class UserController {

    async login(req, res) {
        try {

            const { userId, password } = req.body;
            const result = await userService.login(userId, password);
            console.log("Login result:", result);
            if (!result) return res.status(401).json({ message: 'Invalid credentials' });
            return res.json({
                status: 200, success: true,
                message: "Login successful", data: result
            });

        } catch (error) {
            console.log("Error@Login", error);
            return res.status(500).json({
                status: 500, success: false,
                message: "Something went wrong", error: error
            });
        }
    }

    async getUsers(req, res) {
        try {
            const users = await userService.getAllUsers();
            return res.json({
                status: 200, success: true,
                message: "Users fetched successfully", data: users
            });
        } catch (error) {
            console.log("Error@GetUsers", error);
            return res.status(500).json({
                status: 500, success: false,
                message: "Something went wrong", error: error
            });
        }
    }

    async getMe(req, res) {
        try {
            const user = await User.findOne({ userId: req.user.userId }).select('-password');
           return res.json({
                status: 200, success: true,
                message: "User fetched successfully", data: user
            });

        } catch (error) {
            console.log("Error@GetMe", error);
            return res.status(500).json({
                status: 500, success: false,
                message: "Something went wrong", error: error
            });
        }
    }

    async createUser(req, res) {
        try {
            const user = req.body;
            const createdUser = await userService.createUser(user);
            return res.json({
                status: 201, success: true,
                message: "User created successfully", data: createdUser
            });
        } catch (error) {
            console.log("Error@CreateUser", error);
            return res.status(500).json({
                status: 500, success: false,
                message: "Something went wrong", error: error
            });
        }
    }

    async deleteUser(req, res) {
        try {
            const { userId } = req.params;
            const result = await userService.deleteUser(userId);
            if (result.deletedCount === 0) {
                return res.status(404).json({ message: 'User not found' });
            }
            return res.json({
                status: 200, success: true,
                message: "User deleted successfully"
            });
        } catch (error) {
            console.log("Error@DeleteUser", error);
            return res.status(500).json({
                status: 500, success: false,
                message: "Something went wrong", error: error
            });
        }
    }
}

module.exports = new UserController();