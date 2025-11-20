import User from "../models/userModel.js";

// view all users
async function getAllUsers(req, res) {
    try {
        const users = await User.find({}).sort({ createdAt: -1 });
        // 200 ok
        res.status(200).json(users);
    } catch (error) {
        // 500 error
        res.status(500).json({ message: error.message });
    }
}
// VIEW one user
async function getOneUser(req, res) {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        // 200 ok
        res.status(200).json(user);
    } catch (error) {
        // 500 error
        res.status(500).json({ message: error.message });
    }
}
// update user info
async function updateUser(req, res) {
    try {
        // check if req.body is a file

        const updates = { ...req.body };
        if (req.file) {
            updates.profilePicture = req.file.path;
        }
        const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        // 200 ok
        res.status(200).json(user);
    } catch (error) {
        // 500 error
        res.status(500).json({ message: error.message });
    }
}
// delete user
async function deleteUser(req, res) {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        // 200 ok
        res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        // 500 error
        res.status(500).json({ message: error.message });
    }
}
export { getAllUsers, getOneUser, updateUser, deleteUser };