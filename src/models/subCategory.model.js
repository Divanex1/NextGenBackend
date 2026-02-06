const mongoose=require("mongoose")
const bcrypt = require("bcryptjs");
const fs=require("fs")
let subCategorySchema= new mongoose.Schema({
    category_id:{
       type:mongoose.Schema.Types.ObjectId,  
       ref:"Category"
    },
    name:{
        type:String,
        default:""
    },
    status:{
        type:Boolean,
        default:true
    },
    image:{
        type:String,
        default:""
    },
    description:{
        type:String,
        default:""
    }
},{
    timestamps:true
}); 

// userSchema.pre("save", async function (next) {
//     if (!this.isModified("password")) return next();
//     console.log( "password" );
//     try {
//       const salt = await bcrypt.genSalt(10);
//       this.password = await bcrypt.hash(this.password, salt);
//       next();
//     } catch (error) {
//       next(error); 
//     }
//   }); 

// userSchema.pre("findOneAndUpdate", async function (next) {
// try {
//     const update = this.getUpdate();
//     if (update?.password) {
//     const salt = await bcrypt.genSalt(10);
//     update.password = await bcrypt.hash(update.password.toString(), salt);
//     }
// next(); 
// } catch (error) {
//     next(error);
// }
// });
 
  
// userSchema.methods.comparePassword = function (candidatePassword) {
//    return bcrypt.compare(candidatePassword, this.password);
// };


subCategorySchema.post("findOneAndDelete", async function (deleteValue) {
      fs.unlink(`src/uploads/subCategoryImg/${deleteValue?.image}`, (err) => {
        if (err) {
          console.error("Error deleting image:", err);
          return;
        }
      });
  }); 

const Sub_category = mongoose.model("Sub_category", subCategorySchema);
module.exports = Sub_category;
 