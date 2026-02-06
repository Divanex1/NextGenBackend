const Complaint = require('../models/Complaint');

const BASE_URL = process.env.BASE_URL
// Create a new complaint
exports.createComplaint = async (req, res) => {
  try {
    const { title, description, role } = req.body;
    const image = req.file ? req.file.filename : null;
    const user_id = req.user._id;

    const complaint = new Complaint({ title, description, image, role, user_id });
    await complaint.save();
    return res.status(200).json({status: true,message:"Complaint created","data":complaint});
  } catch (error) {
    return res.status(500).json({status: false,message:error.message,"data":{}});
  }
};


exports.userComplaint = async (req, res) => {
    try {
      const page = parseInt(req.query.page) || 1;     // Default to page 1
      const limit = parseInt(req.query.limit) || 10;  // Default to 10 per page
      const skip = (page - 1) * limit;
  
      const total = await Complaint.countDocuments({ role: "user" });
  
      const complaints = await Complaint.find({ role: "user" })
        .sort({ _id: -1 }) // Order by ID descending
        .skip(skip)
        .limit(limit)
        .populate('user_id', 'name email');
  
      const complaintsWithImageURL = complaints.map(c => {
        const complaint = c.toObject();
        if (complaint.image) {
          complaint.image = BASE_URL + '/' + complaint.image;
        }
        return complaint;
      });
  
      return res.status(200).json({
        status: true,
        message: "Complaint get success",
        data: complaintsWithImageURL,
        pagination: {
          total,
          page,
          limit,
          pages: Math.ceil(total / limit)
        }
      });
    } catch (error) {
      return res.status(500).json({
        status: false,
        message: error.message,
        data: {}
      });
    }
  };


exports.vendorComplaint = async (req, res) => {
    try {
      const page = parseInt(req.query.page) || 1;     // Default to page 1
      const limit = parseInt(req.query.limit) || 10;  // Default to 10 per page
      const skip = (page - 1) * limit;
  
      const total = await Complaint.countDocuments({ role: "vendor" });
  
      const complaints = await Complaint.find({ role: "vendor" })
        .sort({ _id: -1 }) // Order by ID descending
        .skip(skip)
        .limit(limit)
        .populate('user_id', 'name email');
  
      const complaintsWithImageURL = complaints.map(c => {
        const complaint = c.toObject();
        if (complaint.image) {
          complaint.image = BASE_URL + '/' + complaint.image;
        }
        return complaint;
      });
  
      return res.status(200).json({
        status: true,
        message: "Complaint get success",
        data: complaintsWithImageURL,
        pagination: {
          total,
          page,
          limit,
          pages: Math.ceil(total / limit)
        }
      });
    } catch (error) {
      return res.status(500).json({
        status: false,
        message: error.message,
        data: {}
      });
    }
  };

// Get all complaints
exports.getComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find().populate('user_id', 'name email');

    // Map complaints to include full image URL
    const complaintsWithImageURL = complaints.map(c => {
      const complaint = c.toObject(); // Convert Mongoose doc to plain object
      if (complaint.image) {
        complaint.image = BASE_URL +'/'+ complaint.image;
      }
      return complaint;
    });
    return res.status(200).json({status: true,message:"Complaint get success","data":complaintsWithImageURL});
  } catch (error) {
   return res.status(500).json({status: false,message:error.message,"data":{}});
  }
};


exports.getComplaints = async (req, res) => {
    try {
      const page = parseInt(req.query.page) || 1;     // Default to page 1
      const limit = parseInt(req.query.limit) || 10;  // Default to 10 per page
      const skip = (page - 1) * limit;
  
      const total = await Complaint.countDocuments();
  
      const complaints = await Complaint.find()
        .sort({ _id: -1 }) // Order by ID descending
        .skip(skip)
        .limit(limit)
        .populate('user_id', 'name email');
  
      const complaintsWithImageURL = complaints.map(c => {
        const complaint = c.toObject();
        if (complaint.image) {
          complaint.image = BASE_URL + '/' + complaint.image;
        }
        return complaint;
      });
  
      return res.status(200).json({
        status: true,
        message: "Complaint get success",
        data: complaintsWithImageURL,
        pagination: {
          total,
          page,
          limit,
          pages: Math.ceil(total / limit)
        }
      });
    } catch (error) {
      return res.status(500).json({
        status: false,
        message: error.message,
        data: {}
      });
    }
  };


  exports.myallComplaint = async (req,res) => {
    try {
        const page = parseInt(req.query.page) || 1;     // Default to page 1
        const limit = parseInt(req.query.limit) || 10;  // Default to 10 per page
        const skip = (page - 1) * limit;
    
        const total = await Complaint.countDocuments({"user_id":req.user._id});
    
        const complaints = await Complaint.find({"user_id":req.user._id})
          .sort({ _id: -1 }) // Order by ID descending
          .skip(skip)
          .limit(limit)
          .populate('user_id', 'name email');
    
        const complaintsWithImageURL = complaints.map(c => {
          const complaint = c.toObject();
          if (complaint.image) {
            complaint.image = BASE_URL + '/' + complaint.image;
          }
          return complaint;
        });
    
        return res.status(200).json({
          status: true,
          message: "Complaint get success",
          data: complaintsWithImageURL,
          pagination: {
            total,
            page,
            limit,
            pages: Math.ceil(total / limit)
          }
        });
      } catch (error) {
        return res.status(500).json({
          status: false,
          message: error.message,
          data: {}
        });
      }
  }

// Get a single complaint
exports.getComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id).populate('user_id');
    if (!complaint) return res.status(404).json({status: false,message:'Complaint not found',"data":{}});
    const complaintObj = complaint.toObject();
    if (complaintObj.image) {
      complaintObj.image = BASE_URL + '/' + complaintObj.image;
    }
    return res.status(200).json({status: true,message:"Complaint get success","data":complaintObj});
  } catch (error) {
   return res.status(500).json({status: false,message:error.message,"data":{}});
  }
};

// Delete a complaint
exports.deleteComplaint = async (req, res) => {
  try {
    const result = await Complaint.findByIdAndDelete(req.params.id);
    if (!result) return res.status(404).json({status: false,message:'Complaint not found',"data":{}});
    return res.status(200).json({status: true,message:"Complaint deleted","data":{}});
  } catch (error) {
   return res.status(500).json({status: false,message:error.message,"data":{}});
  }
};
