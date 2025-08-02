const mongoose = require("mongoose")


function connectDB (){

    mongoose.connect(process.env.MONGO_URL)
    .then(()=>{
        console.log("DB connected")
    })
    .catch((error)=>{
        console.log("DB error : " + error)
    })
}

module.exports = connectDB