const mongoose = require("mongoose")
const fs =require("fs")

let bikeSchema = mongoose.Schema({
    make :{
        type:String,
        default:""
    },
    model:[{
        type:String,
        default:""
    }],
    vehicaleType :{
        type:String,
        default:""
    },
    status:{
         type:Boolean,
         default:true
    },
},
{
    timestamps: true,
})

let vehicleSchema = mongoose.Schema({
    name :{
        type:String,
        default:""
    },
  
},
{
    timestamps: true,
})


let Vehicle=mongoose.model("Vehicle",vehicleSchema)
 
let Bike= mongoose.model("Bike",bikeSchema)

module.exports ={Bike,Vehicle }