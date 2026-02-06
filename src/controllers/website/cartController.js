let Cart = require("../../models/cart.model")
let Product = require("../../models/product.model")
const BASE_URL = process.env.BASE_URL;

exports.cartStore=async (req,res)=>{
   let { product_id} = req.body
 let user_id=req.user._id
   if(!product_id){
    return res.status(200).json({status: false,message:"product_id is Require","data":{}});
   }
   const cartExist = await Cart.findOne({ user_id: user_id });
   const productdetail = await Product.findById(product_id);
   if(!productdetail){
    return res.status(200).json({status: false,message:"product not find ","data":{}})
   }
   if (cartExist) {
    let inCartitem = cartExist.products.some((arr)=>arr?.product_id == product_id)
    if(!inCartitem){
      cartExist.products.push({product_id:product_id,name:product_id,name:productdetail?.name,quantity:1,price:productdetail?.price,total_price:productdetail?.price})
      cartExist.total_price=0
      cartExist.products.forEach((cart)=>{
        cartExist.total_price += cart?.total_price;
    })
      await cartExist.save()
      return res.status(200).json({status:true,message:"cart Add SuccessFully","data":{}});
    } else{
     return res.status(200).json({status:true,message:"cart alredy add","data":{}});
   }
  }else{
    let cart = await Cart.create({user_id:req.user._id ,products:[{product_id:product_id,name:productdetail?.name,quantity:1,price:productdetail?.price,total_price:productdetail?.price}],total_price:productdetail?.price});
    return res.status(200).json({status:true,message:"Cart Add SuccessFully","data":{}});
  }
}

exports.cartAddQuanity=async (req,res)=>{
  let { product_id} = req.body
  if(!product_id){
    return res.status(200).json({status: false,message:"product_id is Require","data":{}});
   }
  let user_id=req.user._id
  const cartExist = await Cart.findOne({ user_id: user_id });
  const productdetail = await Product.findById(product_id);
  if(!productdetail){
   return res.status(200).json({status: false,message:"product not find ","data":{}})
  }
  let productInCart=cartExist.products.some((arr)=>(arr?.product_id.toString() === product_id))
  console.log(productInCart);
  console.log(product_id);
  
  if(!productInCart)  {
    return res
    .status(200)
    .json({ status: false, message: "please add product first in Cart", data:  {} });
}
  cartExist.total_price=0
  cartExist.products.forEach((cartItem)=>{
    if(cartItem.product_id.toString() === product_id){
      cartItem.quantity +=1
      cartItem.total_price=cartItem.price * cartItem.quantity
    }
    cartExist.total_price += cartItem?.total_price;
})
  await cartExist.save()
 
  return res.status(200).json({status:true,message:"cart quantity update Successfully","data":{}});
}

exports.cartRemoveQuanity=async (req,res)=>{
 
  let { product_id} = req.body
  if(!product_id){
    return res.status(200).json({status: false,message:"product_id is Require","data":{}});
   }
  let user_id=req.user._id
  const cartExist = await Cart.findOne({ user_id: user_id });
  const productdetail = await Product.findById(product_id);
  if(!productdetail){
   return res.status(200).json({status: false,message:"product not find In database","data":{}})
  }
  let productInCart=cartExist.products.some((arr)=>(arr?.product_id.toString() === product_id))
  if(!productInCart)  {
    return res
    .status(200)
    .json({ status: false, message: "please add product first in Cart", data:  {} });
}
  cartExist.total_price=0
  cartExist.products.forEach((cartItem)=>{
    if(cartItem.product_id.toString() === product_id){
      cartItem.quantity-=1
      cartItem.total_price=cartItem.price*cartItem.quantity
    }
    cartExist.total_price += cartItem?.total_price;
})
  cartExist.products=cartExist.products.filter((cartItem)=>cartItem?.quantity !== 0)
  await cartExist.save() 
  return res.status(200).json({status:true,message:"cart quantity update Successfully","data":{}});
}

 

 

 

exports.cartList=async (req,res)=>{
    let user_id= req.user._id
  let cartListData =  await Cart.find({user_id:user_id}).populate('products.product_id'); 
      // Modify product_image paths
    cartListData = cartListData.map(cart => {
      cart.products = cart.products.map(product => {
        if (
          product.product_id &&
          product.product_id.product_image &&
          Array.isArray(product.product_id.product_image)
        ) {
          product.product_id.product_image = product.product_id.product_image.map(
            img => `${BASE_URL}/uploads/productImg/${img}`
          );
        }
        return product;
      });
      return cart;
    });
  return res.status(200).json({status: true, message: "cart list", data:cartListData});
}

 

exports.cartDelete=async (req,res)=>{
   console.log(req.body)
  let {product_id}=req.body 
  if(!product_id){
    return res.status(200).json({status: false,message:"product_id is Require","data":{}});
   }
  let user_id=req.user._id
  const cartExist = await Cart.findOne({ user_id: user_id });
  if(!cartExist){
    return res.status(200).json({status: true, message: "cart not found", data:[] });
  }
  cartExist.products=cartExist.products.filter((arr)=>(arr?.product_id.toString() !== product_id))
  cartExist.total_price=0
  cartExist.products.forEach((cartItem)=>{
    if(cartItem.product_id.toString() === product_id){
      cartItem.quantity-=1
      cartItem.total_price=cartItem.price*cartItem.quantity
    }
    cartExist.total_price += cartItem?.total_price;
})
  await cartExist.save()
 return res.status(200).json({status: true, message: "cart item delete Successfully", data:[] });
}
 