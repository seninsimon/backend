const User = require("../../models/user");
const bcrypt = require("bcryptjs");

const register = async (req, res) => {
    const { username, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ username, email, password : hashedPassword });
    res.status(201).json({ message: "User created successfully", user });
}

module.exports = { register }