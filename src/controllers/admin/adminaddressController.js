const AdminAddress = require('../../models/adminaddressModel');

// Create Address Api
exports.createAddress = async (req, res) => {
    try {
        const { address, email, mobile, social_link1, social_link2, social_link3, social_link4, social_link5, callTime, chatTime } = req.body;
        // Validate required fields
        if (!address || !email || !mobile) {
            return res.status(400).json({ status: false, message: "Address, email, and mobile are required." });
        }

        // Validate callTime and chatTime format (optional but recommended)
        if (callTime && (!callTime.start || !callTime.end)) {
            return res.status(400).json({ status: false, message: "Invalid callTime format. Must include start and end." });
        }

        if (chatTime && (!chatTime.start || !chatTime.end)) {
            return res.status(400).json({ status: false, message: "Invalid chatTime format. Must include start and end." });
        }
        const addressdata = new AdminAddress({ address, email, mobile, social_link1, social_link2, social_link3, social_link4, social_link5, callTime, chatTime });
        await addressdata.save();
        res.status(200).json({ status: true, message: "Adrress created successfully", data: addressdata })
    } catch (error) {
        res.status(500).json({ status: false, message: error.message })
    }
}

// Get Address Api
exports.getAddress = async (req, res) => {
    try {
        const addressdata = await AdminAddress.find();
        res.status(200).json({ status: true, message: "Address fetch successfully", data: addressdata })
    } catch (error) {
        res.status(500).json({ status: false, message: error.message })
    }
}

// Get Address by Id
exports.getAddressById = async (req, res) => {
    try {
        const id = req.params.id;
        const addressdata = await AdminAddress.findById(id);
        if (!addressdata) {
            return res.status(404).json({ status: false, message: "Address not found" });
        }
        res.status(200).json({ status: true, message: "Address fetch successfully", data: addressdata })
    } catch (error) {
        res.status(500).json({ status: false, message: error.message })
    }
}

// Update Address by Id
exports.addressUpdate = async (req, res) => {
    try {
        const id = req.params.id;
        const addressdata = await AdminAddress.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
        if (!addressdata) {
            return res.status(404).json({ status: false, message: "Address not found" });
        }
        res.status(200).json({ status: true, message: "Address updated successfully", data: addressdata })
    } catch (error) {
        res.status(500).json({ status: false, message: error.message })
    }
}

// Get Address Delete Api
exports.addressDelete = async (req, res) => {
    try {
        const id = req.params.id;
        const addressdata = await AdminAddress.findByIdAndDelete(id);
        if (!addressdata) {
            return res.status(404).json({ status: false, message: "Address not found" });
        }
        res.status(200).json({ status: true, message: "Address deleted successfully", data: addressdata })
    } catch (error) {
        res.status(500).json({ status: false, message: error.message })
    }
}

