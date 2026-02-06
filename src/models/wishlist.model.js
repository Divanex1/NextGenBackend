const mongoose = require("mongoose");

 

const wishlistSchema = mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    products: [{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Product"
    }],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Wish_list",wishlistSchema);