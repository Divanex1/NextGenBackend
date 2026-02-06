
process.env.AWS_EC2_METADATA_DISABLED = "true";

const express = require("express")
const database=require("./database/database")
const cors = require ("cors")
const {authMiddleware} = require("./src/middleware/auth.middleware")
const app=express();


const allowedOrigins = ['http://13.235.172.209:9001','http://13.235.172.209:9002','http://13.235.172.209:9003','http://localhost:3006','http://localhost:3007','http://localhost:3000','http://veghdoot.com','http://www.veghdoot.com','http://admin.veghdoot.com','http://vendor.veghdoot.com']; // Your frontend origin(s)

app.use(cors({
  origin: function(origin, callback) {
    // allow requests with no origin like curl/postman
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) === -1) {
      const msg = 'The CORS policy for this site does not allow access from the specified Origin.';
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  },
  credentials: true, // Allow credentials (cookies, authorization headers)
}));

const logTraffic = require('./src/middleware/logTraffic');
app.use(logTraffic);  // Logs every request automatically
require('dotenv').config()
database();
// require('./src/jobs/lowInventoryChecker');

const http = require("http");
const { Server } = require("socket.io");
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  }
});

// UserId -> SocketID map
const connectedUsers = {};

// Socket.IO logic
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("register", ({ userId }) => {
    console.log(`Registering user ${userId} with socket ${socket.id}`);
    connectedUsers[userId] = socket.id;
    console.log("Registered:", userId);
  });

  socket.on("disconnect", () => {
    for (const [userId, socketId] of Object.entries(connectedUsers)) {
      if (socketId === socket.id) {
        delete connectedUsers[userId];
        break;
      }
    }
    console.log("User disconnected:", socket.id);
  });
});

// Global function to send notification
const sendNotification = (userId, data) => {
  const socketId = connectedUsers[userId];
  console.log("socketId",socketId)
  if (socketId) {
    io.to(socketId).emit("notification-count", data);
    io.to(socketId).emit("notification", data);
  }
};

// Make available across routes/controllers
// app.set("sendNotification", sendNotification);
app.use((req, res, next) => {
    // console.log(req)
  req.sendNotification = sendNotification;
  next();
});


// middleWare
app.use(express.json());
app.use(cors());


// Example simple auth middleware for demo (adds userId in req.user)
app.use(async (req, res, next) => {
  // For demo purposes, assume user with id in header "x-user-id"
  const userId = req.header('x-user-id');
  if (userId) {
    req.user = await User.findById(userId);
  }
  next();
});

app.use(express.static("src/uploads/profileImg"))
// Serve static files from the 'uploads' directory

const path=require("path")
app.use('/uploads', express.static(path.join(__dirname, 'src/uploads')));


const staticPaths = [
    "src/uploads/profileImg",
    "src/uploads/bannerImg",
    "src/uploads/blogImg",
    "src/uploads/brandImg",
    "src/uploads/categoryImg",
    "src/uploads/productImg",
    "src/uploads/complaint",
    "src/uploads/excel",
 ];
  staticPaths.forEach(path => app.use(express.static(path)));
 
 
const adminUserRoute = require("./src/routes/admin/user.route")
const brandRoute=require("./src/routes/admin/brand.route")
const categoryRoute=require("./src/routes/admin/category.router")
const blogRoute=require("./src/routes/admin/blog.router")
const bannerRoute=require("./src/routes/admin/banner.router")
const bikeRoute=require("./src/routes/admin/bike.router")
const productRoute=require("./src/routes/admin/product.router")
const vendorRoute=require("./src/routes/admin/vendor.route")
const staffRoute=require("./src/routes/admin/staff.route")
const prermissionRoute = require("./src/routes/admin/permission.router")
const faqRoutes = require("./src/routes/admin/faqRoutes")
const cmsRoutes = require("./src/routes/admin/cmsRoutes")
const aboutRoutes = require("./src/routes/admin/aboutRoutes")
const adminaddressRoutes = require("./src/routes/admin/adminaddressRoutes")
const adminDashboard = require("./src/routes/admin/adminRoutes")
const adminOrderRoutes = require("./src/routes/admin/orderRoutes")
const projectSettingController = require('./src/routes/admin/projectSettingRoutes');
const Notification = require('./src/routes/admin/notificationRoutes');
const CountryRoutes = require('./src/routes/admin/CountryRoutes');
const StateRoutes = require('./src/routes/admin/stateRoutes');
const CityRoutes = require('./src/routes/admin/cityRoutes');


//routes user
const userAuth =require("./src/routes/website/auth.routes")
const addressRouter=require("./src/routes/website/address.route")
const wishListRoute=require("./src/routes/website/wishlist.route")
const cartRoute=require("./src/routes/website/cart.route")

//routes vendor
const productRouteVendor =require("./src/routes/vendor/vendorProduct.router")
const reviewRoutes = require('./src/routes/admin/reviewRoutes');
const complaintRoutes = require('./src/routes/complaintRoutes');
const vendorOrderRoutes = require("./src/routes/vendor/orderRoutes")


//Website
const WebsiteHome = require('./src/routes/website/home.route');
const adminTrafficRoutes = require('./src/routes/admin/adminTrafficRoutes');
const cartRoutes = require("./src/routes/website/cart.route");
const orderRoutes = require("./src/routes/website/order.route");
const WebsiteRoutes = require("./src/routes/website/website.routes");

// admin
app.use("/api/v1/admin", adminUserRoute); //user-create
app.use("/api/v1/admin", brandRoute); //brand-create
app.use("/api/v1/admin", categoryRoute);
app.use("/api/v1/admin", blogRoute);
app.use("/api/v1/admin", bannerRoute);
app.use("/api/v1/admin", bikeRoute);
app.use("/api/v1/admin", productRoute);
app.use("/api/v1/admin", vendorRoute);
app.use("/api/v1/admin", staffRoute);
app.use("/api/v1/admin", prermissionRoute);
app.use("/api/v1/admin", faqRoutes);
app.use("/api/v1/admin", cmsRoutes);
app.use("/api/v1/admin", aboutRoutes);
app.use("/api/v1/admin", adminaddressRoutes);
app.use('/api/v1/reviews', reviewRoutes);
app.use('/api/v1/admin/traffic', adminTrafficRoutes);
app.use('/api/v1/admin',adminDashboard);
app.use("/api/v1/admin",adminOrderRoutes);
app.use("/api/v1/admin",projectSettingController);
app.use("/api/v1/admin/notification",Notification);
app.use("/api/v1/admin/countries",CountryRoutes);
app.use("/api/v1/admin/states",StateRoutes);
app.use("/api/v1/admin/cities",CityRoutes);

 
// vendor
app.use("/api/v1/vendor", productRouteVendor);
app.use("/api/v1/vendor-order", vendorOrderRoutes);


// website  
app.use("/api/v1/auth",userAuth) 
app.use("/api/v1/user",addressRouter) 
app.use("/api/v1/user", wishListRoute);
app.use("/api/v1/user", cartRoute);
app.use("/api/v1/website", WebsiteHome);
app.use("/api/v1/complaint", complaintRoutes);
app.use("/api/v1/order", orderRoutes);
app.use("/api/v1/website", WebsiteRoutes);




app.get("/",(req,res)=>{
 res.json({"status" :true , message :"next-gen server run sucessfully"})
});
 

app.all("*", (req, res) => {
    res.status(404).json({
        status: false,
        msg: "Page not found"
    });
});




let port = process.env.PORT
console.log("PORT",port)
// app.listen(port, () => {
//     console.log(`Example app listening on port ${port}`)
// })
server.listen(port, () => {
  console.log(`🚀 Server + WebSocket running on port ${port}`);
});