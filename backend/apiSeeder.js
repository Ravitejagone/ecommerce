const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

async function fetchFromDummyJSON() {
    let allProducts = [];
    const limit = 50;
    
    // Fetch a few pages to get base products
    for (let i = 0; i < 4; i++) {
        const skip = i * limit;
        const res = await fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
        const data = await res.json();
        allProducts = [...allProducts, ...data.products];
    }
    return allProducts;
}

const reqCounts = {
    'Fashion': 500,
    'Mobiles': 40,
    'Home': 30,
    'Appliances': 30,
    'Beauty': 30,
    'Furniture': 30,
    'Electronics': 30,
    'Grocery': 30
};

const dummyJsonCategoryMap = {
    'smartphones': 'Mobiles',
    'laptops': 'Electronics',
    'fragrances': 'Beauty',
    'skincare': 'Beauty',
    'groceries': 'Grocery',
    'home-decoration': 'Home',
    'furniture': 'Furniture',
    'tops': 'Fashion',
    'womens-dresses': 'Fashion',
    'womens-shoes': 'Fashion',
    'mens-shirts': 'Fashion',
    'mens-shoes': 'Fashion',
    'mens-watches': 'Fashion',
    'womens-watches': 'Fashion',
    'womens-bags': 'Fashion',
    'womens-jewellery': 'Fashion',
    'sunglasses': 'Fashion',
    'automotive': 'Appliances', // close enough for mapping
    'motorcycle': 'Appliances',
    'lighting': 'Home'
};

const mapCategory = (dummyCategory) => {
    return dummyJsonCategoryMap[dummyCategory] || 'Electronics';
};

const getRandomColors = () => {
    const allColors = ['Red', 'Blue', 'Black', 'White', 'Green', 'Yellow', 'Grey'];
    const count = Math.floor(Math.random() * 3) + 1; // 1 to 3 colors
    const colors = [];
    for(let i=0; i<count; i++) {
        colors.push(allColors[Math.floor(Math.random() * allColors.length)]);
    }
    return [...new Set(colors)];
};

const importData = async () => {
    try {
        await Product.deleteMany(); // Clear existing
        console.log('Fetching products from DummyJSON...');
        
        const apiData = await fetchFromDummyJSON();
        let adminUser = await User.findOne({ isAdmin: true });
        
        if (!adminUser) {
            adminUser = await User.create({
                name: 'Admin User',
                email: 'admin@example.com',
                password: 'password123',
                isAdmin: true
            });
        }

        let productsToInsert = [];
        let categoryBanks = {};
        
        // Populate banks
        Object.keys(reqCounts).forEach(c => categoryBanks[c] = []);
        
        apiData.forEach(p => {
            let cat = mapCategory(p.category);
            p.mappedCategory = cat;
            if (categoryBanks[cat]) {
                categoryBanks[cat].push(p);
            }
        });

        // For each required category, generate the required count of products
        for (let cat in reqCounts) {
            const requiredCount = reqCounts[cat];
            let baseProducts = categoryBanks[cat];
            
            // Fallback if no base products
            if (!baseProducts || baseProducts.length === 0) {
                baseProducts = apiData.slice(0, 5); // Just grab some random products
            }
            
            for (let i = 0; i < requiredCount; i++) {
                // Select a base product (cycle through them)
                const base = baseProducts[i % baseProducts.length];
                
                const newProduct = {
                    user: adminUser._id,
                    name: `${base.title} (Variant ${Math.floor(i / baseProducts.length) + 1})`,
                    images: base.images && base.images.length > 0 ? base.images : [base.thumbnail],
                    thumbnail: base.thumbnail,
                    brand: base.brand || 'Generic',
                    category: cat, // The requested category
                    description: base.description,
                    rating: base.rating || 4.5,
                    numReviews: base.stock || Math.floor(Math.random() * 100),
                    price: base.price || Math.floor(Math.random() * 100) + 10,
                    discountPercentage: base.discountPercentage || 0,
                    countInStock: base.stock || Math.floor(Math.random() * 50) + 1,
                    colors: getRandomColors(),
                    sizes: cat === 'Fashion' ? ['S', 'M', 'L', 'XL'] : [],
                    tags: [cat.toLowerCase(), base.brand?.toLowerCase() || 'generic', ...base.title.toLowerCase().split(' ').slice(0, 2)]
                };
                
                productsToInsert.push(newProduct);
            }
        }

        console.log(`Inserting ${productsToInsert.length} products...`);
        // Insert in batches
        const batchSize = 100;
        for (let i = 0; i < productsToInsert.length; i += batchSize) {
            const batch = productsToInsert.slice(i, i + batchSize);
            await Product.insertMany(batch);
        }

        console.log('Data Imported Successfully!');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

importData();
