const mongoose = require ('mongoose')

//Schema creation => username, password, email etc..
const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    github:{
        type:String,
      
    },
    link:{
        type:String,
        
    },
    profile:{
        type:String,
        
    }
})

//model creation
const users = mongoose.model("users",userSchema)
module.exports=users