const mongoose=require("mongoose")
const fs=require("fs");
// const Sub_category=require("../subCategory/subCategory.model")
// const Product=require("../product/product.model")
let categorySchema= new mongoose.Schema({
    name:{
        type:String,
        default:null
    },
    image:{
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
        default:null
    },
},{
    timestamps:true
}); 
 


categorySchema.post("findOneAndDelete", async function (deleteValue) {
    // console.log(deleteValue);
    
    if (!deleteValue) return;
    // await Promise.all([
    //     // Sub_category.deleteMany({ category_id:deleteValue?._id }),
    //     // Product.deleteMany({ category_id:deleteValue?._id }),
    // ]);
     
    if(!deleteValue?.image){
        return
    }
    fs.unlink(`src/uploads/categoryImg/${deleteValue.image}`, (err) => {
    if (err) {
        console.error("Error deleting image:", err);
        return;
    }
   });
  });

const Category = mongoose.model("Category", categorySchema);
module.exports = Category;
 