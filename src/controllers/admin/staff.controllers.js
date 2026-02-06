const User = require("../../models/user.model");
const bcrypt = require("bcryptjs");
const ApiResponse = require("../../utils/response");
const asyncHandler = require("../../utils/asyncHandler");
 

exports.staffStore = asyncHandler(async (req, res) => {
  let { first_name, email, mobile_number, password } = req.body;
  if (!first_name) {
    return res
      .status(200)
      .json(new ApiResponse(false, "first_name is require", {}));
  }
  if (!email) {
    return res.status(200).json(new ApiResponse(false, "email is require", {}));
  }
  if (!mobile_number) {
    return res
      .status(200)
      .json(new ApiResponse(false, "mobile_number is require", {}));
  }
  if (!password) {
    return res
      .status(200)
      .json(new ApiResponse(false, "password is require", {}));
  }
  if (!req.file) {
    return res
      .status(200)
      .json(new ApiResponse(false, "profile_img is require", {}));
  }
 
  const imgName = req?.file?.filename || "";
  const salt = bcrypt.genSaltSync(8);
  let newpass = password || mobile_number;
  const hash = bcrypt.hashSync(newpass, salt);

  let userExist = await User.findOne({
    $or: [{ email: email },{ mobile_number: mobile_number }],
  });

  if (userExist) {
    return res
      .status(200)
      .json(new ApiResponse(false, "user alreday Exist with this details", {}));
  }

   await User.create({
    ...req.body,
    profile_img: imgName,
    password: hash,
    showPassword: newpass,
    user_type : "staff",
    otp: 1234,
  });
  // let  token = jwt.sign({ _id:createUser?._id}, process.env.JWTKEY);
  return res
    .status(200)
    .json(new ApiResponse(true, "staff add successfully", {}));
});

exports.updateStaff = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!req.file) {
    const updatedUser = await User.findByIdAndUpdate(user, { ...req.body });
    return res
      .status(200)
      .json(new ApiResponse(true, "staff updated successfully", {}));
  } else {
    const updatedUser = await User.findByIdAndUpdate(user, {
      ...req.body,
      profile_img: req?.file?.filename,
    });
    return res
      .status(200)
      .json(new ApiResponse(true, "staff updated successfully", {}));
  }
});

exports.staffList = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;
  let users = await User.find({user_type:"staff"})
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });
  const totalUsers = await User.countDocuments({user_type:"staff"});
  return res.status(200).json(
    new ApiResponse(true, "staffList", {
      staff: users,
      currentPage: page,
      totalPages: Math.ceil(totalUsers / limit),
      totalUsers,
      // usersPerPage: limit
    })
  );
});

exports.ViewStaff = asyncHandler(async (req, res) => {
  const staff = await User.findById(req.params.id);
  if (!staff) {
    return res.status(200).json(new ApiResponse(false, "staff not found"));
  }
  return res
    .status(200)
    .json(new ApiResponse(true, "staff fetch Successfully", staff));
});

exports.deleteStaff = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(200).json({ status: false, message: "staff not found" });
    }
    res
      .status(200)
      .json({ status: true, message: "staff account deleted successfully" });
  } catch (error) {
    res.status(200).json({ status: false, message: error.message });
  }
};
