let WishList = require("../../models/wishlist.model")
const path=require("path")
const fs=require("fs")
const BASE_URL = process.env.BASE_URL;

exports.wishListStore=async (req,res)=>{
   let {product_id} = req.body
 let user_id=req.user._id
   if(!product_id){
    return res.status(200).json({status: false,message:"product_id is Require","data":{}});
   }
   const wishListExist = await WishList.findOne({ user_id: user_id });

   if (wishListExist) {
     
    let WishListProductArr=wishListExist.products.map((arr)=>arr.toString())
    console.log(WishListProductArr);
    
   let inWishitem= WishListProductArr.includes(product_id)
   if(inWishitem){
    let filterWishlist=WishListProductArr.filter((arr)=>arr !== product_id)
    await WishList.findByIdAndUpdate(wishListExist._id,{products:filterWishlist})
    return res.status(200).json({status:true,message:"wishList item remove","data":{}});
   }else{
    let newWishlistArr=[...wishListExist.products,product_id]
    await WishList.findByIdAndUpdate(wishListExist._id,{products:newWishlistArr})
    return res.status(200).json({status:true,message:"wishList Add SuccessFully","data":{}});
   }
     
  }else{
    let wishList = await WishList.create({   user_id:req.user._id ,products:[product_id]});
    return res.status(200).json({status:true,message:"wishList Add SuccessFully","data":{}});
  }
}

exports.wishListView=async (req,res)=>{
  let {id}=req.params
  let wishListData=await WishList.findById(id)
  return res.status(200).json({status:true,message:"wishList data Get Successfully","data":wishListData});
}
exports.userwishListView=async (req,res)=>{
  let id=req.user._id
  let userwishListData= await WishList.find({user_id:id})
  return res.status(200).json({status:true,message:"user wishList list Get Successfully","data":userwishListData});
}
exports.wishListView=async (req,res)=>{
  let {id}=req.params
  let wishListData =await WishList.findById(id)
  return res.status(200).json({status:true,message:"wishList data Get Successfully","data":wishListData});
}

exports.wishListUpdate=async (req,res)=>{
  let {id}=req.params
  await WishList.findByIdAndUpdate(id,{...req.body})
  return res.status(200).json({status: true, message: "wishList data Update Successfully", data:[] });
}

exports.wishListList = async (req, res) => {
  try {
    const user_id = req.user._id;

    // Find wishlist for the user and populate the products array with product details
    let wishListListData = await WishList.find({ user_id: user_id })
      .populate('products'); // populate product details
          // Modify image paths to include base URL
      wishListListData = wishListListData.map(wishlist => {
        const updatedProducts = wishlist.products.map(product => {
          // Add base URL to each image in the array
          const updatedImages = product.product_image.map(img => `${BASE_URL}/uploads/productImg/${img}`);
          return {
            ...product.toObject(),
            product_image: updatedImages,
          };
        });

        return {
          ...wishlist.toObject(),
          products: updatedProducts,
        };
      });
      
    return res.status(200).json({
      status: true,
      message: "Wishlist list",
      data: wishListListData,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ status: false, message: "Server error" });
  }
};

 

exports.wishListDelete=async (req,res)=>{
  let {id}=req.params 
  let wishListDelete=await WishList.findByIdAndDelete(id)
  if(!wishListDelete){
    return res.status(200).json({status: true, message: "data not found", data:[] });
  }
 return res.status(200).json({status: true, message: "wishList Details delete Successfully", data:[] });
}
 