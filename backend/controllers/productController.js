
const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');




const getProducts = asyncHandler(async (req, res) => {
    const pageSize = Number(req.query.limit) || 12;
    const page = Number(req.query.page) || 1;

    const keyword = req.query.keyword
        ? {
            $or: [
                { name: { $regex: req.query.keyword, $options: 'i' } },
                { brand: { $regex: req.query.keyword, $options: 'i' } },
            ]
        }
        : {};

    const filterOptions = { ...keyword };

    if (req.query.category) {
        filterOptions.category = { $regex: req.query.category, $options: 'i' };
    }

    if (req.query.minPrice || req.query.maxPrice) {
        filterOptions.price = {};
        if (req.query.minPrice) filterOptions.price.$gte = Number(req.query.minPrice);
        if (req.query.maxPrice) filterOptions.price.$lte = Number(req.query.maxPrice);
    }

    if (req.query.minRating) {
        filterOptions.rating = { $gte: Number(req.query.minRating) };
    }

    const count = await Product.countDocuments({ ...filterOptions });
    const products = await Product.find({ ...filterOptions })
        .limit(pageSize)
        .skip(pageSize * (page - 1));

    res.json({ products, page, pages: Math.ceil(count / pageSize), total: count });
});




const getProductById = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (product) {
        res.json(product);
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
});




const deleteProduct = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (product) {
        await Product.deleteOne({ _id: product._id });
        res.json({ message: 'Product removed' });
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
});




const createProduct = asyncHandler(async (req, res) => {
    const product = new Product({
        name: 'Sample name',
        price: 0,
        user: req.user._id,
        images: ['/images/sample.jpg'],
        brand: 'Sample brand',
        category: 'Sample category',
        countInStock: 0,
        numReviews: 0,
        description: 'Sample description',
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
});




const updateProduct = asyncHandler(async (req, res) => {
    const {
        name,
        price,
        description,
        images,
        brand,
        category,
        countInStock,
    } = req.body;

    const product = await Product.findById(req.params.id);

    if (product) {
        product.name = name;
        product.price = price;
        product.description = description;
        product.images = images || product.images;
        product.brand = brand;
        product.category = category;
        product.countInStock = countInStock;

        const updatedProduct = await product.save();
        res.json(updatedProduct);
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
});

const getSimilarProducts = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (product) {
        const priceMin = product.price * 0.7;
        const priceMax = product.price * 1.3;

        // Smart Logic: weighted scoring
        const similarProducts = await Product.aggregate([
            {
                $match: {
                    _id: { $ne: product._id },
                    price: { $gte: priceMin, $lte: priceMax }
                }
            },
            {
                $addFields: {
                    score: {
                        $add: [
                            // +50 (same category)
                            { $cond: [{ $eq: ["$category", product.category] }, 50, 0] },
                            // +30 (same brand)
                            { $cond: [{ $eq: ["$brand", product.brand] }, 30, 0] },
                            // +20 (price similarity - within 10% range)
                            {
                                $cond: [
                                    {
                                        $and: [
                                            { $gte: ["$price", product.price * 0.9] },
                                            { $lte: ["$price", product.price * 1.1] }
                                        ]
                                    },
                                    20,
                                    0
                                ]
                            },
                            // +10 (matching tags - using setIntersection for score)
                            {
                                $multiply: [
                                    {
                                        $size: {
                                            $setIntersection: [
                                                { $ifNull: ["$tags", []] },
                                                { $ifNull: [product.tags, []] }
                                            ]
                                        }
                                    },
                                    10
                                ]
                            }
                        ]
                    }
                }
            },
            { $sort: { score: -1, rating: -1 } },
            { $limit: 12 } // Get a bit more for blending
        ]);

        // Fallback: If no similar products in price range, return Trending/Top Rated
        if (similarProducts.length < 3) {
            const trendingProducts = await Product.find({
                _id: { $ne: product._id }
            })
                .sort({ rating: -1, numReviews: -1 })
                .limit(6 - similarProducts.length);

            const combined = [...similarProducts, ...trendingProducts];
            const unique = Array.from(new Set(combined.map(p => p._id.toString())))
                .map(id => combined.find(p => p._id.toString() === id));

            return res.json(unique.slice(0, 6));
        }

        res.json(similarProducts.slice(0, 6));
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
});

module.exports = {
    getProducts,
    getProductById,
    deleteProduct,
    createProduct,
    updateProduct,
    getSimilarProducts,
};
