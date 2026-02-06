const mongoose = require("mongoose");

const roleSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true, // Ensures no duplicate role names
        trim: true
    },
    status:{
        type:Boolean,
        default:true
    },
    permissions: [{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Permission"
    }],
    createdAt: { 
        type: Date, 
        default: Date.now 
    }
});

 

module.exports = mongoose.model("Role", roleSchema);
