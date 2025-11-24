// Product Data
const products = [
    {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        category: "electronics",
        price: 79.99,
        originalPrice: 99.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
        images: [
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
            "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500",
            "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500"
        ],
        rating: 4.5,
        reviews: 128,
        description: "Premium wireless headphones with noise cancellation and 30-hour battery life.",
        fullDescription: "Experience superior sound quality with these premium wireless Bluetooth headphones. Featuring active noise cancellation technology, these headphones provide an immersive listening experience. With a battery life of up to 30 hours and quick charge capability, you'll never miss a beat. The ergonomic design ensures comfort during extended use.",
        sizes: ["Small", "Medium", "Large"],
        colors: ["#000000", "#FFFFFF", "#FF0000"],
        specifications: {
            "Brand": "AudioTech",
            "Model": "ATH-WB500",
            "Connectivity": "Bluetooth 5.0",
            "Battery Life": "30 hours",
            "Weight": "250g",
            "Warranty": "2 years"
        },
        reviews: [
            { name: "John Doe", rating: 5, comment: "Amazing sound quality!" },
            { name: "Jane Smith", rating: 4, comment: "Great headphones, very comfortable." },
            { name: "Mike Johnson", rating: 5, comment: "Best purchase I've made this year." }
        ]
    },
    {
        id: 2,
        name: "Smart Watch Pro",
        category: "electronics",
        price: 249.99,
        originalPrice: 299.99,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        images: [
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
            "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500"
        ],
        rating: 4.7,
        reviews: 89,
        description: "Advanced smartwatch with health tracking and GPS.",
        fullDescription: "Stay connected and healthy with the Smart Watch Pro. Track your fitness goals, monitor your heart rate, and receive notifications on the go. With GPS functionality and water resistance, this watch is perfect for active lifestyles.",
        sizes: ["Regular"],
        colors: ["#000000", "#C0C0C0"],
        specifications: {
            "Brand": "TechWatch",
            "Display": "1.4 inch AMOLED",
            "Battery": "Up to 7 days",
            "Water Resistance": "50m",
            "GPS": "Yes",
            "Heart Rate Monitor": "Yes"
        },
        reviews: [
            { name: "Sarah Wilson", rating: 5, comment: "Love the fitness tracking features!" },
            { name: "David Brown", rating: 4, comment: "Great watch, battery lasts long." }
        ]
    },
    {
        id: 3,
        name: "Classic Denim Jacket",
        category: "fashion",
        price: 59.99,
        originalPrice: 79.99,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
        images: [
            "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
            "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500"
        ],
        rating: 4.3,
        reviews: 156,
        description: "Timeless denim jacket perfect for any season.",
        fullDescription: "A classic denim jacket that never goes out of style. Made from premium denim, this jacket offers durability and comfort. Perfect for layering in any season.",
        sizes: ["S", "M", "L", "XL"],
        colors: ["#4169E1", "#000000"],
        specifications: {
            "Material": "100% Cotton Denim",
            "Care": "Machine Wash",
            "Fit": "Regular",
            "Origin": "Made in USA"
        },
        reviews: [
            { name: "Emma Davis", rating: 5, comment: "Perfect fit and great quality!" },
            { name: "Chris Lee", rating: 4, comment: "Love the style, very versatile." }
        ]
    },
    {
        id: 4,
        name: "Running Shoes",
        category: "sports",
        price: 89.99,
        originalPrice: 119.99,
        image: "https://images.unsplash.com/photo-1542291026-7eec32c3a7ae?w=500",
        images: [
            "https://images.unsplash.com/photo-1542291026-7eec32c3a7ae?w=500",
            "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500"
        ],
        rating: 4.6,
        reviews: 203,
        description: "Comfortable running shoes with advanced cushioning.",
        fullDescription: "Take your running to the next level with these premium running shoes. Featuring advanced cushioning technology and breathable mesh upper, these shoes provide maximum comfort and support.",
        sizes: ["7", "8", "9", "10", "11", "12"],
        colors: ["#000000", "#FFFFFF", "#FF0000"],
        specifications: {
            "Brand": "RunFast",
            "Type": "Running",
            "Cushioning": "Advanced Air",
            "Weight": "280g",
            "Drop": "8mm"
        },
        reviews: [
            { name: "Alex Taylor", rating: 5, comment: "Best running shoes I've owned!" },
            { name: "Lisa Anderson", rating: 4, comment: "Very comfortable for long runs." }
        ]
    },
    {
        id: 5,
        name: "Modern Coffee Table",
        category: "home",
        price: 199.99,
        originalPrice: 249.99,
        image: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=500",
        images: [
            "https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=500",
            "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500"
        ],
        rating: 4.4,
        reviews: 67,
        description: "Sleek modern coffee table for your living room.",
        fullDescription: "Transform your living space with this elegant modern coffee table. Made from high-quality materials, it combines style and functionality perfectly.",
        sizes: ["Standard"],
        colors: ["#8B4513", "#000000", "#FFFFFF"],
        specifications: {
            "Material": "Solid Wood",
            "Dimensions": "120cm x 60cm x 45cm",
            "Weight": "25kg",
            "Assembly": "Required"
        },
        reviews: [
            { name: "Robert White", rating: 5, comment: "Beautiful table, great quality!" },
            { name: "Maria Garcia", rating: 4, comment: "Perfect size for our living room." }
        ]
    },
    {
        id: 6,
        name: "Yoga Mat Premium",
        category: "sports",
        price: 34.99,
        originalPrice: 49.99,
        image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500",
        images: [
            "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500"
        ],
        rating: 4.5,
        reviews: 142,
        description: "Non-slip yoga mat with extra thickness for comfort.",
        fullDescription: "Practice yoga in comfort with this premium non-slip mat. Extra thickness provides cushioning for your joints while the non-slip surface ensures stability.",
        sizes: ["Standard"],
        colors: ["#90EE90", "#FFB6C1", "#87CEEB"],
        specifications: {
            "Thickness": "6mm",
            "Material": "TPE",
            "Dimensions": "183cm x 61cm",
            "Weight": "1.2kg"
        },
        reviews: [
            { name: "Yoga Enthusiast", rating: 5, comment: "Perfect for my daily practice!" }
        ]
    },
    {
        id: 7,
        name: "Leather Handbag",
        category: "fashion",
        price: 129.99,
        originalPrice: 179.99,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
        images: [
            "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
            "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500"
        ],
        rating: 4.6,
        reviews: 98,
        description: "Elegant leather handbag with multiple compartments.",
        fullDescription: "Carry your essentials in style with this elegant leather handbag. Multiple compartments keep you organized while the premium leather ensures durability.",
        sizes: ["One Size"],
        colors: ["#8B4513", "#000000", "#C0C0C0"],
        specifications: {
            "Material": "Genuine Leather",
            "Dimensions": "35cm x 25cm x 12cm",
            "Compartments": "3 main + 2 side"
        },
        reviews: [
            { name: "Sophie Martin", rating: 5, comment: "Beautiful bag, great quality!" }
        ]
    },
    {
        id: 8,
        name: "Wireless Mouse",
        category: "electronics",
        price: 29.99,
        originalPrice: 39.99,
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500",
        images: [
            "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500"
        ],
        rating: 4.4,
        reviews: 234,
        description: "Ergonomic wireless mouse with long battery life.",
        fullDescription: "Work comfortably with this ergonomic wireless mouse. Features precise tracking and a battery life of up to 12 months.",
        sizes: ["Standard"],
        colors: ["#000000", "#FFFFFF"],
        specifications: {
            "Connectivity": "Wireless 2.4GHz",
            "Battery": "12 months",
            "DPI": "1600",
            "Buttons": "3"
        },
        reviews: [
            { name: "Tech User", rating: 4, comment: "Great mouse, very responsive." }
        ]
    },
    {
        id: 9,
        name: "Cotton T-Shirt Pack",
        category: "fashion",
        price: 24.99,
        originalPrice: 34.99,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
        images: [
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
        ],
        rating: 4.2,
        reviews: 187,
        description: "Pack of 3 comfortable cotton t-shirts.",
        fullDescription: "Essential wardrobe pieces. This pack includes 3 high-quality cotton t-shirts in various colors. Soft, comfortable, and durable.",
        sizes: ["S", "M", "L", "XL"],
        colors: ["#FFFFFF", "#000000", "#FF0000", "#0000FF"],
        specifications: {
            "Material": "100% Cotton",
            "Pack": "3 pieces",
            "Care": "Machine Wash"
        },
        reviews: [
            { name: "Fashion Lover", rating: 4, comment: "Great value for money!" }
        ]
    },
    {
        id: 10,
        name: "Desk Lamp LED",
        category: "home",
        price: 39.99,
        originalPrice: 54.99,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500",
        images: [
            "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500"
        ],
        rating: 4.5,
        reviews: 112,
        description: "Modern LED desk lamp with adjustable brightness.",
        fullDescription: "Illuminate your workspace with this modern LED desk lamp. Adjustable brightness levels and flexible arm design for optimal lighting.",
        sizes: ["Standard"],
        colors: ["#FFFFFF", "#000000"],
        specifications: {
            "Type": "LED",
            "Brightness": "Adjustable",
            "Power": "USB/AC",
            "Warranty": "1 year"
        },
        reviews: [
            { name: "Student", rating: 5, comment: "Perfect for studying!" }
        ]
    },
    {
        id: 11,
        name: "Fitness Tracker",
        category: "sports",
        price: 49.99,
        originalPrice: 69.99,
        image: "https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=500",
        images: [
            "https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=500"
        ],
        rating: 4.3,
        reviews: 165,
        description: "Track your fitness goals with this advanced fitness tracker.",
        fullDescription: "Monitor your steps, calories, sleep, and more with this comprehensive fitness tracker. Water-resistant design perfect for active lifestyles.",
        sizes: ["Regular"],
        colors: ["#000000", "#FF0000", "#0000FF"],
        specifications: {
            "Battery": "7 days",
            "Water Resistance": "50m",
            "Display": "OLED",
            "Sensors": "Heart rate, Steps, Sleep"
        },
        reviews: [
            { name: "Fitness Enthusiast", rating: 4, comment: "Great tracker, accurate readings." }
        ]
    },
    {
        id: 12,
        name: "Ceramic Dinner Set",
        category: "home",
        price: 79.99,
        originalPrice: 99.99,
        image: "https://images.unsplash.com/photo-1556910096-6f5e72db6803?w=500",
        images: [
            "https://images.unsplash.com/photo-1556910096-6f5e72db6803?w=500"
        ],
        rating: 4.6,
        reviews: 78,
        description: "Elegant ceramic dinner set for 6 people.",
        fullDescription: "Serve meals in style with this elegant ceramic dinner set. Includes plates, bowls, and mugs for 6 people. Dishwasher and microwave safe.",
        sizes: ["6-Piece Set"],
        colors: ["#FFFFFF", "#F5F5DC"],
        specifications: {
            "Pieces": "24 pieces",
            "Material": "Ceramic",
            "Dishwasher Safe": "Yes",
            "Microwave Safe": "Yes"
        },
        reviews: [
            { name: "Home Chef", rating: 5, comment: "Beautiful set, great quality!" }
        ]
    }
];

// Get product by ID
function getProductById(id) {
    return products.find(product => product.id === parseInt(id));
}

// Get products by category
function getProductsByCategory(category) {
    if (category === 'all') return products;
    return products.filter(product => product.category === category);
}

// Search products
function searchProducts(query) {
    const lowerQuery = query.toLowerCase();
    return products.filter(product => 
        product.name.toLowerCase().includes(lowerQuery) ||
        product.description.toLowerCase().includes(lowerQuery) ||
        product.category.toLowerCase().includes(lowerQuery)
    );
}

// Get related products
function getRelatedProducts(currentProductId, category, limit = 4) {
    return products
        .filter(p => p.id !== currentProductId && p.category === category)
        .slice(0, limit);
}

