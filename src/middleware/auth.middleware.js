const jwt = require('jsonwebtoken');
const User = require("../models/user.model")
const authMiddleware =  (role)=> async (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');

  if (!token) {
    return res.status(200).json({ status :false,message: 'Access denied. No token provided.' });
  }

  try {
      
    const decoded = jwt.verify(token, process.env.JWTKEY);
    let users=await User.findById(decoded?._id)
    if(!users) return  res.status(200).json({ status :false,message: 'Invalid token (user not found)' });
   
    
    if(users.role == "admin") {
      req.user = users;
      return next()
  }
    if (users.role !== role) return res.status(200).json({ status :false ,message: "you no access to this route" });
    req.user = users;
    next();
  } catch (error) {
    console.log(error);
    res.status(200).json({ status :false,message: 'Invalid token' });
  }
};
const verifyToken = async (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
 
  if (!token) {
    return res.status(200).json({ status :false,message: 'Access denied. No token provided.' });
  }
  try {   
    const decoded = jwt.verify(token, process.env.JWTKEY);
    let users=await User.findById(decoded?._id)
   
    if(!users) return  res.status(200).json({ status :false,message: 'Invalid token (user not found)' });
    req.user = users;
    next();
  } catch (error) {
    console.log(error);
    res.status(200).json({ status :false,message: 'Invalid token' });
  }
};

module.exports ={ authMiddleware,verifyToken};  