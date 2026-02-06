const Country = require("../models/Country");


// Get countries with filter & pagination
exports.getCountriesFilterWithPagination = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Filters
    const { name, sortname } = req.query;
    const match = {};

    if (name) {
      match.name = { $regex: name, $options: "i" }; // case-insensitive
    }

    if (sortname) {
      match.sortname = { $regex: sortname, $options: "i" };
    }

    // Fetch countries with pagination
    const countries = await Country.find(match)
      .skip(skip)
      .limit(limit)
      .sort({ name: 1 }); // optional: sort alphabetically

    const total = await Country.countDocuments(match);

    res.status(200).json({
      page,
      limit,
      total,
      data: countries,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

 
// Create a country
exports.createCountry = async (req, res) => {
  try {
    const lastCountry = await Country.findOne().sort({ _id: -1 });
    const newId = lastCountry ? lastCountry._id + 1 : 1;

    const country = new Country({
      _id: newId,
      name: req.body.name,
      sortname: req.body.sortname
    });

    await country.save();
    res.status(201).json(country);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
 
// Get all countries
exports.getCountries = async (req, res) => {
  try {
    const countries = await Country.find();
    res.status(200).json(countries);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
 
// Get single country by ID
exports.getCountry = async (req, res) => {
  try {
    const country = await Country.findById(req.params.id);
    if (!country) return res.status(404).json({ error: "Country not found" });
    res.status(200).json(country);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
 
// Update country
exports.updateCountry = async (req, res) => {
  try {
    const country = await Country.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!country) return res.status(404).json({ error: "Country not found" });
    res.status(200).json(country);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
 
// Delete country
exports.deleteCountry = async (req, res) => {
  try {
    const country = await Country.findByIdAndDelete(req.params.id);
    if (!country) return res.status(404).json({ error: "Country not found" });
    res.status(200).json({ message: "Country deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};