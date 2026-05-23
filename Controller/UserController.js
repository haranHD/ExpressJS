const User = require("../Model/User");

//Create User:
exports.userCtrl = async (req, res) => {
    const user = await User.create(req.body);
    res.status(201).json(user);
}

//get users:
exports.getUser = async (req, res) => {
    const users = await User.find();
    res.json(users);
}


//get user by name:
exports.getByName = async (req, res) => {
    const user = await User.findOne({
        name: req.params.name
    });
    res.status(200).json(user);
}