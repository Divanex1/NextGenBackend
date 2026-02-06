const mongoose = require("mongoose")
const fs=require("fs")
const Product =require("../models/product.model")

let venderSchema=mongoose.Schema({
    business_name:{
        type:String,
        default:""
    },
    business_email:{
        type:String,
        default:""
    },
    business_mobile_number:{
        type:Number,
        default:0
    },
    address:{
        type:String,
        default:""
    },
    GST_number:{
        type:String,
        default:""
    },
    brand:{
        type:String,
        default:""
    },
    dealer_code:{
        type:String,
        default:""
    },
    country:{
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
    pinCode :{
        type:String,
        default:""
    }
})

let userSchema = mongoose.Schema({
    first_name :{
        type:String,
        default:""
    },
    last_name:{
        type:String,
        default:""
    },
    profile_img:{
        type:String,
        default:""
    },
    email:{
        type:String,
        default:""
    },
    mobile_number:{
        type:Number,
        default:0
    },
    country_code :{
        type:String,
        default:""
    },
    password:{
        type:String,
        default:""
    },
    showPassword:{
        type:String,
        default:""
    },
    gender:{
        type:String,
        default:""
    },
    city:{
        type:String,
        default:""
    },
    state:{
        type:String,
        default:""
    },
    pinCode:{
        type:String,
        default:""
    },
    user_type:{
        type: String,
        enum:["user","vendor","admin","staff"],
        default:"user"
    },
    role:{
        type: String,
        default:""
    },
    otp:{
        type: Number,
        default:null
    },
    isVendorActive:{
        type:Boolean,
        default:false
    },
    status: {
        type: String,
        enum: ["suspend", "pending", "approve"],
        default: "pending"
      },
    vender_details:venderSchema  
},{
    timestamps: true,
})

userSchema.post("findOneAndDelete", async function (deleteValue) {
    if (deleteValue?.profile_img) {
      fs.unlink(`src/uploads/profileImg/${deleteValue?.profile_img}`, (err) => {
        if (err) {
          console.error("Error deleting image:", err);
          return;
        }
      });
    }

    let prouctlist=await Product.find({vendor_id:deleteValue?._id})
        let data= await Product.deleteMany({vendor_id:deleteValue?._id})
            prouctlist.forEach((product) => {
            product.product_image.forEach((image) => {
                fs.unlink(`src/uploads/productImg/${image}`, (err) => {
                if (err) {
                    console.error("Error deleting image:", err);
                    return;
                }
                });
            }); 
        })
            

  });

module.exports = mongoose.model("User",userSchema) 