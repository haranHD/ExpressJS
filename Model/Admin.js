const mongoose = require('mongoose');
const adminSchema = new mongoose.Schema({
    name: String,
    role: String
});

module.exports = mongoose.model("Admin", adminSchema);