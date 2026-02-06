const express = require("express")
const database=require("./database/database")
const cors = require ("cors")
const {authMiddleware} = require("./src/middleware/auth.middleware")
const app=express();
const logTraffic = require('./src/middleware/logTraffic');
app.use(logTraffic);  // Logs every request automatically
require('dotenv').config()
database();
require('./src/jobs/lowInventoryChecker');


// middleWare
app.use(express.json());
app.use(cors());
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




let port =process.env.PORT
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})