const About = require("../../models/aboutModel");

// Get About Data
exports.getAbout = async (req, res) => {
    try {
        const about = await About.findOne();
        res.status(200).json({ status: true, data: about });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};

// Create About Data
exports.createAbout = async (req, res) => {
    try {
        const { title, description } = req.body;
        const about = new About({ title, description });
        await about.save();
        res.status(200).json({ status: true, message: "About section created successfully", data: about });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};

// Get Single About
exports.getAboutById = async (req, res) => {
    try {
        const about = await About.findById(req.params.id);
        res.status(200).json({ status: true, data: about });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};

// Update About
exports.updateAbout = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description } = req.body;

        const updateData = { title, description };
        const updatedAbout = await About.findByIdAndUpdate(
            id,
            updateData,
            { new: true } // Returns updated document
        );

        res.status(200).json({ status: true, message: "About section updated successfully", data: updatedAbout });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};

// Delete About Data
exports.deleteAbout = async (req, res) => {
    try {
        await About.deleteMany();
        res.status(200).json({ status: true, message: "About section deleted" });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }

};
