const FAQ = require('../../models/faqModel')

// Create FAQ Api
exports.createFAQ = async (req, res) => {
    try {
        const faq = new FAQ(req.body);
        await faq.save();
        return res.status(200).json({ status: true, message: "FAQ added successfully" });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
}

// Get FAQ Api
exports.getFAQ = async (req, res) => {
    try {
        const faq = await FAQ.find();
        return res.status(200).json({ status: true, message: "FAQ Fetch successfully", data: faq });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
}

// Get Single FAQ
exports.getFAQById = async (req, res) => {
    try {
        const faq = await FAQ.findById(req.params.id);
        res.status(200).json({ status: true, data: faq });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};

// Update FAQ
exports.updateFAQ = async (req, res) => {
    try {
        await FAQ.findByIdAndUpdate(req.params.id, req.body);
        res.status(200).json({ status: true, message: "FAQ updated successfully" });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};

// Delete FAQ
exports.deleteFAQ = async (req, res) => {
    try {
        await FAQ.findByIdAndDelete(req.params.id);
        res.status(200).json({ status: true, message: "FAQ deleted successfully" });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};
