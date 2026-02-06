const User=require("../../models/user.model")
const bcrypt = require("bcryptjs");
const asyncHandler = require("../../utils/asyncHandler");
const ApiResponse=require("../../utils/response")
const jwt = require('jsonwebtoken');
 const axios = require('axios');
 
const otpGenerator = () => Math.floor(1000 + Math.random() * 9000);



exports.changePassword = async (req, res) => {
  try {
    const userId = req.user.id; // verifyToken se aa raha hoga
    const { old_password, new_password, confirm_password } = req.body;

    if (!old_password || !new_password || !confirm_password) {
      return res
        .status(200)
        .json(new ApiResponse(false, "All fields are required", {}));
    }

    if (new_password !== confirm_password) {
      return res
        .status(200)
        .json(new ApiResponse(false, "Passwords do not match", {}));
    }

    const user = await User.findById(userId);

    if (!user) {
      return res
        .status(200)
        .json(new ApiResponse(false, "User not found", {}));
    }

    // Old password check
    const isMatch = await bcrypt.compare(old_password, user.password);

    if (!isMatch) {
      return res
        .status(200)
        .json(new ApiResponse(false, "Old password is incorrect", {}));
    }

    // New password hash
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(new_password, salt);

    await user.save();

    return res
      .status(200)
      .json(new ApiResponse(true, "Password changed successfully", {}));
  } catch (error) {
    console.log("Change password error:", error);
    return res
      .status(500)
      .json(new ApiResponse(false, "Server error", {}));
  }
};


  exports.loginAuth=asyncHandler(async (req,res)=>{
      let {email,password}=req.body
      if(!email){
        return res.status(200).json(new ApiResponse(false,"email is require" , {}));
      }
      if(!password){
        return res.status(200).json(new ApiResponse(false,"password is require" , {}));
      }
      let userExist = await User.findOne({ email: email  });
      if(!userExist){
        return res.status(200).json(new ApiResponse(false,"user not found details",{}));
      } 
      let isMatch = await bcrypt.compare(`${password}`, userExist.password);
      
      if(isMatch){
        let  token = jwt.sign({ _id:userExist?._id}, process.env.JWTKEY);
        return res.status(200).json(new ApiResponse(true,"login successfully" , {token} ));
      }else{
        return res.status(200).json(new ApiResponse(false,"password mismatched" , {} ));
      } 
    })

//   exports.login_registerAuth=asyncHandler (async (req,res)=>{
//     let {mobile_number}=req.body

//       if(!mobile_number){
//         return res.status(200).json(new ApiResponse(false,"mobile_number is require",{}));
//       }
         
//       let userExist = await User.findOne({ mobile_number: mobile_number });
  
//       if(userExist){
//          return res.status(200).json(new ApiResponse(true," otp send successfully" , {}));
//       } 

//       let createUser = await User.create({
//         ...req.body,
//         user_type:"user",
//         otp:1234
//       }) 
//       // let  token = jwt.sign({ _id:createUser?._id,email:createUser.email  }, process.env.JWTKEY);
//       return res.status(200).json(new ApiResponse(true," otp send successfully" , {}));
//   })

  exports.login_registerAuth = asyncHandler(async (req, res) => {
  const { mobile_number,user_type,role } = req.body;

  if (!mobile_number) {
    return res.status(200).json(new ApiResponse(false, "mobile_number is required", {}));
  }

  let otp = otpGenerator();
  let otpExpires = new Date(Date.now() + 5 * 60 * 1000); // OTP valid for 5 mins

  let userExist = await User.findOne({ mobile_number });

  if (userExist) {
    userExist.otp = otp;
    userExist.otpExpires = otpExpires;
    await userExist.save();
  } else {
    await User.create({
      ...req.body,
      user_type: user_type ?? "user",
      role: user_type ?? "user",
      isVendorActive: true,
      otp,
      otpExpires
    });
  }

  // Send SMS using SMSIdea
  const msg = `Welcome to Veghdoot India. Your OTP for login is ${otp}`;
  const smsUrl = `https://www.smsidea.co.in/smsstatuswithid.aspx?mobile=9111910577&pass=9111910577&senderid=VEGDUT&to=${mobile_number}&msg=${encodeURIComponent(msg)}`;
console.log(smsUrl)
  try {
//   const smsResponse = await axios.get(smsUrl);
const smsResponse = await axios.get(smsUrl, {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36'
  }
});
  console.log("SMS API Response:", smsResponse.data);
  } catch (err) {
    console.error("SMS send failed:", err.message);
  }

  return res.status(200).json(new ApiResponse(true, "OTP sent successfully", {}));
});

//   exports.otpVerify=asyncHandler(async(req,res)=>{
//   let {mobile_number,otp}=req.body
//   if(!otp){
//     return res.status(200).json(new ApiResponse(false,"otp is require",{}));
//   }
//   if(!mobile_number){
//     return res.status(200).json(new ApiResponse(false,"mobile_number is require",{}));
//   }
//   let userExist=await User.findOne({mobile_number:mobile_number})
//   if(!userExist){
//     return res.status(200).json(new ApiResponse(false,"user not found",{}));
//   }
//   console.log(userExist);
  
//   if(otp !== userExist.otp){
//     return res.status(200).json(new ApiResponse(false,"otp is Mismatched",{}));
//   }

//   let  token = jwt.sign({ _id:userExist?._id}, process.env.JWTKEY);

//   return res.status(200).json(new ApiResponse(true,"login successfully",{token,userExist}));
//   })

  exports.otpVerify = asyncHandler(async (req, res) => {
  const { mobile_number, otp } = req.body;

  if (!mobile_number || !otp) {
    return res.status(200).json(new ApiResponse(false, "mobile_number and otp are required", {}));
  }

  const user = await User.findOne({ mobile_number });

  if (!user) {
    return res.status(200).json(new ApiResponse(false, "User not found", {}));
  }

  if (user.otp !== parseInt(otp)) {
    return res.status(200).json(new ApiResponse(false, "OTP is mismatched", {}));
  }

  if (user.otpExpires && new Date() > user.otpExpires) {
    return res.status(200).json(new ApiResponse(false, "OTP has expired", {}));
  }

  const token = jwt.sign({ _id: user._id }, process.env.JWTKEY);
  return res.status(200).json(new ApiResponse(true, "Login successful", { token, user }));
});

// exports.vendorOtpVerify = asyncHandler(async (req, res) => {
//   const { mobile_number, otp } = req.body;

//   if (!mobile_number || !otp) {
//     return res.status(200).json(new ApiResponse(false, "mobile_number and otp are required", {}));
//   }

//   const user = await User.findOne({ mobile_number });

//   if (!user) {
//     return res.status(200).json(new ApiResponse(false, "User not found", {}));
//   }

//   if (user.user_type !== "vendor") {
//     return res.status(200).json(new ApiResponse(false, "First activate vendor account to verify", {}));
//   }

//   if (!user.isVendorActive) {
//     return res.status(200).json(new ApiResponse(false, "Vendor is not active", {}));
//   }

//   if (user.otp !== parseInt(otp)) {
//     return res.status(200).json(new ApiResponse(false, "OTP is mismatched", {}));
//   }

//   if (user.otpExpires && new Date() > user.otpExpires) {
//     return res.status(200).json(new ApiResponse(false, "OTP has expired", {}));
//   }

//   const token = jwt.sign({ _id: user._id }, process.env.JWTKEY);

//   return res.status(200).json(new ApiResponse(true, "Login successful", { token, user }));
// });


  
  exports.vendorOtpVerify=asyncHandler(async(req,res)=>{
  let {mobile_number,otp}=req.body
  if(!otp){
    return res.status(200).json(new ApiResponse(false,"otp is require",{}));
  }
  if(!mobile_number){
    return res.status(200).json(new ApiResponse(false,"mobile_number is require",{}));
  }
  let userExist=await User.findOne({mobile_number:mobile_number})
   if(!userExist){
    return res.status(200).json(new ApiResponse(false,"user not found",{}));
  }
  console.log("userExist",userExist)

  if(!userExist.user_type == "vendor"){
      return res.status(200).json(new ApiResponse(false,"first Active vendor then verify",{}));
  }
  if(!userExist.isVendorActive){
      return res.status(200).json(new ApiResponse(false,"first Active vendor then verify",{}));
  }
 
   if(otp !== userExist.otp){
    return res.status(200).json(new ApiResponse(false,"otp is Mismatched",{}));
  }

  let  token = jwt.sign({ _id:userExist?._id}, process.env.JWTKEY);

  return res.status(200).json(new ApiResponse(true,"login successfully",{token,userExist}));
  })

  exports.ResedOtp=asyncHandler(async(req,res)=>{
  let {mobile_number}=req.body
  if(!mobile_number){
    return res.status(200).json(new ApiResponse(false,"mobile_number is require",{}));
  }
  let userExist=await User.findOne({mobile_number:mobile_number})
  
  if(!userExist){
    return res.status(200).json(new ApiResponse(false,"user not found",{}));
  }
  return res.status(200).json(new ApiResponse(true,"Otp re-send Successfully",{}));
  })

//   exports.ResedOtp = asyncHandler(async (req, res) => {
//   const { mobile_number } = req.body;

//   if (!mobile_number) {
//     return res.status(200).json(new ApiResponse(false, "mobile_number is required", {}));
//   }

//   const user = await User.findOne({ mobile_number });
//   if (!user) {
//     return res.status(200).json(new ApiResponse(false, "User not found", {}));
//   }

//   let otp = otpGenerator();
//   let otpExpires = new Date(Date.now() + 5 * 60 * 1000);

//   user.otp = otp;
//   user.otpExpires = otpExpires;
//   await user.save();

//   const msg = `Welcome to Welcome to Veghdoot India. Your OTP for login is ${otp}`;
//   const smsUrl = `https://www.smsidea.co.in/smsstatuswithid.aspx?mobile=9111910577&pass=9111910577&senderid=VEGDUT&to=${mobile_number}&msg=${encodeURIComponent(msg)}`;

//   try {
//     await axios.get(smsUrl);
//   } catch (err) {
//     console.error("SMS resend failed:", err.message);
//   }

//   return res.status(200).json(new ApiResponse(true, "OTP re-sent successfully", {}));
// });


  exports.UserViewProfile = asyncHandler(async (req, res) => {
      console.log(req.user)
    const user = await User.findById(req.user._id).select("-isVendorActive");
    if (!user) {
      return res.status(200).json(new ApiResponse(false, "User not found"));
    }
    return res
      .status(200)
      .json(new ApiResponse(true, "User fetch Successfully", user));
  });

  exports.updateUserProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user.id);
    if (!req.file) {
      const updatedUser = await User.findByIdAndUpdate(user, { ...req.body });
      return res
        .status(200)
        .json(new ApiResponse(true, "user updated successfully", {}));
    } else {
      const updatedUser = await User.findByIdAndUpdate(user, {
        ...req.body,
        profile_img: req?.file?.filename,
      });
      return res
        .status(200)
        .json(new ApiResponse(true, "user updated successfully", {}));
    }
  });

  exports.updateVendorProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user.id);
 
    let {vender_details}=req.body
    if(vender_details){
    req.body.vender_details=JSON.parse(vender_details)
    }
 
    if (!req.file) {
      const updatedUser = await User.findByIdAndUpdate(user, { ...req.body });
      return res
        .status(200)
        .json(new ApiResponse(true, "user updated successfully", {}));
    } else {
      const updatedUser = await User.findByIdAndUpdate(user, {
        ...req.body,
        profile_img: req?.file?.filename,
      });
      return res
        .status(200)
        .json(new ApiResponse(true, "user updated successfully", {}));
    }
  });
  exports.updateAdminProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user.id);
 
    let {data}=req.body
    if(data){
    req.body.data=JSON.parse(data)
    }
 
    if (!req.file) {
      const updatedUser = await User.findByIdAndUpdate(user, { ...req.body });
      return res
        .status(200)
        .json(new ApiResponse(true, "Profile updated successfully", {}));
    } else {
      const updatedUser = await User.findByIdAndUpdate(user, {
        ...req.body,
        profile_img: req?.file?.filename,
      });
      return res
        .status(200)
        .json(new ApiResponse(true, "Profile updated successfully", {}));
    }
  });
 



exports.logoutAuth = asyncHandler ( async (req,res)=>{
   res.status(200).json(new ApiResponse(true , "logout successfully" , {}));
})