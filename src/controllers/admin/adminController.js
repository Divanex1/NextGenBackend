const TrafficLog = require('../../models/TrafficLog');
const User = require("../../models/user.model");
let Product = require("../../models/product.model")

exports.Dashboard = async (req, res) => {
    try {
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);

        const endOfDay = new Date();
        endOfDay.setHours(23, 59, 59, 999);

        const uniqueIpCount = await TrafficLog.aggregate([
            {
                $match: {
                    timestamp: {
                        $gte: startOfDay,
                        $lte: endOfDay
                    }
                }
            },
            {
                $group: {
                    _id: "$ip" // Get unique IPs
                }
            },
            {
                $count: "uniqueIpCount" // Count unique IPs
            }
        ]);
            const data = {};
            data.total_traffic = uniqueIpCount[0]?.uniqueIpCount || 0


            const totalUsers = await User.countDocuments({ user_type: "user" });
            data.total_user = totalUsers;


            const totalVendors = await User.countDocuments({ user_type: "vendor" });
            data.total_vendor = totalVendors;


            const totalProducts = await Product.countDocuments();
            data.total_product = totalProducts;

        res.status(200).json({
            status: true,
            message: "Today's unique IP traffic count",
            data
        });

    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};
