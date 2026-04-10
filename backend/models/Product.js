
const mongoose = require('mongoose');

const productSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    name: { type: String, required: true },
    images: [{ type: String, required: true }],
    thumbnail: { type: String },
    brand: { type: String },
    category: { type: String, required: true },
    description: { type: String, required: true },
    rating: { type: Number, required: true, default: 0 },
    numReviews: { type: Number, required: true, default: 0 },
    price: { type: Number, required: true, default: 0 },
    discountPercentage: { type: Number, default: 0 },
    countInStock: { type: Number, required: true, default: 0 },
    colors: [{ type: String }],
    sizes: [{ type: String }],
    tags: [{ type: String }],
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
