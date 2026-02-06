const mongoose = require("mongoose")
const fs =require("fs")

let brandSchema = mongoose.Schema({
    name :{
        type:String,
        default:""
    },
    logo:{
        type:String,
        default:""
    },
    status:{
         type:Boolean,
         default:true
    },
    sequence:{
         type:Number,
         default:0
    },
    description:{
         type:String,
        default:""
    }
},
{
    timestamps: true,
})


brandSchema.post("findOneAndDelete", async function (deleteValue) {
    // await Product.deleteMany({brand_id:deleteValue?._id})
      fs.unlink(`src/uploads/brandImg/${deleteValue?.logo}`, (err) => {
        if (err) {
          console.error("Error deleting image:", err);
          return;
        }
      });
  });


module.exports = mongoose.model("Brand",brandSchema) 