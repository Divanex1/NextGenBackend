const mongoose =require("mongoose")

const productsSchema=mongoose.Schema({
    product_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Product"
    },
    name:{
        type:String,
       default:""
    },
    quantity:{
        type:String,
       default:""
    },
    price:{
        type:Number,
        default:0
    },
    total_price:{
        type:Number,
        default:0
    }
},{
    timestamps: true,
  })

const orderSchema=mongoose.Schema({
    order_id:{
        type:String,
        default:"ORD -"
    },
    products:[productsSchema],
    user_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    vendor_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    address:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Address"
    },
    status:{
        type: String,
        enum : ['pending','confirmed',"ordered",'picked','shipped','delivered','cancelled'],
        default: 'pending'
    },
    payment_status:{
        type: String,
        enum : ['pending','confirmed','pending','cancelled'],
        default: 'pending'
    },
    total_amonut:{
        type: Number,
        default:0
    },
    order_date:{
        type: Date,
        default:""
    },
    discount:{
        type:Number,
        default:0
    },
    order_placed_date:{
        type:Number,
        default:0
    },
    order_delivered_date:{
        type:Number,
        default:0
    },
    order_shipped_date:{
        type:Number,
        default:0
    },
    cancellation_reason:{
        type:String,
        default:""
    },
    cancellation_description:{
        type:String,
        default:""
    },
    isOrderReturn:{
        type:Boolean,
        default:false
    }
},{
    timestamps:true
})


module.exports = mongoose.model("Order",orderSchema);