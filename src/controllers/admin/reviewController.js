let Review = require("../../models/Review")
const path=require("path")
const fs=require("fs")


//Review get By Id
exports.ReviewGetById = async (req, res) => {
  try {
    const review = await Review.findOne({ _id: req.params.id });
    if (!review) {
        return res.status(404).json({ status: false, message: "Review not found" });
    }
    console.log(review.avatar)
    review.avatar= review.avatar ? `${process.env.BASE_URL}${review.avatar}` : null,
    res.status(200).json({ status: true, data: review });
} catch (error) {
  console.log(error)
    res.status(500).json({ status: false, message: "Server Error", error });
}
}



// 🔹 Add a review
exports.addReview = async (req, res) => {
  try {
    const { name, rating, comment, date,product_id,user_id } = req.body;
    const avatar = req.file ? req.file.filename : null;

    const newReview = new Review({
      name,
      rating,
      comment,
      date,
      product_id,
      user_id,
      avatar: avatar ? `/uploads/review/${avatar}` : null, // adapt path if needed
    });

    await newReview.save();
    res.status(201).json({ status: true, message: 'Review added', review: newReview });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: false, message: 'Server Error' });
  }
};

// 🔹 Update a review
exports.updateReview = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, rating, comment, date } = req.body    ;
    const avatar = req.file ? `/uploads/review/${req.file.filename}` : undefined;

    const updatedData = {
      name,
      rating,
      comment,
      date,
    };

    if (avatar) updatedData.avatar = avatar;

    const updatedReview = await Review.findByIdAndUpdate(id, updatedData, { new: true });

    if (!updatedReview) {
      return res.status(404).json({ status: false, message: 'Review not found' });
    }

    res.json({ status: true, message: 'Review updated', review: updatedReview });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: false, message: 'Server Error' });
  }
};

// 🔹 Delete a review
exports.deleteReview = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedReview = await Review.findByIdAndDelete(id);

    if (!deletedReview) {
      return res.status(404).json({ status: false, message: 'Review not found' });
    }

    res.json({ status: true, message: 'Review deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: false, message: 'Server Error' });
  }
};

// 🔹 Get all reviews
exports.getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });
    const formattedReviews = reviews.map(review  => ({
        ...review._doc,
        avatar:review.avatar ? `${process.env.BASE_URL}${review.avatar}` : null,
    }));
    res.json({ status: true, data:formattedReviews });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: false, message: 'Server Error' });
  }
};
