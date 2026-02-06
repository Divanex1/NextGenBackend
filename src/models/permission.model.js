const mongoose = require("mongoose");

const permissionSchema = mongoose.Schema({
    permission: {
        type: String,
    },    
});

 

module.exports = mongoose.model("Permission", permissionSchema);
