const Admin = require('../Model/Admin')

//Add Admin
exports.admin = async (req, res) => {
    const admin = await Admin.create(req.body);
    res.status(201).json(admin);
}