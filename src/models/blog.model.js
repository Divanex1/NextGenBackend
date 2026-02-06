const mongoose = require("mongoose")
const fs =require("fs")

let blogSchema = mongoose.Schema({
    title :{
        type:String,
        default:""
    },
    image:{
        type:String,
        default:""
    },
    status:{
         type:Boolean,
         default:true
    },
    description:{
         type:String,
        default:""
    }
},
{
    timestamps: true,
})


blogSchema.post("findOneAndDelete", async function (deleteValue) {
 
      fs.unlink(`src/uploads/blogImg/${deleteValue?.image}`, (err) => {
        if (err) {
          console.error("Error deleting image:", err);
          return;
        }
      });
  });


module.exports = mongoose.model("Blog",blogSchema) 