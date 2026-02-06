const mongoose = require("mongoose")
const fs =require("fs")

let AddressSchema = mongoose.Schema({
  user_id:{
     type: mongoose.Schema.Types.ObjectId,
      ref: "User",
  },
   first_name :{
        type:String,
        default:""
    },
    last_name:{
        type:String,
        default:""
    },
    mobile_number:{
         type:Number,
         default:0
    },
    email:{
        type:String,
        default:""
    },
    full_address:{
         type:String,
         default:""
    },
    state:{
         type:String,
         default:""
    },
    city:{
         type:String,
        default:""
    },
    pinCode:{
         type:String,
        default:""
    }
},
{
    timestamps: true,
})

 
module.exports = mongoose.model("Address",AddressSchema) 