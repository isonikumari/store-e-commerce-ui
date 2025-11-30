export interface Product {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  category: string;
  tags: string[];
  rating: number;
  images: string[];
  description: string;
  inStock?: boolean;
}

export const products: Product[] = [
  {
    id: "p001",
    name: "Cozy Knit Sweater",
    price: 1299,
    oldPrice: 1599,
    category: "Clothing",
    tags: ["sweater", "winter", "cozy"],
    rating: 4.6,
    images: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1620799139834-6b8f844fbe61?w=800&h=800&fit=crop"
    ],
    description: "Soft knit sweater made from breathable fabric. Available in S, M, L.",
    inStock: true
  },
  {
    id: "p002",
    name: "Classic Leather Wallet",
    price: 699,
    category: "Accessories",
    tags: ["wallet", "leather"],
    rating: 4.4,
    images: ["https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&h=800&fit=crop"],
    description: "Slim tri-fold leather wallet with RFID protection.",
    inStock: true
  },
  {
    id: "p003",
    name: "Ceramic Coffee Mug Set",
    price: 899,
    oldPrice: 1099,
    category: "Home & Kitchen",
    tags: ["mug", "ceramic", "kitchen"],
    rating: 4.8,
    images: ["https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&h=800&fit=crop"],
    description: "Set of 4 handcrafted ceramic mugs. Dishwasher safe.",
    inStock: true
  },
  {
    id: "p004",
    name: "Minimalist Desk Lamp",
    price: 1499,
    category: "Electronics",
    tags: ["lamp", "desk", "lighting"],
    rating: 4.5,
    images: ["https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&h=800&fit=crop"],
    description: "Adjustable LED desk lamp with touch controls and 3 brightness levels.",
    inStock: true
  },
  {
    id: "p005",
    name: "Canvas Tote Bag",
    price: 599,
    category: "Accessories",
    tags: ["bag", "tote", "canvas"],
    rating: 4.3,
    images: ["https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&h=800&fit=crop"],
    description: "Eco-friendly canvas tote bag. Perfect for daily use.",
    inStock: true
  },
  {
    id: "p006",
    name: "Wireless Bluetooth Headphones",
    price: 2499,
    oldPrice: 2999,
    category: "Electronics",
    tags: ["headphones", "wireless", "audio"],
    rating: 4.7,
    images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop"],
    description: "Premium wireless headphones with noise cancellation and 30-hour battery life.",
    inStock: true
  },
  {
    id: "p007",
    name: "Scented Candle Collection",
    price: 799,
    category: "Home & Kitchen",
    tags: ["candle", "scented", "home"],
    rating: 4.6,
    images: ["https://images.unsplash.com/photo-1602874801006-39663e8e7b02?w=800&h=800&fit=crop"],
    description: "Set of 3 soy wax candles with natural scents. Burns for 40+ hours.",
    inStock: true
  },
  {
    id: "p008",
    name: "Stainless Steel Water Bottle",
    price: 899,
    category: "Sports & Outdoors",
    tags: ["bottle", "water", "insulated"],
    rating: 4.5,
    images: ["https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&h=800&fit=crop"],
    description: "Insulated 750ml water bottle. Keeps drinks cold for 24 hours, hot for 12 hours.",
    inStock: true
  },
  {
    id: "p009",
    name: "Premium Yoga Mat",
    price: 1199,
    category: "Sports & Outdoors",
    tags: ["yoga", "mat", "fitness"],
    rating: 4.7,
    images: ["https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&h=800&fit=crop"],
    description: "Non-slip eco-friendly yoga mat with carrying strap. 6mm thickness.",
    inStock: true
  },
  {
    id: "p010",
    name: "Vintage Polaroid Camera",
    price: 3499,
    oldPrice: 3999,
    category: "Electronics",
    tags: ["camera", "polaroid", "photography"],
    rating: 4.8,
    images: ["https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&h=800&fit=crop"],
    description: "Instant camera with automatic exposure. Includes film pack.",
    inStock: true
  },
  {
    id: "p011",
    name: "Cotton Throw Blanket",
    price: 1599,
    category: "Home & Kitchen",
    tags: ["blanket", "cotton", "cozy"],
    rating: 4.4,
    images: ["https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800&h=800&fit=crop"],
    description: "Soft 100% cotton throw blanket. Machine washable. 150x200cm.",
    inStock: true
  },
  {
    id: "p012",
    name: "Denim Jacket",
    price: 2199,
    category: "Clothing",
    tags: ["jacket", "denim", "casual"],
    rating: 4.5,
    images: ["https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800&h=800&fit=crop"],
    description: "Classic denim jacket with vintage wash. Available in XS to XL.",
    inStock: true
  }
];

export const categories = [
  "All",
  "Clothing",
  "Accessories",
  "Home & Kitchen",
  "Electronics",
  "Sports & Outdoors"
];
