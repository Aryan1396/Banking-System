require("dotenv").config()
const mongoose = require("mongoose")


function connectDB() {
    mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("Database is connected")
    })
    .catch( error =>{
        console.log("Error to connect database" , error)
        process.exit(1)
    }) 
}



module.exports = connectDB