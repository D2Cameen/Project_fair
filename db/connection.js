const mongoose = require('mongoose')

const connectionString = process.env.DATABASE

mongoose.connect(connectionString).then(()=>{
    console.log("Mongoose connection establishing");
    
})
.catch((error)=>{
    console.log("Mongoose connection error");
    
})