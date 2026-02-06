const mongoose = require('mongoose');
const slugify = require('slugify');

const cmsSchema = new mongoose.Schema({
    title: { type: String, required: true, unique: true },
    slug: { type: String, unique: true },
    content: { type: String, required: true },
    status: { type: Boolean, default: false }
}, { timestamps: true });

// Auto-generate slug before saving
cmsSchema.pre('save', function (next) {
    if (this.isModified('title')) {
        this.slug = slugify(this.title, { lower: true, strict: true });
    }
    next();
});

module.exports = mongoose.model('CMS', cmsSchema);
