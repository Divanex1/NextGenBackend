const Contactus = require("../../models/contactModel")

// Add Contact Form Api
exports.createContact = async (req, res) => {
    try {
        // const { firstName, lastName, email, message } = req.body;
        //     const lastame = lastName;
        //     console.log(firstName)
        // const contact = new Contactus(firstName, lastame, email, message);
        // await contact.save();
         const contact = await Contactus.create(req.body);   
        return res.status(200).json({ status: true, message: "Form submitted successfully!" })
    } catch (error) {
        res.status(500).json({ status: false, message: error.message })
    }
}

// Get Contact Form Api
exports.getContact = async (req, res) => {
    try {
        const contact = new Contactus.find();
        return res.status(200).json({ status: true, message: "Form fetch successfully!", data: contact })
    } catch (error) {
        res.status(500).json({ status: false, message: error.message })
    }
}