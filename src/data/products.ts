import { Product } from "@/types/product";

export const PRODUCTS: Product[] = [
  {
    id: "running-shoes",
    title: "Running Shoes",
    price: 99,
    category: "Clothing",
    brand: "StrideLab",
    description:
      "Lightweight breathable mesh running shoes engineered with responsive dual-density foam cushioning for daily road training and all-day comfort.",
    image: "/images/products/running-shoes.png",
    gallery: [
      "/images/products/running-shoes.png",
      "/images/products/running-shoes.png",
      "/images/products/running-shoes.png",
    ],
    rating: 4.5,
    reviewCount: 128,
    inStock: true,
    specs: {
      Weight: "245g (US 9)",
      Upper: "Engineered Knit Mesh",
      Midsole: "Dual-Density EVA",
      Drop: "8mm",
    },
    reviews: [
      {
        id: "rev-1",
        author: "Aarav M.",
        rating: 5,
        date: "2026-11-12",
        title: "Super light for 10K runs",
        comment:
          "True to size, breathable upper, and zero heel slip right out of the box.",
        verified: true,
      },
      {
        id: "rev-2",
        author: "Elena R.",
        rating: 4,
        date: "2026-10-28",
        title: "Great daily trainer",
        comment:
          "Cushioning feels balanced—neither too mushy nor too firm.",
        verified: true,
      },
    ],
  },
  {
    id: "wireless-headphones",
    title: "Wireless Headphones",
    price: 149,
    category: "Electronics",
    brand: "SoundCore",
    description:
      "Active noise-canceling wireless audio gear with 40-hour battery life, multipoint Bluetooth 5.3 pairing, and studio-tuned acoustics.",
    image: "/images/products/wireless-headphones.png",
    gallery: [
      "/images/products/wireless-headphones.png",
      "/images/products/wireless-headphones.png",
    ],
    rating: 4.6,
    reviewCount: 214,
    inStock: true,
    specs: {
      Connectivity: "Bluetooth 5.3 + USB-C",
      Battery: "40 Hours (ANC On)",
      Driver: "40mm Dynamic",
      Weight: "252g",
    },
    reviews: [
      {
        id: "rev-3",
        author: "Marcus T.",
        rating: 5,
        date: "2026-11-19",
        title: "Crisp sound and solid battery",
        comment:
          "Lasted an entire week of commuting without needing a recharge.",
        verified: true,
      },
    ],
  },
  {
    id: "backpack",
    title: "Backpack",
    price: 129,
    category: "Clothing",
    brand: "NorthPeak",
    description:
      "Water-resistant 24L commuter backpack featuring a padded 16-inch laptop sleeve, hidden passport pocket, and ergonomic airflow back panel.",
    image: "/images/products/backpack.png",
    gallery: [
      "/images/products/backpack.png",
      "/images/products/backpack.png",
    ],
    rating: 4.7,
    reviewCount: 94,
    inStock: true,
    specs: {
      Capacity: "24 Liters",
      Material: "900D Recycled Ballistic Nylon",
      Laptop: "Fits up to 16-inch",
      Weight: "890g",
    },
    reviews: [
      {
        id: "rev-4",
        author: "Priya S.",
        rating: 5,
        date: "2026-11-05",
        title: "Clean minimal look",
        comment:
          "Holds my MacBook Pro, charger, and gym clothes without looking bulky.",
        verified: true,
      },
    ],
  },
  {
    id: "smartwatch",
    title: "Smartwatch",
    price: 249,
    category: "Electronics",
    brand: "PulseTech",
    description:
      "AMOLED fitness and productivity smartwatch with dual-band GPS, continuous heart-rate & SpO2 tracking, and 7-day battery endurance.",
    image: "/images/products/smartwatch.png",
    gallery: [
      "/images/products/smartwatch.png",
      "/images/products/smartwatch.png",
    ],
    rating: 4.4,
    reviewCount: 163,
    inStock: true,
    specs: {
      Display: "1.75\" AMOLED Always-On",
      Waterproof: "5 ATM (50m)",
      Battery: "Up to 7 Days",
      Sensors: "HR, SpO2, GPS",
    },
    reviews: [
      {
        id: "rev-5",
        author: "Daniel K.",
        rating: 4,
        date: "2026-10-19",
        title: "Bright screen outdoors",
        comment:
          "GPS locks quickly and notifications are instant.",
        verified: true,
      },
    ],
  },
  {
    id: "sunglasses",
    title: "Sunglasses",
    price: 149,
    category: "Clothing",
    brand: "SolFrame",
    description:
      "Polarized UV400 acetate sunglasses with anti-reflective inner coating and lightweight titanium spring hinges for glare-free clarity.",
    image: "/images/products/sunglasses.png",
    gallery: [
      "/images/products/sunglasses.png",
      "/images/products/sunglasses.png",
    ],
    rating: 4.6,
    reviewCount: 72,
    inStock: true,
    specs: {
      Protection: "100% UV400 Polarized",
      Frame: "Italian Bio-Acetate",
      Hinges: "Titanium Spring",
      Weight: "28g",
    },
    reviews: [
      {
        id: "rev-6",
        author: "Chloe W.",
        rating: 5,
        date: "2026-11-01",
        title: "Zero glare while driving",
        comment:
          "Frame feels sturdy and doesn't pinch behind the ears.",
        verified: true,
      },
    ],
  },
  {
    id: "digital-camera",
    title: "Digital Camera",
    price: 499,
    category: "Electronics",
    brand: "OptiLens",
    description:
      "24.2MP APS-C mirrorless digital camera with 4K 60fps video capture, fast hybrid autofocus, and Wi-Fi instant mobile transfer.",
    image: "/images/products/digital-camera.png",
    gallery: [
      "/images/products/digital-camera.png",
      "/images/products/digital-camera.png",
    ],
    rating: 4.8,
    reviewCount: 112,
    inStock: true,
    specs: {
      Sensor: "24.2MP APS-C CMOS",
      Video: "4K UHD @ 60fps",
      ISO: "100 - 51,200",
      Storage: "SD UHS-II",
    },
    reviews: [
      {
        id: "rev-7",
        author: "Liam N.",
        rating: 5,
        date: "2026-11-22",
        title: "Sharp low-light performance",
        comment:
          "Compact enough for travel with crisp RAW files.",
        verified: true,
      },
    ],
  },
  {
    id: "t-shirt",
    title: "T-shirt",
    price: 29,
    category: "Clothing",
    brand: "EssentialCo",
    description:
      "Heavyweight 220gsm combed organic cotton crewneck t-shirt with pre-shrunk relaxed fit and reinforced collar ribbing.",
    image: "/images/products/t-shirt.png",
    gallery: [
      "/images/products/t-shirt.png",
      "/images/products/t-shirt.png",
    ],
    rating: 4.3,
    reviewCount: 305,
    inStock: true,
    specs: {
      Fabric: "100% Organic Cotton (220gsm)",
      Fit: "Relaxed Crewneck",
      Care: "Machine Wash Cold",
      Origin: "Fair Trade Certified",
    },
    reviews: [
      {
        id: "rev-8",
        author: "Noah B.",
        rating: 4,
        date: "2026-10-14",
        title: "Soft & thick fabric",
        comment:
          "Holds its shape well after multiple washes.",
        verified: true,
      },
    ],
  },
  {
    id: "smartphone",
    title: "Smartphone",
    price: 699,
    category: "Electronics",
    brand: "ApexMobile",
    featured: true,
    description:
      "6.7-inch 120Hz LTPO OLED flagship smartphone powered by a 4nm octa-core processor, triple 50MP OIS camera array, and 65W fast charging.",
    image: "/images/products/smartphone.png",
    gallery: [
      "/images/products/smartphone.png",
      "/images/products/smartphone.png",
      "/images/products/smartphone.png",
    ],
    rating: 4.2,
    reviewCount: 418,
    inStock: true,
    specs: {
      Display: "6.7\" 120Hz OLED",
      Storage: "256GB UFS 4.0",
      Camera: "50MP + 12MP + 10MP",
      Battery: "5000mAh / 65W Fast Charge",
    },
    reviews: [
      {
        id: "rev-9",
        author: "Sophia L.",
        rating: 5,
        date: "2026-11-29",
        title: "Silky smooth 120Hz display",
        comment:
          "Camera stabilization is phenomenal and battery easily lasts 1.5 days.",
        verified: true,
      },
      {
        id: "rev-10",
        author: "Ryan P.",
        rating: 4,
        date: "2026-11-15",
        title: "Great value flagship",
        comment:
          "Fast charging from 0 to 80% in under 25 minutes is a game changer.",
        verified: true,
      },
    ],
  },
  {
    id: "desk-lamp",
    title: "Minimalist Desk Lamp",
    price: 79,
    category: "Home",
    brand: "LuminaHome",
    description:
      "Adjustable matte-black architectural LED desk lamp with stepless dimming, 3000K–5500K color temperature control, and USB-C charging port.",
    image: "/images/products/desk-lamp.svg",
    gallery: ["/images/products/desk-lamp.svg"],
    rating: 4.7,
    reviewCount: 88,
    inStock: true,
    specs: {
      Brightness: "800 Lumens (CRI 95+)",
      ColorTemp: "3000K - 5500K",
      Material: "Anodized Aluminum",
      Port: "Built-in USB-C 10W",
    },
    reviews: [
      {
        id: "rev-11",
        author: "Hannah G.",
        rating: 5,
        date: "2026-11-10",
        title: "Zero flicker on video calls",
        comment:
          "Looks sleek on my desk and the warm light mode is easy on the eyes at night.",
        verified: true,
      },
    ],
  },
  {
    id: "coffee-maker",
    title: "Pour-Over Coffee Maker",
    price: 119,
    category: "Home",
    brand: "BrewCraft",
    description:
      "Precision temperature-controlled pour-over coffee brewer with borosilicate glass carafe and reusable stainless steel micro-filter.",
    image: "/images/products/coffee-maker.svg",
    gallery: ["/images/products/coffee-maker.svg"],
    rating: 4.8,
    reviewCount: 142,
    inStock: true,
    specs: {
      Capacity: "800ml (6 Cups)",
      Temperature: "92°C - 96°C PID",
      Carafe: "Borosilicate Glass",
      Power: "1200W",
    },
    reviews: [
      {
        id: "rev-12",
        author: "Ethan V.",
        rating: 5,
        date: "2026-11-18",
        title: "Cafe-grade morning brew",
        comment:
          "Consistent bloom cycle and super easy to clean.",
        verified: true,
      },
    ],
  },
];

export const CATEGORIES: ("All" | "Electronics" | "Clothing" | "Home")[] = [
  "All",
  "Electronics",
  "Clothing",
  "Home",
];

export const BRANDS: string[] = Array.from(
  new Set(PRODUCTS.map((p) => p.brand))
).sort();

export const MAX_PRICE = 1000;
