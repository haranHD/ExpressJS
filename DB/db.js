const mongoose = require('mongoose')
mongoose.connect("mongodb://localhost:27017/Express")
    .then(() => {
        console.log("Connected to MongoDB")
    })
    .catch((err) => {
        console.log("Error Connection to MongoDB : ", err)
    })