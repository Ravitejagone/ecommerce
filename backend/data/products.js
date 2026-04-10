
const products = [
    
    {
        name: 'Apple iPhone 14 (128 GB) - Blue',
        images: [
            'https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/m/o/b/-original-imaghx9qkugtbfrn.jpeg',
            'https://rukminim2.flixcart.com/image/416/416/xif0q/mobile/a/b/0/-original-imaghx9qnhszu3kz.jpeg'
        ],
        description: '128 GB ROM | 15.49 cm (6.1 inch) Super Retina XDR Display | 12MP + 12MP | 12MP Front Camera | A15 Bionic Chip Processor',
        brand: 'Apple',
        category: 'Mobiles',
        price: 58999,
        countInStock: 10,
        rating: 4.6,
        numReviews: 1250,
    },
    {
        name: 'Samsung Galaxy S23 Ultra 5G',
        images: [
            'https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/2/s/7/-original-imagmg6gktts6nwy.jpeg',
            'https://rukminim2.flixcart.com/image/416/416/xif0q/mobile/i/s/y/-original-imagmg6grfhgvgnp.jpeg'
        ],
        description: '12 GB RAM | 256 GB ROM | 17.27 cm (6.8 inch) Quad HD+ Display | 200MP + 10MP + 12MP + 10MP | 12MP Front Camera | Snapdragon 8 Gen 2 Processor',
        brand: 'Samsung',
        category: 'Mobiles',
        price: 124999,
        countInStock: 5,
        rating: 4.8,
        numReviews: 850,
    },
    {
        name: 'Google Pixel 7 (Snow, 128 GB)',
        images: [
            'https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/z/f/n/-original-imaggsueasvhhvbm.jpeg',
            'https://rukminim2.flixcart.com/image/416/416/xif0q/mobile/p/r/v/-original-imaggsuefsrthks.jpeg'
        ],
        description: '8 GB RAM | 128 GB ROM | 16.0 cm (6.3 inch) Full HD+ Display | 50MP + 12MP | 10.8MP Front Camera | Google Tensor G2 Processor',
        brand: 'Google',
        category: 'Mobiles',
        price: 49999,
        countInStock: 8,
        rating: 4.3,
        numReviews: 420,
    },

    
    {
        name: 'Sony WH-1000XM5 Wireless Headphones',
        images: [
            'https://rukminim2.flixcart.com/image/612/612/xif0q/headphone/a/b/o/-original-imagg5jyfhzvzxnz.jpeg',
            'https://rukminim2.flixcart.com/image/416/416/xif0q/headphone/g/d/y/-original-imagg5jymxp6zffu.jpeg'
        ],
        description: 'Industry leading noise cancellation-two processors control 8 microphones for unprecedented noise cancellation. With Auto NC Optimizer, noise canceling is automatically optimized based on your wearing conditions and environment.',
        brand: 'Sony',
        category: 'Electronics',
        price: 29990,
        countInStock: 15,
        rating: 4.7,
        numReviews: 2100,
    },
    {
        name: 'Canon EOS R6 Mark II Mirrorless Camera',
        images: [
            'https://rukminim2.flixcart.com/image/312/312/xif0q/camera/s/a/o/-original-imagnvffuycyvgnp.jpeg',
            'https://rukminim2.flixcart.com/image/416/416/xif0q/camera/d/a/p/-original-imagnvffgzhsyu3kz.jpeg'
        ],
        description: 'Full-frame Mirrorless Camera Body with RF 24-105mm f/4 L IS USM Lens | 24.2 MP | Dual Pixel CMOS AF II',
        brand: 'Canon',
        category: 'Electronics',
        price: 245990,
        countInStock: 2,
        rating: 4.9,
        numReviews: 45,
    },
    {
        name: 'Apple iPad Air (5th Gen) 64 GB ROM',
        images: [
            'https://rukminim2.flixcart.com/image/312/312/l0igvww0/tablet/e/r/f/mm9c3hn-a-apple-original-imagc8q9vfyvgnp.jpeg',
            'https://rukminim2.flixcart.com/image/416/416/l0igvww0/tablet/a/b/0/-original-imagc8q9sdrthks.jpeg'
        ],
        description: '64 GB ROM | 27.69 cm (10.9 inch) Quad HD Display | 12 MP Primary Camera | 12 MP Front Camera | iPadOS 15 | Battery: Lithium Polymer | Apple M1 Chip',
        brand: 'Apple',
        category: 'Electronics',
        price: 54900,
        countInStock: 12,
        rating: 4.7,
        numReviews: 1100,
    },

    
    {
        name: "Levi's Men Regular Fit Solid Spread Collar Casual Shirt",
        images: [
            'https://rukminim2.flixcart.com/image/612/612/xif0q/shirt/r/9/p/m-lvs-sh-23-01-olive-zays-original-imagpghvfyvgnp.jpeg',
            'https://rukminim2.flixcart.com/image/416/416/xif0q/shirt/k/o/r/-original-imagpghvffgyvgnp.jpeg'
        ],
        description: 'Refresh your casual wardrobe with this stylish solid shirt from Levi\'s. Crafted from premium cotton, it features a spread collar and a regular fit for ultimate comfort.',
        brand: "Levi's",
        category: 'Fashion',
        price: 1899,
        countInStock: 25,
        rating: 4.1,
        numReviews: 540,
    },
    {
        name: 'Nike Air Jordan 1 Low G Mens Golf Shoes',
        images: [
            'https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/s/i/l/10-dd9315-110-10-nike-white-white-original-imagqghvfyvgnp.jpeg',
            'https://rukminim2.flixcart.com/image/416/416/xif0q/shoe/j/k/o/-original-imagqghvffgyvgnp.jpeg'
        ],
        description: 'Inspired by the original AJ1, the Air Jordan 1 Low G is a modified version of the classic for the golf course. It features an integrated traction pattern and encapsulated Air in the heel.',
        brand: 'Nike',
        category: 'Fashion',
        price: 12995,
        countInStock: 4,
        rating: 4.5,
        numReviews: 120,
    },
    {
        name: 'TITAN Neo Analog Watch for Men',
        images: [
            'https://rukminim2.flixcart.com/image/612/612/xif0q/watch/z/f/q/-original-imagpghvfyvgnp.jpeg'
        ],
        description: 'Modern and sophisticated, this TITAN Neo analog watch is designed for the contemporary man. Featuring a sleek black dial and a durable stainless steel strap.',
        brand: 'Titan',
        category: 'Fashion',
        price: 3495,
        countInStock: 18,
        rating: 4.4,
        numReviews: 890,
    },

    
    {
        name: 'LG 7 kg 5 Star Inverter Fully Automatic Front Load Wash',
        images: [
            'https://rukminim2.flixcart.com/image/312/312/xif0q/washing-machine-new/r/8/d/-original-imagpgshfyvgnp.jpeg'
        ],
        description: 'Fully Automatic Front Load | 7 kg | 5 Star Rating | Inverter Direct Drive Motor | 6 Motion DD technology for optimized wash.',
        brand: 'LG',
        category: 'Appliances',
        price: 28990,
        countInStock: 6,
        rating: 4.5,
        numReviews: 3200,
    },
    {
        name: 'Samsung 253 L 3 Star Inverter Frost Free Double Door Refrigerator',
        images: [
            'https://rukminim2.flixcart.com/image/312/312/xif0q/refrigerator-new/s/a/b/-original-imagpgshfyvgnp.jpeg'
        ],
        description: '253 L Capacity | 3 Star Energy Rating | Digital Inverter Compressor | Twin Cooling Plus | Power Cool / Power Freeze.',
        brand: 'Samsung',
        category: 'Appliances',
        price: 24490,
        countInStock: 9,
        rating: 4.4,
        numReviews: 1540,
    },

    
    {
        name: 'Sleepwell Dual Pro Profile 6 inch Reversible Mattress',
        images: [
            'https://rukminim2.flixcart.com/image/612/612/xif0q/mattress-new/r/8/d/-original-imagpgshfyvgnp.jpeg'
        ],
        description: 'Size: 72x36 | Thickness: 6 inches | Reversible Dual Tone Foam | Acu-profile technology for pressure relief.',
        brand: 'Sleepwell',
        category: 'Home',
        price: 8499,
        countInStock: 11,
        rating: 4.2,
        numReviews: 760,
    },
    {
        name: 'Nilkamal Freedom Mini Medium Living Room Storage',
        images: [
            'https://rukminim2.flixcart.com/image/612/612/xif0q/cabinet-drawer/s/a/b/-original-imagpgshfyvgnp.jpeg'
        ],
        description: 'Nilkamal Freedom Mini Medium (FMM) Plastic Cabinet. Durable, lightweight, and perfect for organizing your living space.',
        brand: 'Nilkamal',
        category: 'Furniture',
        price: 2950,
        countInStock: 14,
        rating: 4.0,
        numReviews: 2100,
    },

    
    {
        name: 'L\'Oréal Paris Revitalift Crystal Micro-Essence',
        images: [
            'https://rukminim2.flixcart.com/image/612/612/xif0q/face-wash/r/8/d/-original-imagpgshfyvgnp.jpeg'
        ],
        description: 'Powered by micronized technology to penetrate up to 10 skin layers* to give crystal clear skin brightness.',
        brand: 'L-Oreal',
        category: 'Beauty',
        price: 1599,
        countInStock: 30,
        rating: 4.3,
        numReviews: 4500,
    },
    {
        name: 'Happilo Premium International Trail Mix 200g',
        images: [
            'https://rukminim2.flixcart.com/image/612/612/xif0q/fnut/r/8/d/-original-imagpgshfyvgnp.jpeg'
        ],
        description: 'Premium mix of nuts, berries and seeds. Healthy snack option for your daily energy needs.',
        brand: 'Happilo',
        category: 'Grocery',
        price: 345,
        countInStock: 50,
        rating: 4.4,
        numReviews: 12000,
    }
];

module.exports = products;
