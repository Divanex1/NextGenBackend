const mongoose =require("mongoose")
const fs =require("fs")

const bannerSchema =mongoose.Schema({
    title:{
        type:String,
        default:""
    },
    image:{
        type:String,
        default:""
    },
    link:{
        type:String,
        default:""
    },
    position:{
        type:Number,
        default:0
    },
    status:{
        type:Boolean,
        default:true
    },
    description:{
        type:String,
        default:""
    }
})

bannerSchema.post("findOneAndDelete",async function (deleteValue){
      fs.unlink(`src/uploads/bannerImg/${deleteValue?.image}`, (err) => {
        if (err) {
          console.error("Error deleting image:", err);
          return;
        }
      });
})
 
module.exports = mongoose.model("Banner",bannerSchema) 