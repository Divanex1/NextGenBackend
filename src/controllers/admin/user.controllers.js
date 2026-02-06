const User = require("../../models/user.model");
const bcrypt = require("bcryptjs");
const ApiResponse = require("../../utils/response");
const asyncHandler = require("../../utils/asyncHandler");
 

exports.registerUser = asyncHandler(async (req, res) => {
  let { first_name, email, mobile_number, password,country_code } = req.body;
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
    $or: [{ email: email }, { mobile_number: mobile_number }],
  });

  if (userExist) {
    return res
      .status(200)
      .json(new ApiResponse(false, "user alreday Exist with this details", {}));
  }

  let createUser = await User.create({
    ...req.body,
    profile_img: imgName,
    password: hash,
    showPassword: newpass,
    user_type : "user",
    otp: 1234,
  });
  // let  token = jwt.sign({ _id:createUser?._id}, process.env.JWTKEY);
  return res
    .status(200)
    .json(new ApiResponse(true, "Register successfully", {}));
});

exports.updateUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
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

exports.UserList = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;
  let users = await User.find({user_type:"user"})
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });
  const totalUsers = await User.countDocuments({user_type:"user"});
  return res.status(200).json(
    new ApiResponse(true, "userList", {
      users,
      currentPage: page,
      totalPages: Math.ceil(totalUsers / limit),
      totalUsers,
      // usersPerPage: limit
    })
  );
});

exports.UserView = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    return res.status(200).json(new ApiResponse(false, "User not found"));
  }
  return res
    .status(200)
    .json(new ApiResponse(true, "User fetch Successfully", user));
});

exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(200).json({ status: false, message: "User not found" });
    }

    res
      .status(200)
      .json({ status: true, message: "User account deleted successfully" });
  } catch (error) {
    res.status(200).json({ status: false, message: error.message });
  }
};
