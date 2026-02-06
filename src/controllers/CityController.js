const City = require("../models/City");
const State = require("../models/State");
const Country = require("../models/Country");


exports.getCitieswithFilter = async (req, res) => {
  try {
    // Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Filters
    const { cityName, stateName, countryName } = req.query;
    const match = {};

    if (cityName) {
      match.name = { $regex: cityName, $options: "i" }; // case-insensitive search
    }

    // Build aggregation
    const cities = await City.aggregate([
      // Filter by city
      { $match: match },

      // Join with State
      {
        $lookup: {
          from: "states",
          localField: "state_id",
          foreignField: "_id",
          as: "state"
        }
      },
      { $unwind: "$state" },

      // Optionally filter by state name
      ...(stateName
        ? [
            {
              $match: {
                "state.name": { $regex: stateName, $options: "i" }
              }
            }
          ]
        : []),

      // Join with Country
      {
        $lookup: {
          from: "countries",
          localField: "state.country_id",
          foreignField: "_id",
          as: "country"
        }
      },
      { $unwind: "$country" },

      // Optionally filter by country name
      ...(countryName
        ? [
            {
              $match: {
                "country.name": { $regex: countryName, $options: "i" }
              }
            }
          ]
        : []),

      // Project only required fields
      {
        $project: {
          _id: 1,
          name: 1,
          state_id: 1,
          state_name: "$state.name",
          country_name: "$country.name"
        }
      },

      // Pagination
      { $skip: skip },
      { $limit: limit }
    ]);

    // Total count for pagination
    const total = await City.countDocuments(match);

    res.status(200).json({
      page,
      limit,
      total,
      data: cities
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

 
// Create a city
exports.createCity = async (req, res) => {
  try {
    // Find the last city to generate new _id
    const lastCity = await City.findOne().sort({ _id: -1 });
    const newId = lastCity ? lastCity._id + 1 : 1;

    const city = new City({
      _id: newId,
      name: req.body.name,
      state_id: req.body.state_id
    });

    await city.save();
    res.status(201).json(city);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// exports.createCity = async (req, res) => {
//   try {
//     const city = new City(req.body);
//     await city.save();
//     res.status(201).json(city);
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// };
 
// Get all cities


exports.getCities = async (req, res) => {
  try {
    const { stateId } = req.query;

    const filter = {};
    if (stateId) {
      filter.state_id = Number(stateId); // Make sure type matches schema
    }

    const states = await City.find(filter).sort({ name: 1 }); // optional: sort by name
    res.status(200).json(states);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

// exports.getCities = async (req, res) => {
//   try {
//     const cities = await City.find();
//     res.status(200).json(cities);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };
 
// Get single city by ID
exports.getCity = async (req, res) => {
  try {
    const city = await City.findById(req.params.id);
    if (!city) return res.status(404).json({ error: "City not found" });
    res.status(200).json(city);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
 
// Update city
exports.updateCity = async (req, res) => {
  try {
    const city = await City.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!city) return res.status(404).json({ error: "City not found" });
    res.status(200).json(city);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
 
// Delete city
exports.deleteCity = async (req, res) => {
  try {
    const city = await City.findByIdAndDelete(req.params.id);
    if (!city) return res.status(404).json({ error: "City not found" });
    res.status(200).json({ message: "City deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};