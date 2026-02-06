const CMS = require('../../models/cmsModel');
const slugify = require('slugify');

// Create or Update CMS Page
exports.createCMS = async (req, res) => {
    const { title, content } = req.body;
    const slug = slugify(title, { lower: true, strict: true });

    try {
        let existingPage = await CMS.findOne({ title });
        if (existingPage) {
            return res.status(400).json({ status: false, message: "Title already exists. Please choose a different title." });
        }

        const newCMSPage = new CMS({ title, slug, content });
        await newCMSPage.save();
        // console.log(newCMSPage)
        return res.status(200).json({ status: true, message: "CMS created", data: newCMSPage });

    } catch (error) {
        res.status(500).json({ status: false, message: "Server Error", error });
    }
};

// Get CMS Page by Slug
exports.getCMSBySlug = async (req, res) => {
    try {
        const cmsPage = await CMS.findOne({ slug: req.params.slug });
        if (!cmsPage) {
            return res.status(404).json({ status: false, message: "CMS not found" });
        }
        res.status(200).json({ status: true, data: cmsPage });
    } catch (error) {
        res.status(500).json({ status: false, message: "Server Error", error });
    }
};

// Update CMS Page
exports.updateCMS = async (req, res) => {
    const { slug } = req.params;
    const { title, content } = req.body;

    try {
        let cmsPage = await CMS.findOne({ slug });
        if (!cmsPage) {
            return res.status(404).json({ status: false, message: "CMS page not found" });
        }

        cmsPage.title = title;
        cmsPage.content = content;
        await cmsPage.save();

        return res.status(200).json({ status: true, message: "CMS updated successfully", data: cmsPage });
    } catch (error) {
        res.status(500).json({ status: false, message: "Server Error", error });
    }
};

// Get All CMS Pages
exports.getAllCMS = async (req, res) => {
    try {
        const cmsPages = await CMS.find();
        res.status(200).json({ status: true, data: cmsPages });
    } catch (error) {
        res.status(500).json({ status: false, message: "Server Error", error });
    }
};

// Get CMS Pages with Status True
exports.getActiveCMS = async (req, res) => {
    try {
        let activePages = await CMS.find({ status: true });
        return res.status(200).json({ status: true, message: "Active CMS pages fetched successfully", data: activePages });
    } catch (error) {
        res.status(500).json({ status: false, message: "Server Error", error });
    }
};

// Change CMS Page Status
exports.toggleCMSStatus = async (req, res) => {
    const { slug } = req.params;
    const { status } = req.body;

    try {
        let cmsPage = await CMS.findOne({ slug });
        if (!cmsPage) {
            return res.status(404).json({ status: false, message: "CMS page not found" });
        }

        cmsPage.status = status;
        await cmsPage.save();

        return res.status(200).json({ status: true, message: "CMS status updated successfully", data: cmsPage });
    } catch (error) {
        res.status(500).json({ status: false, message: "Server Error", error });
    }
};


// Delete CMS Page
exports.deleteCMS = async (req, res) => {
    try {
        const cmsPage = await CMS.findOneAndDelete({ slug: req.params.slug });
        if (!cmsPage) {
            return res.status(404).json({ status: false, message: "CMS not found" });
        }
        res.status(200).json({ status: true, message: "CMS deleted" });
    } catch (error) {
        res.status(500).json({ status: false, message: "Server Error", error });
    }
};
