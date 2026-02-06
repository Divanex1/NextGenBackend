const User = require("../../models/user.model");
const bcrypt = require("bcryptjs");
const ApiResponse = require("../../utils/response");
const asyncHandler = require("../../utils/asyncHandler");
 

exports.vandorStore = asyncHandler(async (req, res) => {
  let { first_name, business_email, business_mobile_number, business_name ,address,GST_number,brand
    ,dealer_code,country,state,city,pinCode,personal_details
  } = req.body;
   
  if (!business_email) {
    return res.status(200).json(new ApiResponse(false, "business_email is require", {}));
  }
  if (!business_mobile_number) {
    return res
      .status(200)
      .json(new ApiResponse(false, "business_mobile_number is require", {}));
  }
  if (!business_name) {
    return res
      .status(200)
      .json(new ApiResponse(false, "business_name is require", {}));
  }
  if (!address) {
    return res
      .status(200)
      .json(new ApiResponse(false, "address is require", {}));
  }
  if (!GST_number) {
    return res
      .status(200)
      .json(new ApiResponse(false, "GST_number is require", {}));
  }
  if (!brand) {
    return res
      .status(200)
      .json(new ApiResponse(false, "brand is require", {}));
  }
  if (!dealer_code) {
    return res
      .status(200)
      .json(new ApiResponse(false, "dealer_code is require", {}));
  }
  if (!country) {
    return res
      .status(200)
      .json(new ApiResponse(false, "country is require", {}));
  }
  if (!state) {
    return res
      .status(200)
      .json(new ApiResponse(false, "country is require", {}));
  }
  if (!city) {
    return res
      .status(200)
      .json(new ApiResponse(false, "country is require", {}));
  }
  if (!personal_details) {
    return res
      .status(200)
      .json(new ApiResponse(false, "personal_details is require", {}));
  }
  if (!personal_details.first_name ||!personal_details.gender ||!personal_details.last_name ||!personal_details.email) {
    return res
      .status(200)
      .json(new ApiResponse(false, "personal_details is  all fields require", {}));
  }

  let userExist = await User.findOne({ mobile_number : business_mobile_number });

  if (userExist) {
    return res
      .status(200)
      .json(new ApiResponse(false, "vendor alreday Exist with this details", {}));
  }

    await User.create({
    vender_details:req.body,
    first_name:personal_details?.first_name,
    last_name:personal_details?.last_name,
    email:personal_details?.email,
    gender:personal_details?.gender,
    country_code:personal_details?.country_code,
    mobile_number:business_mobile_number,
    ...req.body,
    user_type : "vendor",
    role : "vendor",
    otp: 1234,
  });
 
  return res
    .status(200)
    .json(new ApiResponse(true, "vendor create successfully", {}));
});


exports.updateVendor = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(200).json(
      new ApiResponse(false, "Vendor id is required", {})
    );
  }

  const vendor = await User.findOne({ _id: id, user_type: "vendor" });

  if (!vendor) {
    return res.status(200).json(
      new ApiResponse(false, "Vendor not found", {})
    );
  }

  /* ============================
     🔹 PERSONAL DETAILS PARSE
  ============================ */
  let parsedPersonalDetails = {};
  if (req.body.personal_details) {
    try {
      parsedPersonalDetails =
        typeof req.body.personal_details === "string"
          ? JSON.parse(req.body.personal_details)
          : req.body.personal_details;
    } catch (error) {
      return res.status(200).json(
        new ApiResponse(false, "Invalid personal_details JSON", {})
      );
    }
  }

  /* ============================
     🔹 BOOLEAN FIX
  ============================ */
  let isVendorActive;
  if (req.body.isVendorActive !== undefined) {
    isVendorActive =
      req.body.isVendorActive === true ||
      req.body.isVendorActive === "true";
  }

  /* ============================
     🔹 UPDATE DATA BUILD
  ============================ */
  const updatedData = {
    /* ---------- PERSONAL (User fields) ---------- */
    ...(parsedPersonalDetails.first_name && {
      first_name: parsedPersonalDetails.first_name
    }),
    ...(parsedPersonalDetails.last_name && {
      last_name: parsedPersonalDetails.last_name
    }),
    ...(parsedPersonalDetails.email && {
      email: parsedPersonalDetails.email
    }),
    ...(parsedPersonalDetails.gender && {
      gender: parsedPersonalDetails.gender
    }),
    ...(parsedPersonalDetails.country_code && {
      country_code: parsedPersonalDetails.country_code
    }),
    ...(parsedPersonalDetails.mobile_number && {
      mobile_number: parsedPersonalDetails.mobile_number
    }),
    ...(parsedPersonalDetails.pinCode && {
      pinCode: parsedPersonalDetails.pinCode
    }),
    ...(parsedPersonalDetails.address && {
      address: parsedPersonalDetails.address
    }),

    /* ---------- BUSINESS ---------- */
    ...(req.body.business_email && {
      business_email: req.body.business_email
    }),
    ...(req.body.business_mobile_number && {
      business_mobile_number: req.body.business_mobile_number
    }),
    ...(req.body.business_name && {
      business_name: req.body.business_name
    }),
    ...(req.body.GST_number && {
      GST_number: req.body.GST_number
    }),
    ...(req.body.brand && {
      brand: req.body.brand
    }),
    ...(req.body.dealer_code && {
      dealer_code: req.body.dealer_code
    }),
    ...(req.body.country && {
      country: req.body.country
    }),
    ...(req.body.state && {
      state: req.body.state
    }),
    ...(req.body.city && {
      city: req.body.city
    }),

    /* ---------- STATUS ---------- */
    ...(typeof isVendorActive === "boolean" && {
      isVendorActive
    }),

    /* ---------- SNAPSHOT (SAFE) ---------- */
    vendor_details: {
      business_email: req.body.business_email,
      business_mobile_number: req.body.business_mobile_number,
      business_name: req.body.business_name,
      address: req.body.address,
      GST_number: req.body.GST_number,
      brand: req.body.brand,
      dealer_code: req.body.dealer_code,
      country: req.body.country,
      state: req.body.state,
      city: req.body.city
    }
  };

  /* ============================
     🔹 UPDATE QUERY
  ============================ */
  await User.updateOne(
    { _id: vendor._id },
    { $set: updatedData }
  );

  return res.status(200).json(
    new ApiResponse(true, "Vendor updated successfully", {})
  );
});





// exports.updateVendor = asyncHandler(async (req, res) => {
//   const {
//     first_name,
//     business_email,
//     business_mobile_number,
//     business_name,
//     address,
//     GST_number,
//     brand,
//     dealer_code,
//     country,
//     state,
//     city,
//     pinCode,
//     personal_details
//   } = req.body;

//   // Validate business_mobile_number for identifying the vendor
//   if (!business_mobile_number) {
//     return res
//       .status(200)
//       .json(new ApiResponse(false, "business_mobile_number is required", {}));
//   }

//   const vendor = await User.findOne({
//     mobile_number: business_mobile_number,
//     user_type: "vendor",
//   });

//   if (!vendor) {
//     return res
//       .status(200)
//       .json(new ApiResponse(false, "Vendor not found with this mobile number", {}));
//   }

//   // Prepare updated data
//   const updatedData = {
//     ...(personal_details?.first_name && { first_name: personal_details.first_name }),
//     ...(personal_details?.last_name && { last_name: personal_details.last_name }),
//     ...(personal_details?.email && { email: personal_details.email }), 
//     ...(personal_details?.gender && { gender: personal_details.gender }),
//     ...(personal_details?.country_code && { country_code: personal_details.country_code }),
//     ...(business_email && { business_email }),
//     ...(business_name && { business_name }),
//     ...(address && { address }),
//     ...(GST_number && { GST_number }),
//     ...(brand && { brand }),
//     ...(dealer_code && { dealer_code }),
//     ...(country && { country }),
//     ...(state && { state }),
//     ...(city && { city }),
//     ...(pinCode && { pinCode }),
//     vender_details: req.body,
//   };

//   await User.updateOne({ _id: vendor._id }, { $set: updatedData });

//   return res
//     .status(200)
//     .json(new ApiResponse(true, "Vendor updated successfully", {}));
// });


exports.vendorList = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  // Build filter query
  const filter = { user_type: "vendor" };
  if (req.query.name) {
    filter.$or = [
      { first_name: { $regex: req.query.name, $options: "i" } },
      { last_name: { $regex: req.query.name, $options: "i" } }
    ];
  }
  if (req.query.status) filter.status = req.query.status;
  if (req.query.country) filter["vender_details.country"] = { $regex: req.query.country, $options: "i" };
  if (req.query.state) filter["vender_details.state"] = { $regex: req.query.state, $options: "i" };
  if (req.query.city) filter["vender_details.city"] = { $regex: req.query.city, $options: "i" };

  const users = await User.find(filter)
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });

  const totalUsers = await User.countDocuments(filter);

  return res.status(200).json(
    new ApiResponse(true, "vendor-list", {
      vendor: users,
      currentPage: page,
      totalPages: Math.ceil(totalUsers / limit),
      totalUsers,
    })
  );
});

exports.vendorView = asyncHandler(async (req, res) => {
  const vendor = await User.findById(req.params.id);
  if (!vendor) {
    return res.status(200).json(new ApiResponse(false, "vendor not found"));
  }
  if (vendor.user_type !== "vendor") {
    return res.status(200).json(new ApiResponse(false, "there is no vendor available with this detail"));
  }
  return res
    .status(200)
    .json(new ApiResponse(true, "Vendor fetch Successfully", vendor));
});

exports.deleteVendor = async (req, res) => {
  
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(200).json({ status: false, message: "vendor not found" });
    }
    if (user.user_type !== "vendor") {
      return res.status(200).json(new ApiResponse(false, "there is no vendor available with this detail"));
    }
    res
      .status(200)
      .json({ status: true, message: "vendor account deleted successfully" });
};

exports.vendorActive = async (req, res) => {
  const { id } = req.params;

  const vendor = await User.findById(id);
  if (!vendor) {
    return res.status(404).json({ status: false, message: "Vendor not found" });
  }

//   if (vendor.user_type !== "vendor") {
//     return res.status(400).json({ status: false, message: "User is not a vendor" });
//   }

  const updatedVendor = await User.findByIdAndUpdate(
    id,
    { isVendorActive: !vendor.isVendorActive },
    { new: true }
  );

  const message = updatedVendor.isVendorActive
    ? "Vendor activated successfully"
    : "Vendor deactivated successfully";

  return res.status(200).json({
    status: true,
    message,
    data: { isVendorActive: updatedVendor.isVendorActive },
  });
};


exports.vendorStatusChange = async (req, res) => {
  const { id } = req.params;

  const vendor = await User.findById(id);
  if (!vendor) {
    return res.status(404).json({ status: false, message: "Vendor not found" });
  }

  // if (vendor.user_type !== "vendor") {
  //   return res.status(400).json({ status: false, message: "User is not a vendor" });
  // }

  const status = req.body.status

  const updatedVendor = await User.findByIdAndUpdate(
    id,
    {
      status: status
    },
    { new: true }
  );

  const message = "Vendor "+status+" and approved successfully";

  return res.status(200).json({
    status: true,
    message,
    data: {
      isVendorActive: updatedVendor.isVendorActive,
      status: updatedVendor.status
    },
  });
};


exports.StatusPendingvendorList = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const users = await User.find({ user_type: "vendor", status: "pending" })
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });

  const totalUsers = await User.countDocuments({ user_type: "vendor", status: "pending" });

  return res.status(200).json(
    new ApiResponse(true, "Pending vendor list", {
      vendor: users,
      currentPage: page,
      totalPages: Math.ceil(totalUsers / limit),
      totalUsers,
    })
  );
});


exports.StaffList = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;
  let users = await User.find({user_type:"staff"})
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });
  const totalUsers = await User.countDocuments({user_type:"staff"});
  return res.status(200).json(
    new ApiResponse(true, "staff-list", {
      vendor:users,
      currentPage: page,
      totalPages: Math.ceil(totalUsers / limit),
      totalUsers,
      // usersPerPage: limit
    })
  );
});


