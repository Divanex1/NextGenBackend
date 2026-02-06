const State = require("../models/State");
const Country = require("../models/Country");


// Get states with filter & pagination, including country name
exports.getStatesfilterWithPagination = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Filters
    const { stateName, countryName } = req.query;
    const match = {};

    if (stateName) {
      match.name = { $regex: stateName, $options: "i" }; // case-insensitive
    }

    // Build aggregation pipeline
    const pipeline = [
      { $match: match },
      {
        $lookup: {
          from: "countries",
          localField: "country_id",
          foreignField: "_id",
          as: "country"
        }
      },
      { $unwind: "$country" }
    ];

    if (countryName) {
      pipeline.push({
        $match: {
          "country.name": { $regex: countryName, $options: "i" }
        }
      });
    }

    // Total count
    const totalAgg = await State.aggregate([...pipeline, { $count: "total" }]);
    const total = totalAgg[0] ? totalAgg[0].total : 0;

    // Add pagination
    pipeline.push({ $skip: skip }, { $limit: limit });

    // Project fields
    pipeline.push({
      $project: {
        _id: 1,
        name: 1,
        country_id: 1,
        country_name: "$country.name"
      }
    });

    const states = await State.aggregate(pipeline);

    res.status(200).json({
      page,
      limit,
      total,
      data: states
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

 
// Create a state
exports.createState = async (req, res) => {
  try {
    // Generate new numeric _id
    const lastState = await State.findOne().sort({ _id: -1 });
    const newId = lastState ? lastState._id + 1 : 1;

    const state = new State({
      _id: newId,
      name: req.body.name,
      country_id: req.body.country_id
    });

    await state.save();
    res.status(201).json(state);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
 
// Get all states
exports.getStates = async (req, res) => {
  try {
    const { countryId } = req.query;

    const filter = {};
    if (countryId) {
      filter.country_id = Number(countryId); // Make sure type matches schema
    }

    const states = await State.find(filter).sort({ name: 1 }); // optional: sort by name
    res.status(200).json(states);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
 
// Get single state by ID
exports.getState = async (req, res) => {
  try {
    const state = await State.findById(req.params.id);
    if (!state) return res.status(404).json({ error: "State not found" });
    res.status(200).json(state);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
 
// Update state
exports.updateState = async (req, res) => {
  try {
    const state = await State.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!state) return res.status(404).json({ error: "State not found" });
    res.status(200).json(state);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
 
// Delete state
exports.deleteState = async (req, res) => {
  try {
    const state = await State.findByIdAndDelete(req.params.id);
    if (!state) return res.status(404).json({ error: "State not found" });
    res.status(200).json({ message: "State deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};