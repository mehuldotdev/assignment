import type { Product } from "@/types/product";

export const PRODUCTS: Product[] = [
  {
    id: "running-shoes",
    title: "Running Shoes",
    brand: "AeroStep",
    category: "Clothing",
    price: 99,
    originalPrice: 129,
    rating: 4.7,
    reviewCount: 184,
    badge: "Best Seller",
    inStock: true,
    image: "/images/products/running-shoes.svg",
    gallery: [
      { src: "/images/products/running-shoes.svg", label: "Studio Side Profile" },
      { src: "/images/products/running-shoes.svg", label: "Cushioning & Knit Detail" },
      { src: "/images/products/running-shoes.svg", label: "Outsole Grip View" },
    ],
    description:
      "Engineered with breathable dual-density knit mesh and nitrogen-infused EVA midsole cushioning for responsive daily mileage and effortless energy return.",
    highlights: [
      "Featherweight 240g build with seamless engineered knit upper",
      "High-rebound dual-foam midsole absorbs high-impact heel strikes",
      "Carbon-rubber traction pods built for wet pavement and track",
    ],
    specs: {
      Weight: "240g (Men's US 9)",
      Drop: "8 mm",
      Upper: "Breathable AeroKnit Mesh",
      Fit: "True to size",
    },
    reviews: [
      {
        id: "rev-rs-1",
        author: "Marcus Vance",
        rating: 5,
        date: "2026-11-18",
        title: "Zero break-in time, super responsive",
        comment:
          "Put 40 miles on these in the first two weeks. The forefoot snap feels quick without sacrificing heel comfort on concrete.",
        verified: true,
      },
      {
        id: "rev-rs-2",
        author: "Priya Nair",
        rating: 4,
        date: "2026-10-29",
        title: "Great daily trainer at $99",
        comment:
          "Ventilation is excellent and the heel collar locks down securely. Easily competes with $160 trainers.",
        verified: true,
      },
    ],
  },
  {
    id: "wireless-headphones",
    title: "Wireless Headphones",
    brand: "SonicPulse",
    category: "Electronics",
    price: 149,
    originalPrice: 189,
    rating: 4.8,
    reviewCount: 312,
    badge: "Top Rated",
    inStock: true,
    image: "/images/products/wireless-headphones.svg",
    gallery: [
      { src: "/images/products/wireless-headphones.svg", label: "Studio Front" },
      { src: "/images/products/wireless-headphones.svg", label: "Ear Cup & ANC Mic" },
      { src: "/images/products/wireless-headphones.svg", label: "Foldable Travel Form" },
    ],
    description:
      "Studio-tuned 40mm dynamic drivers paired with hybrid active noise cancellation, multipoint Bluetooth 5.4, and 45-hour battery endurance.",
    highlights: [
      "Hybrid ANC reduces ambient cabin and office noise by up to 42dB",
      "Memory-foam protein leather ear cushions for all-day comfort",
      "USB-C fast charge delivers 5 hours of playback in 10 minutes",
    ],
    specs: {
      Drivers: "40mm Custom Beryllium",
      Battery: "45 hrs (ANC On)",
      Connectivity: "Bluetooth 5.4 + 3.5mm",
      Weight: "258g",
    },
    reviews: [
      {
        id: "rev-wh-1",
        author: "Elena Rostova",
        rating: 5,
        date: "2026-12-02",
        title: "Crystal clear calls and punchy sub-bass",
        comment:
          "Multipoint switching between my MacBook and phone works instantaneously. Noise cancellation blocks out open-office chatter.",
        verified: true,
      },
      {
        id: "rev-wh-2",
        author: "Daniel Kim",
        rating: 5,
        date: "2026-11-12",
        title: "Battery lasts forever",
        comment:
          "Took a transatlantic flight and worked a full week without reaching for the charger once.",
        verified: true,
      },
    ],
  },
  {
    id: "backpack",
    title: "Backpack",
    brand: "UrbanCarry",
    category: "Clothing",
    price: 129,
    rating: 4.6,
    reviewCount: 142,
    inStock: true,
    image: "/images/products/backpack.svg",
    gallery: [
      { src: "/images/products/backpack.svg", label: "Front Profile" },
      { src: "/images/products/backpack.svg", label: "Padded Laptop Sleeve" },
      { src: "/images/products/backpack.svg", label: "Weatherproof Shell" },
    ],
    description:
      "Weather-sealed 24L commuter pack crafted from recycled ballistic nylon with a suspended 16-inch laptop compartment and magnetic quick-access pocket.",
    highlights: [
      "Water-repellent 840D ballistic nylon with YKK AquaGuard zippers",
      "Suspended false-bottom laptop sleeve fits up to 16-inch laptops",
      "Breathable contoured EVA back panel with luggage pass-through",
    ],
    specs: {
      Capacity: "24 Liters",
      Material: "840D Recycled Ballistic Nylon",
      Laptop: "Up to 16-inch",
      Weight: "1.05 kg",
    },
    reviews: [
      {
        id: "rev-bp-1",
        author: "Liam O'Connor",
        rating: 5,
        date: "2026-11-24",
        title: "Built like a tank, stays slim",
        comment:
          "Stands upright on its own when packed and kept my laptop bone dry during a heavy downpour.",
        verified: true,
      },
    ],
  },
  {
    id: "smartwatch",
    title: "Smartwatch",
    brand: "Chronos",
    category: "Electronics",
    price: 249,
    originalPrice: 299,
    rating: 4.7,
    reviewCount: 228,
    badge: "New Gen",
    inStock: true,
    image: "/images/products/smartwatch.svg",
    gallery: [
      { src: "/images/products/smartwatch.svg", label: "AMOLED Display" },
      { src: "/images/products/smartwatch.svg", label: "Titanium Crown Detail" },
      { src: "/images/products/smartwatch.svg", label: "Sport Band Fit" },
    ],
    description:
      "Always-on 1.9-inch LTPO AMOLED smartwatch with dual-frequency GPS, continuous HRV & SpO2 telemetry, and 7-day battery life in an anodized aluminum chassis.",
    highlights: [
      "2,000-nit sapphire-glass display stays sharp in direct sunlight",
      "Dual-band L1+L5 GPS tracks urban and trail runs accurately",
      "5ATM water resistance for open-water swim tracking",
    ],
    specs: {
      Display: '1.9" LTPO AMOLED',
      Battery: "Up to 7 days",
      Waterproof: "5ATM / 50m",
      Sensors: "HR, SpO2, Skin Temp, GPS",
    },
    reviews: [
      {
        id: "rev-sw-1",
        author: "Sofia Alvarez",
        rating: 5,
        date: "2026-11-30",
        title: "Finally a smartwatch I only charge weekly",
        comment:
          "Screen brightness is incredible outdoors and sleep stage accuracy aligns closely with my chest strap.",
        verified: true,
      },
    ],
  },
  {
    id: "sunglasses",
    title: "Sunglasses",
    brand: "VisionLux",
    category: "Clothing",
    price: 149,
    rating: 4.5,
    reviewCount: 96,
    inStock: true,
    image: "/images/products/sunglasses.svg",
    gallery: [
      { src: "/images/products/sunglasses.svg", label: "Three-Quarter View" },
      { src: "/images/products/sunglasses.svg", label: "Polarized Lens Tint" },
      { src: "/images/products/sunglasses.svg", label: "Acetate Hinge Detail" },
    ],
    description:
      "Hand-finished bio-acetate frames fitted with Japanese polarized CR-39 lenses offering 100% UVA/UVB filtration and anti-reflective inner coating.",
    highlights: [
      "Polarized optics eliminate harsh road and water glare",
      "Five-barrel stainless steel hinges with custom wire core",
      "Includes micro-suede hard travel case and cleaning cloth",
    ],
    specs: {
      Frame: "Italian Bio-Acetate",
      Lenses: "Polarized UV400 CR-39",
      Bridge: "19 mm",
      Width: "142 mm",
    },
    reviews: [
      {
        id: "rev-sg-1",
        author: "Noah Bennett",
        rating: 5,
        date: "2026-10-14",
        title: "Lightweight with razor-sharp optics",
        comment:
          "No distortion around the edges and zero nose-bridge pinch even after hours of driving.",
        verified: true,
      },
    ],
  },
  {
    id: "digital-camera",
    title: "Digital Camera",
    brand: "OpticPro",
    category: "Electronics",
    price: 499,
    originalPrice: 579,
    rating: 4.9,
    reviewCount: 165,
    badge: "Pro Choice",
    inStock: true,
    image: "/images/products/digital-camera.svg",
    gallery: [
      { src: "/images/products/digital-camera.svg", label: "Body & Prime Lens" },
      { src: "/images/products/digital-camera.svg", label: "Top Control Dials" },
      { src: "/images/products/digital-camera.svg", label: "APS-C Sensor Mount" },
    ],
    description:
      "Compact 26MP APS-C mirrorless camera with phase-detect eye autofocus, 4K60 10-bit video capture, and tactile magnesium-alloy exposure dials.",
    highlights: [
      "26.1MP back-illuminated sensor delivers clean ISO up to 12,800",
      "AI subject-tracking autofocus locks onto eyes in 0.02s",
      "5-axis in-body stabilization for sharp handheld low-light shots",
    ],
    specs: {
      Sensor: "26.1MP APS-C BSI CMOS",
      Video: "4K 60fps 10-bit",
      Stabilization: "5-Axis IBIS (6.5 stops)",
      Body: "Weather-Sealed Magnesium",
    },
    reviews: [
      {
        id: "rev-dc-1",
        author: "Hannah Cho",
        rating: 5,
        date: "2026-12-05",
        title: "Unbelievable dynamic range for under $500",
        comment:
          "Brought this on a two-week Japan trip. Colors straight out of camera are rich and filmic.",
        verified: true,
      },
    ],
  },
  {
    id: "t-shirt",
    title: "T-shirt",
    brand: "PureWeave",
    category: "Clothing",
    price: 29,
    rating: 4.6,
    reviewCount: 410,
    inStock: true,
    image: "/images/products/t-shirt.svg",
    gallery: [
      { src: "/images/products/t-shirt.svg", label: "Slate Blue Fit" },
      { src: "/images/products/t-shirt.svg", label: "220gsm Combed Jersey" },
      { src: "/images/products/t-shirt.svg", label: "Ribbed Collar Detail" },
    ],
    description:
      "Heavyweight 220gsm organic Supima cotton crew tee, garment-washed for zero shrinkage and finished with a structured stay-flat ribbed collar.",
    highlights: [
      "100% GOTS-certified organic long-staple combed cotton",
      "Pre-shrunk enzyme wash gives a soft, lived-in drape from day one",
      "Reinforced shoulder seams retain silhouette wash after wash",
    ],
    specs: {
      Fabric: "220gsm Organic Cotton",
      Fit: "Tailored Relaxed",
      Care: "Machine wash cold",
      Origin: "Fair Trade Certified",
    },
    reviews: [
      {
        id: "rev-ts-1",
        author: "Owen Patel",
        rating: 5,
        date: "2026-11-08",
        title: "The collar actually stays crisp",
        comment:
          "Ordered one in slate blue and immediately came back for three more. Weight is spot-on for layering or solo wear.",
        verified: true,
      },
    ],
  },
  {
    id: "smartphone",
    title: "Smartphone",
    brand: "NovaTech",
    category: "Electronics",
    price: 699,
    originalPrice: 799,
    rating: 4.8,
    reviewCount: 519,
    badge: "Flagship",
    inStock: true,
    image: "/images/products/smartphone.svg",
    gallery: [
      { src: "/images/products/smartphone.svg", label: "Edge-to-Edge OLED" },
      { src: "/images/products/smartphone.svg", label: "Triple Camera Array" },
      { src: "/images/products/smartphone.svg", label: "Aerospace Aluminum Frame" },
    ],
    description:
      "Flagship 6.5-inch 120Hz ProMotion OLED smartphone powered by a 4nm octa-core silicon chip, 50MP OIS triple camera system, and 5,000mAh all-day battery.",
    highlights: [
      "Adaptive 1–120Hz OLED display with Ceramic Shield protection",
      "50MP main sensor with 3x optical telephoto and night RAW mode",
      "5G unlocked with 256GB NVMe storage and 45W wired + MagCharge",
    ],
    specs: {
      Display: '6.5" 120Hz OLED',
      Storage: "256GB / 12GB RAM",
      Camera: "50MP + 48MP + 12MP Tele",
      Battery: "5,000mAh (45W Fast)",
    },
    reviews: [
      {
        id: "rev-sp-1",
        author: "Aarav Mehta",
        rating: 5,
        date: "2026-12-08",
        title: "Flagship performance without the $1,100 markup",
        comment:
          "120Hz scrolling is buttery smooth, camera night mode nails skin tones, and I routinely end the day at 35% battery.",
        verified: true,
      },
      {
        id: "rev-sp-2",
        author: "Claire Dubois",
        rating: 5,
        date: "2026-11-22",
        title: "Clean UI and stellar build quality",
        comment:
          "Matte aluminum rails feel great in hand and the 3x telephoto lens is crisp.",
        verified: true,
      },
    ],
  },
  {
    id: "desk-lamp",
    title: "Minimalist Desk Lamp",
    brand: "NordicCraft",
    category: "Home",
    price: 89,
    rating: 4.7,
    reviewCount: 118,
    inStock: true,
    image: "/images/products/desk-lamp.svg",
    gallery: [
      { src: "/images/products/desk-lamp.svg", label: "Architect Profile" },
      { src: "/images/products/desk-lamp.svg", label: "Stepless Dimmer Dial" },
      { src: "/images/products/desk-lamp.svg", label: "Weighted Base" },
    ],
    description:
      "Precision-balanced aluminum architect task lamp featuring CRI 97+ flicker-free LED optics and stepless 2700K–5000K color temperature control.",
    highlights: [
      "High-CRI 97+ lighting renders true-to-life colors without eye strain",
      "Dual-pivot friction hinges hold any angle smoothly",
      "Touch-capacitive dimmer with integrated USB-C device charging port",
    ],
    specs: {
      Luminance: "950 Lumens (CRI 97+)",
      ColorTemp: "2700K – 5000K",
      Material: "CNC Anodized Aluminum",
      Power: "12W USB-C PD Included",
    },
    reviews: [
      {
        id: "rev-dl-1",
        author: "Ethan Brooks",
        rating: 5,
        date: "2026-11-15",
        title: "Perfect warm-to-daylight desk lighting",
        comment:
          "Zero screen glare on my ultrawide monitor and the weighted base doesn't budge when adjusting the arm.",
        verified: true,
      },
    ],
  },
  {
    id: "coffee-set",
    title: "Ceramic Pour-Over Set",
    brand: "NordicCraft",
    category: "Home",
    price: 54,
    rating: 4.8,
    reviewCount: 203,
    badge: "Artisan",
    inStock: true,
    image: "/images/products/coffee-set.svg",
    gallery: [
      { src: "/images/products/coffee-set.svg", label: "Dripper, Carafe & Mug" },
      { src: "/images/products/coffee-set.svg", label: "Walnut Collar Grip" },
      { src: "/images/products/coffee-set.svg", label: "Spiral Ribbed Cone" },
    ],
    description:
      "Kiln-fired stoneware pour-over coffee dripper, borosilicate glass carafe with walnut collar, and two matching double-glazed tasting mugs.",
    highlights: [
      "Spiral interior ribs regulate extraction speed for clean, sweet cups",
      "Thermal-shock resistant borosilicate glass server (600ml)",
      "Dishwasher-safe stoneware mugs and dripper",
    ],
    specs: {
      Capacity: "600 ml (3–4 cups)",
      Materials: "Stoneware, Glass, Walnut",
      FilterSize: "Standard #02 Cone",
      Pieces: "Dripper + Server + 2 Mugs",
    },
    reviews: [
      {
        id: "rev-cs-1",
        author: "Maya Lin",
        rating: 5,
        date: "2026-12-01",
        title: "Looks sculptural on the counter",
        comment:
          "The stoneware holds heat noticeably better than plastic cones, and the cobalt glaze is gorgeous.",
        verified: true,
      },
    ],
  },
  {
    id: "air-purifier",
    title: "Smart Air Purifier",
    brand: "NovaTech",
    category: "Home",
    price: 189,
    originalPrice: 229,
    rating: 4.6,
    reviewCount: 154,
    inStock: true,
    image: "/images/products/air-purifier.svg",
    gallery: [
      { src: "/images/products/air-purifier.svg", label: "360° Intake Tower" },
      { src: "/images/products/air-purifier.svg", label: "PM2.5 Air Quality Ring" },
      { src: "/images/products/air-purifier.svg", label: "True HEPA H13 Filter" },
    ],
    description:
      "True HEPA H13 + activated carbon purifier engineered for rooms up to 480 sq ft with whisper-quiet 21dB sleep mode and laser PM2.5 sensing.",
    highlights: [
      "Captures 99.97% of dust, pollen, pet dander, and ultrafine particles",
      "Auto-mode dynamically adjusts fan speed via real-time laser particle sensor",
      "Whisper-quiet 21dB sleep setting with dimmable status LEDs",
    ],
    specs: {
      Coverage: "Up to 480 sq ft",
      Filtration: "3-Stage True HEPA H13",
      Noise: "21dB (Sleep) – 48dB (Turbo)",
      CADR: "240 CFM",
    },
    reviews: [
      {
        id: "rev-ap-1",
        author: "Grace Morales",
        rating: 5,
        date: "2026-11-10",
        title: "Noticeable allergy relief in 48 hours",
        comment:
          "Runs silently in my bedroom overnight and ramps up automatically whenever I cook.",
        verified: true,
      },
    ],
  },
  {
    id: "laptop-stand",
    title: "Ergonomic Laptop Stand",
    brand: "UrbanCarry",
    category: "Home",
    price: 79,
    rating: 4.9,
    reviewCount: 277,
    inStock: true,
    image: "/images/products/laptop-stand.svg",
    gallery: [
      { src: "/images/products/laptop-stand.svg", label: "Anodized Aluminum Riser" },
      { src: "/images/products/laptop-stand.svg", label: "Cable Pass-Through" },
      { src: "/images/products/laptop-stand.svg", label: "Silicone Grip Detail" },
    ],
    description:
      "Solid CNC-milled aerospace aluminum laptop riser elevating screens 6 inches to eye level with an integrated cable cutout and open-air thermal ventilation.",
    highlights: [
      "Supports laptops up to 17 inches and 10 kg without wobble",
      "Medical-grade silicone pads prevent chassis scratches and slipping",
      "Integrated rear cable grommet keeps desk wiring invisible",
    ],
    specs: {
      Elevation: "152 mm (6 inches)",
      Material: "6061-T6 Anodized Aluminum",
      Compatibility: '11" – 17" Laptops',
      Weight: "890g",
    },
    reviews: [
      {
        id: "rev-ls-1",
        author: "David Kim",
        rating: 5,
        date: "2026-12-03",
        title: "Rock-solid even while typing",
        comment:
          "Zero bounce, matches Space Silver laptops seamlessly, and cleared space underneath for my keyboard.",
        verified: true,
      },
    ],
  },
];

export const BRANDS: string[] = Array.from(
  new Set(PRODUCTS.map((product) => product.brand))
).sort((a, b) => a.localeCompare(b));

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  return PRODUCTS.filter(
    (candidate) =>
      candidate.id !== product.id && candidate.category === product.category
  ).slice(0, limit);
}
