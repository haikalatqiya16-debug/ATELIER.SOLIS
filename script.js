const FALLBACK_PHOTO = "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80";
const REVIEWS_STORAGE_KEY = "atelier_solis_reviews_final_v2";

const PRODUCTS = [
  // --- BRAND INDONESIA ---
  {
    id: 1,
    name: "Somethinc Niacinamide + Moisture Beet Serum",
    brand: "Somethinc",
    origin: "indo",
    originLabel: "Brand Indonesia",
    category: "serum",
    categoryLabel: "Serum",
    sizes: [
      { label: "Kecil • 20 ml", price: 89000 },
      { label: "Besar • 40 ml", price: 149000 }
    ],
    gallery: [
      { label: "Produk", url: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80" },
      { label: "Tekstur Serum", url: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80" },
      { label: "Hasil di Kulit", url: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80" }
    ],
    skinResult: "Kulit tampak lebih cerah merata, lembap kenyal, dan tekstur pori tampak halus.",
    description: "Serum ringan dengan kandungan Niacinamide dan ekstrak bit untuk menjaga kelembapan serta kecerahan kulit.",
    ingredients: "Niacinamide 10%, Beet Root Extract, Hydrolyzed Hyaluronic Acid",
    usage: "Teteskan 3–5 tetes pada wajah bersih pagi dan malam sebelum pelembap."
  },
  {
    id: 2,
    name: "Avoskin Miraculous Refining Toner",
    brand: "Avoskin Beauty",
    origin: "indo",
    originLabel: "Brand Indonesia",
    category: "serum",
    categoryLabel: "Serum",
    sizes: [
      { label: "Kecil • 20 ml (Travel)", price: 69000 },
      { label: "Besar • 100 ml (Full)", price: 189000 }
    ],
    gallery: [
      { label: "Produk", url: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80" },
      { label: "Tekstur Cair", url: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?auto=format&fit=crop&w=800&q=80" },
      { label: "Hasil di Kulit", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80" }
    ],
    skinResult: "Permukaan kulit terasa lebih halus, bersih dari sel kulit mati, dan tampak glowing.",
    description: "Toner eksfoliasi lembut dengan kombinasi AHA-BHA-PHA dan ekstrak alami untuk meratakan tekstur kulit.",
    ingredients: "AHA 5%, BHA 1%, PHA 2%, Niacinamide, Tea Tree",
    usage: "Tuang pada kapas atau telapak tangan, usapkan lembut pada wajah malam hari 2–3 kali seminggu."
  },
  {
    id: 3,
    name: "Skintific 5X Ceramide Barrier Moisture Gel",
    brand: "Skintific ID",
    origin: "indo",
    originLabel: "Brand Indonesia",
    category: "moisturizer",
    categoryLabel: "Pelembap",
    sizes: [
      { label: "Kecil • 30 g", price: 119000 },
      { label: "Besar • 80 g", price: 229000 }
    ],
    gallery: [
      { label: "Produk", url: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=800&q=80" },
      { label: "Tekstur Gel", url: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80" },
      { label: "Hasil di Kulit", url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80" }
    ],
    skinResult: "Skin barrier terasa tenang, lembap seketika tanpa rasa berat atau berminyak.",
    description: "Pelembap bertekstur gel ringan dengan 5 tipe Ceramide untuk menjaga kekuatan pelindung kulit.",
    ingredients: "5X Ceramide, Hyaluronic Acid, Centella Asiatica, Marine Collagen",
    usage: "Ambil secukupnya dan ratakan ke seluruh wajah pagi serta malam hari."
  },
  {
    id: 4,
    name: "Rose All Day The Realest Lightweight Essence Cushion",
    brand: "Rose All Day Cosmetics",
    origin: "indo",
    originLabel: "Brand Indonesia",
    category: "makeup",
    categoryLabel: "Kosmetik",
    sizes: [
      { label: "Kecil • 10 g (Mini)", price: 115000 },
      { label: "Besar • 15 g (Full)", price: 169000 }
    ],
    gallery: [
      { label: "Produk", url: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80" },
      { label: "Hasil Satin", url: "https://images.unsplash.com/photo-1526510747491-58f928ec870f?auto=format&fit=crop&w=800&q=80" },
      { label: "Look Wajah", url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80" }
    ],
    skinResult: "Hasil akhir satin natural yang menyatu ringan di kulit dan tampak sehat bercahaya.",
    description: "Cushion dengan kandungan skincare essence untuk tampilan wajah halus dan nyaman seharian.",
    ingredients: "Niacinamide, Hyaluronic Acid, UV Filter SPF 40 PA++++",
    usage: "Tekan puff ke bantalan cushion lalu tap lembut merata ke seluruh wajah."
  },
  {
    id: 5,
    name: "Carasun Solar Smart UV Protector SPF 45 PA++++",
    brand: "Carasun",
    origin: "indo",
    originLabel: "Brand Indonesia",
    category: "sunscreen",
    categoryLabel: "SPF",
    sizes: [
      { label: "Kecil • 30 ml", price: 69000 },
      { label: "Besar • 70 ml", price: 129000 }
    ],
    gallery: [
      { label: "Produk", url: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=800&q=80" },
      { label: "Tekstur Ringan", url: "https://images.unsplash.com/photo-1608571423902-eed79ad57278?auto=format&fit=crop&w=800&q=80" },
      { label: "Hasil di Kulit", url: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=80" }
    ],
    skinResult: "Terasa ringan seperti awan, bebas whitecast, dan tidak menyumbat pori.",
    description: "Tabir surya berteknologi CloudLike dengan ekstrak beras untuk iklim tropis.",
    ingredients: "Rice Extract, CityStem, Broad Spectrum UV Filters",
    usage: "Ratakan sebanyak dua ruas jari pada wajah dan leher sebelum beraktivitas."
  },
  {
    id: 6,
    name: "Make Over Powerstay Transferproof Matte Lip Cream",
    brand: "Make Over",
    origin: "indo",
    originLabel: "Brand Indonesia",
    category: "makeup",
    categoryLabel: "Kosmetik",
    sizes: [
      { label: "Kecil • 3.5 g", price: 89000 },
      { label: "Besar • 7 g", price: 135000 }
    ],
    gallery: [
      { label: "Produk", url: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80" },
      { label: "Hasil di Bibir", url: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80" },
      { label: "Look Riasan", url: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80" }
    ],
    skinResult: "Warna intens tahan lama hingga 14 jam tanpa menempel di gelas atau masker.",
    description: "Lip cream matte ringan dengan daya tahan tinggi dan hasil akhir halus di bibir.",
    ingredients: "3D-PigmentLock Technology, Vitamin E, Soft Emollient",
    usage: "Pulaskan merata pada bibir dan diamkan beberapa detik hingga set sempurna."
  },
  {
    id: 7,
    name: "BLP Beauty Face Powder",
    brand: "BLP Beauty",
    origin: "indo",
    originLabel: "Brand Indonesia",
    category: "makeup",
    categoryLabel: "Kosmetik",
    sizes: [
      { label: "Kecil • 6 g (Compact Travel)", price: 105000 },
      { label: "Besar • 10 g (Full Jar)", price: 159000 }
    ],
    gallery: [
      { label: "Produk", url: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80" },
      { label: "Hasil Halus", url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80" },
      { label: "Look Natural", url: "https://images.unsplash.com/photo-1524250506787-1851fb1b3c27?auto=format&fit=crop&w=800&q=80" }
    ],
    skinResult: "Menyamarkan tampilan pori dan mengunci riasan dengan hasil soft-focus alami.",
    description: "Bedak tabur berbutir halus untuk hasil riasan rapi tanpa kesan dempul.",
    ingredients: "Micro-Fine Silica, Kaolin, Soft Focus Mineral",
    usage: "Tap ringan menggunakan puff atau kuas bedak pada area T-zone dan seluruh wajah."
  },
  {
    id: 8,
    name: "Npure Centella Asiatica Face Toner",
    brand: "Npure",
    origin: "indo",
    originLabel: "Brand Indonesia",
    category: "moisturizer",
    categoryLabel: "Pelembap",
    sizes: [
      { label: "Kecil • 30 ml", price: 45000 },
      { label: "Besar • 150 ml", price: 105000 }
    ],
    gallery: [
      { label: "Produk", url: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=80" },
      { label: "Tekstur Segar", url: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80" },
      { label: "Hasil di Kulit", url: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=800&q=80" }
    ],
    skinResult: "Kulit terasa segar, kemerahan ringan mereda, dan kelembapan tetap terjaga.",
    description: "Toner dengan daun Centella Asiatica asli untuk menenangkan serta menyegarkan kulit.",
    ingredients: "Centella Asiatica Leaf, Green Tea, Niacinamide, Tranexamic Acid",
    usage: "Usapkan dengan kapas atau tepuk lembut langsung ke wajah setelah mencuci muka."
  },
  {
    id: 9,
    name: "Studio Tropik DreamSetter Glowy Make-up Setting Spray",
    brand: "Studio Tropik",
    origin: "indo",
    originLabel: "Brand Indonesia",
    category: "makeup",
    categoryLabel: "Kosmetik",
    sizes: [
      { label: "Kecil • 30 ml (Travel)", price: 65000 },
      { label: "Besar • 130 ml (Full)", price: 175000 }
    ],
    gallery: [
      { label: "Produk", url: "https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=800&q=80" },
      { label: "Hasil Dewy", url: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=800&q=80" },
      { label: "Look Riasan", url: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80" }
    ],
    skinResult: "Riasan terkunci tahan lama dengan kilau sehat dewy tanpa terasa lengket.",
    description: "Setting spray dengan partikel halus untuk menjaga riasan tetap segar dan bercahaya.",
    ingredients: "Marrubium Vulgare Extract, Micro-Mist Polymer",
    usage: "Semprotkan merata ke wajah dari jarak 20 cm setelah selesai merias wajah."
  },
  {
    id: 10,
    name: "Implora Cheek & Liptint",
    brand: "Implora Cosmetics",
    origin: "indo",
    originLabel: "Brand Indonesia",
    category: "makeup",
    categoryLabel: "Kosmetik",
    sizes: [
      { label: "Kecil • 3 g", price: 24000 },
      { label: "Besar • 5.5 g", price: 36000 }
    ],
    gallery: [
      { label: "Produk", url: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80" },
      { label: "Hasil Bibir & Pipi", url: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?auto=format&fit=crop&w=800&q=80" },
      { label: "Look Natural", url: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80" }
    ],
    skinResult: "Rona segar alami pada bibir dan pipi dengan tekstur ringan beraroma buah.",
    description: "Liptint multifungsi yang praktis untuk tampilan bibir dan rona pipi sehari-hari.",
    ingredients: "Vitamin C, Omega 3-6-9, Moisturizing Gel Base",
    usage: "Oleskan pada bagian dalam bibir untuk ombre look atau tap ringan di pipi."
  },
  {
    id: 11,
    name: "Kahf Revered Oud Eau de Toilette",
    brand: "Kahf",
    origin: "indo",
    originLabel: "Brand Indonesia",
    category: "fragrance",
    categoryLabel: "Parfum",
    sizes: [
      { label: "Kecil • 35 ml", price: 79000 },
      { label: "Besar • 100 ml", price: 165000 }
    ],
    gallery: [
      { label: "Produk", url: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80" },
      { label: "Aroma Hangat", url: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80" },
      { label: "Look Modern", url: "https://images.unsplash.com/photo-1524250506787-1851fb1b3c27?auto=format&fit=crop&w=800&q=80" }
    ],
    skinResult: "Aroma kayu oud, mawar, dan amber yang hangat elegan serta tahan lama di kulit.",
    description: "Eau de toilette modern dengan perpaduan nuansa hangat kayu dan sentuhan segar.",
    ingredients: "Oud, Rose, Amber, Vanilla, Citrus Notes",
    usage: "Semprotkan pada titik nadi pergelangan tangan, leher, dan belakang telinga."
  },
  {
    id: 12,
    name: "Mineral Botanica Eau de Parfum Dancing Queen",
    brand: "Mineral Botanica",
    origin: "indo",
    originLabel: "Brand Indonesia",
    category: "fragrance",
    categoryLabel: "Parfum",
    sizes: [
      { label: "Kecil • 30 ml", price: 85000 },
      { label: "Besar • 100 ml", price: 179000 }
    ],
    gallery: [
      { label: "Produk", url: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80" },
      { label: "Nuansa Floral", url: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80" },
      { label: "Look Segar", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80" }
    ],
    skinResult: "Wangi floral fruity yang lembut, manis elegan, dan nyaman dipakai sepanjang hari.",
    description: "Parfum dengan karakter aroma bunga lembut dan buah segar untuk aktivitas harian.",
    ingredients: "Jasmine, Pear, White Musk, Bergamot",
    usage: "Semprotkan secukupnya pada kulit atau pakaian dari jarak 15 cm."
  },

  // --- BRAND LUAR NEGERI ---
  {
    id: 13,
    name: "Charlotte Tilbury Matte Revolution Lipstick",
    brand: "Charlotte Tilbury (UK)",
    origin: "global",
    originLabel: "Brand Luar Negeri",
    category: "makeup",
    categoryLabel: "Kosmetik",
    sizes: [
      { label: "Kecil • 1.5 g (Mini)", price: 295000 },
      { label: "Besar • 3.5 g (Full Size)", price: 580000 }
    ],
    gallery: [
      { label: "Produk", url: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80" },
      { label: "Hasil di Bibir", url: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80" },
      { label: "Look Elegan", url: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80" }
    ],
    skinResult: "Bibir tampak penuh berdimensi dengan hasil cashmere-matte lembut dan lembap.",
    description: "Lipstik ikonik bertekstur lembut dengan pigmen bercahaya untuk tampilan bibir klasik.",
    ingredients: "Lipstick Tree Extract, Orchid Extract, 3D Glowing Pigments",
    usage: "Aplikasikan langsung pada bibir mengikuti garis bibir alami."
  },
  {
    id: 14,
    name: "Laneige Water Sleeping Mask EX",
    brand: "Laneige (South Korea)",
    origin: "global",
    originLabel: "Brand Luar Negeri",
    category: "moisturizer",
    categoryLabel: "Pelembap",
    sizes: [
      { label: "Kecil • 25 ml (Travel)", price: 165000 },
      { label: "Besar • 70 ml (Full Jar)", price: 420000 }
    ],
    gallery: [
      { label: "Produk", url: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=800&q=80" },
      { label: "Tekstur Gel Air", url: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80" },
      { label: "Hasil di Kulit", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80" }
    ],
    skinResult: "Kulit terasa lembap kenyal dan tampak segar bercahaya keesokan paginya.",
    description: "Masker tidur bertekstur gel ringan untuk menghidrasi kulit secara intens saat beristirahat.",
    ingredients: "Sleeping Microbiome™, Probiotics Complex, Squalane",
    usage: "Oleskan merata sebagai tahap akhir skincare malam, bilas keesokan paginya."
  },
  {
    id: 15,
    name: "SK-II Facial Treatment Essence",
    brand: "SK-II (Japan)",
    origin: "global",
    originLabel: "Brand Luar Negeri",
    category: "serum",
    categoryLabel: "Serum",
    sizes: [
      { label: "Kecil • 75 ml", price: 1150000 },
      { label: "Besar • 230 ml", price: 2850000 }
    ],
    gallery: [
      { label: "Produk", url: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80" },
      { label: "Tekstur Essence", url: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80" },
      { label: "Hasil Crystal Clear", url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80" }
    ],
    skinResult: "Kulit tampak bening bercahaya, tekstur lebih halus, dan kelembapan seimbang.",
    description: "Essence ikonik dengan kandungan PITERA™ tinggi untuk membantu merawat kejernihan kulit.",
    ingredients: "Galactomyces Ferment Filtrate (PITERA™), Butylene Glycol",
    usage: "Tuang ke telapak tangan lalu tepuk perlahan ke seluruh wajah dan leher pagi & malam."
  },
  {
    id: 16,
    name: "Estée Lauder Advanced Night Repair Serum",
    brand: "Estée Lauder (USA)",
    origin: "global",
    originLabel: "Brand Luar Negeri",
    category: "serum",
    categoryLabel: "Serum",
    sizes: [
      { label: "Kecil • 30 ml", price: 1190000 },
      { label: "Besar • 50 ml", price: 1750000 }
    ],
    gallery: [
      { label: "Produk", url: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80" },
      { label: "Tekstur Serum", url: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?auto=format&fit=crop&w=800&q=80" },
      { label: "Hasil di Kulit", url: "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=800&q=80" }
    ],
    skinResult: "Garis halus tampak tersamarkan, kulit terasa lebih kencang, lembap, dan segar.",
    description: "Serum perawatan malam dan siang untuk membantu regenerasi serta kekenyalan kulit.",
    ingredients: "Tripeptide-32, Hyaluronic Acid, Bifida Ferment Lysate",
    usage: "Aplikasikan beberapa tetes pada kulit bersih sebelum pelembap pagi dan malam."
  },
  {
    id: 17,
    name: "MAC Cosmetics Studio Fix Fluid SPF 15",
    brand: "MAC Cosmetics (Canada)",
    origin: "global",
    originLabel: "Brand Luar Negeri",
    category: "makeup",
    categoryLabel: "Kosmetik",
    sizes: [
      { label: "Kecil • 15 ml (Mini)", price: 340000 },
      { label: "Besar • 30 ml (Full Size)", price: 660000 }
    ],
    gallery: [
      { label: "Produk", url: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80" },
      { label: "Hasil Natural Matte", url: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80" },
      { label: "Look Wajah", url: "https://images.unsplash.com/photo-1526510747491-58f928ec870f?auto=format&fit=crop&w=800&q=80" }
    ],
    skinResult: "Tampilan kulit rata dengan hasil natural-matte yang mengontrol minyak seharian.",
    description: "Alas bedak cair dengan daya tutup dapat dibangun untuk hasil riasan profesional.",
    ingredients: "Silica, Sugar Kelp Extract, Vitamin E, SPF 15",
    usage: "Ratakan menggunakan kuas foundation atau spons lembap mulai dari bagian tengah wajah."
  },
  {
    id: 18,
    name: "COSRX Advanced Snail 96 Mucin Power Essence",
    brand: "COSRX (South Korea)",
    origin: "global",
    originLabel: "Brand Luar Negeri",
    category: "serum",
    categoryLabel: "Serum",
    sizes: [
      { label: "Kecil • 30 ml (Mini)", price: 98000 },
      { label: "Besar • 100 ml (Full)", price: 215000 }
    ],
    gallery: [
      { label: "Produk", url: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80" },
      { label: "Tekstur Hidrasi", url: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80" },
      { label: "Hasil di Kulit", url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80" }
    ],
    skinResult: "Kulit terasa sangat lembap, kenyal, dan tekstur kering tampak lebih halus.",
    description: "Essence dengan 96% Snail Secretion Filtrate untuk membantu memperbaiki kelembapan kulit.",
    ingredients: "Snail Secretion Filtrate 96%, Sodium Hyaluronate, Panthenol",
    usage: "Tepuk lembut 1–2 pump ke seluruh wajah setelah toner hingga meresap."
  },
  {
    id: 19,
    name: "Paula's Choice Skin Perfecting 2% BHA Liquid Exfoliant",
    brand: "Paula's Choice (USA)",
    origin: "global",
    originLabel: "Brand Luar Negeri",
    category: "serum",
    categoryLabel: "Serum",
    sizes: [
      { label: "Kecil • 30 ml (Travel)", price: 225000 },
      { label: "Besar • 118 ml (Full)", price: 545000 }
    ],
    gallery: [
      { label: "Produk", url: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=80" },
      { label: "Tekstur Ringan", url: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?auto=format&fit=crop&w=800&q=80" },
      { label: "Hasil di Kulit", url: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=80" }
    ],
    skinResult: "Pori-pori tampak lebih bersih dan ringkas, komedo berkurang, serta kulit tampak cerah.",
    description: "Eksfolian cair tanpa bilas dengan Salicylic Acid 2% untuk membersihkan pori secara lembut.",
    ingredients: "Salicylic Acid 2%, Green Tea Leaf Extract, Methylpropanediol",
    usage: "Usapkan tipis dengan kapas atau jari setelah membersihkan wajah, lanjutkan dengan SPF di pagi hari."
  },
  {
    id: 20,
    name: "Rhode Peptide Lip Tint",
    brand: "Rhode Skin (USA)",
    origin: "global",
    originLabel: "Brand Luar Negeri",
    category: "makeup",
    categoryLabel: "Kosmetik",
    sizes: [
      { label: "Kecil • 5 ml (Mini)", price: 210000 },
      { label: "Besar • 10 ml (Full Size)", price: 375000 }
    ],
    gallery: [
      { label: "Produk", url: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80" },
      { label: "Hasil Glazed Bibir", url: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80" },
      { label: "Look Segar", url: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80" }
    ],
    skinResult: "Kilau glazed lembut bernutrisi dengan rona tipis alami yang membuat bibir tampak penuh.",
    description: "Lip tint berpeptida yang melembapkan sekaligus memberi warna sheer mengilap.",
    ingredients: "Shea Butter, Peptides, Cupuaçu, Babassu Oil",
    usage: "Pulaskan langsung pada bibir kapan saja untuk kelembapan dan kilau alami."
  },
  {
    id: 21,
    name: "Sulwhasoo First Care Activating Serum VI",
    brand: "Sulwhasoo (South Korea)",
    origin: "global",
    originLabel: "Brand Luar Negeri",
    category: "serum",
    categoryLabel: "Serum",
    sizes: [
      { label: "Kecil • 30 ml", price: 890000 },
      { label: "Besar • 60 ml", price: 1450000 }
    ],
    gallery: [
      { label: "Produk", url: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80" },
      { label: "Tekstur Herbal", url: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80" },
      { label: "Hasil di Kulit", url: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80" }
    ],
    skinResult: "Kulit terasa kenyal, lembap terawat, dan siap menyerap rangkaian skincare berikutnya.",
    description: "Serum langkah pertama berbahan dasar ginseng untuk menjaga vitalitas dan kelembapan kulit.",
    ingredients: "Lymphanax™, Ginseng Root Extract, JAUM Activator™",
    usage: "Gunakan segera setelah mencuci muka sebelum toner dan serum lainnya."
  },
  {
    id: 22,
    name: "Jo Malone London English Pear & Freesia Cologne",
    brand: "Jo Malone London (UK)",
    origin: "global",
    originLabel: "Brand Luar Negeri",
    category: "fragrance",
    categoryLabel: "Parfum",
    sizes: [
      { label: "Kecil • 30 ml", price: 1180000 },
      { label: "Besar • 100 ml", price: 2350000 }
    ],
    gallery: [
      { label: "Produk", url: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80" },
      { label: "Nuansa Pir & Freesia", url: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80" },
      { label: "Look Klasik", url: "https://images.unsplash.com/photo-1524250506787-1851fb1b3c27?auto=format&fit=crop&w=800&q=80" }
    ],
    skinResult: "Aroma pir segar berpadu bunga freesia putih dan amber yang lembut berkelas.",
    description: "Cologne ikonik dengan kesegaran buah pir matang dan keharuman bunga yang hangat.",
    ingredients: "King William Pear, White Freesia, Patchouli, Amber",
    usage: "Semprotkan pada titik nadi dan kombinasikan dengan wewangian lain sesuai selera."
  },
  {
    id: 23,
    name: "Maison Margiela Replica Lazy Sunday Morning EDT",
    brand: "Maison Margiela (France)",
    origin: "global",
    originLabel: "Brand Luar Negeri",
    category: "fragrance",
    categoryLabel: "Parfum",
    sizes: [
      { label: "Kecil • 30 ml", price: 1090000 },
      { label: "Besar • 100 ml", price: 2190000 }
    ],
    gallery: [
      { label: "Produk", url: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80" },
      { label: "Nuansa Linen Bersih", url: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80" },
      { label: "Look Minimalis", url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80" }
    ],
    skinResult: "Aroma bersih lembut seperti seprai katun hangat yang menenangkan sepanjang hari.",
    description: "Eau de toilette dengan nuansa floral musk yang membangkitkan suasana pagi yang tenang.",
    ingredients: "Lily of the Valley, Iris, White Musk, Pear Accord",
    usage: "Semprotkan pada pergelangan tangan, leher, dan lipatan siku."
  },
  {
    id: 24,
    name: "Beauty of Joseon Relief Sun : Rice + Probiotics SPF50+ PA++++",
    brand: "Beauty of Joseon (South Korea)",
    origin: "global",
    originLabel: "Brand Luar Negeri",
    category: "sunscreen",
    categoryLabel: "SPF",
    sizes: [
      { label: "Kecil • 10 ml (Mini)", price: 65000 },
      { label: "Besar • 50 ml (Full Size)", price: 185000 }
    ],
    gallery: [
      { label: "Produk", url: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=800&q=80" },
      { label: "Tekstur Krim Lembut", url: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80" },
      { label: "Hasil di Kulit", url: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=800&q=80" }
    ],
    skinResult: "Lembap nyaman seperti pelembap ringan, tanpa whitecast, dan menyatu mulus di bawah makeup.",
    description: "Tabir surya organik bertekstur krim ringan dengan 30% ekstrak beras dan fermentasi biji-bijian.",
    ingredients: "Rice Extract 30%, Grain Ferment Extracts, Niacinamide",
    usage: "Oleskan merata pada wajah dan leher di tahap akhir rutinitas pagi."
  }
];

const DEFAULT_REVIEWS = [
  {
    id: "rev-1",
    name: "Clarissa Putri",
    productName: "Somethinc Niacinamide + Moisture Beet Serum",
    rating: 5,
    text: "Cepat meresap, tidak lengket, dan bikin kulit kelihatan lebih cerah serta lembap.",
    date: "Baru saja"
  },
  {
    id: "rev-2",
    name: "Alya Rahmawati",
    productName: "Charlotte Tilbury Matte Revolution Lipstick",
    rating: 5,
    text: "Hasil matte-nya lembut banget di bibir dan warnanya langsung menyatu elegan.",
    date: "2 hari lalu"
  },
  {
    id: "rev-3",
    name: "Nabila Safira",
    productName: "Beauty of Joseon Relief Sun : Rice + Probiotics SPF50+ PA++++",
    rating: 5,
    text: "Ringan kayak pakai pelembap, sama sekali tidak ada whitecast dan nyaman di bawah cushion.",
    date: "4 hari lalu"
  }
];

const ADDRESS_PRESETS = {
  rumah: {
    name: "Nadia Kusuma",
    phone: "081234567890",
    email: "nadia.kusuma@email.com",
    address: "Jl. Melati Indah No. 24, Kec. Kebayoran Baru, Jakarta Selatan, 12160",
    note: "Titip di resepsionis bila tidak ada di rumah"
  },
  kantor: {
    name: "Rani Wijaya",
    phone: "085678901234",
    email: "rani.wijaya@kantor.co.id",
    address: "Menara Solis Lt. 12, Jl. Jend. Sudirman Kav. 45, Jakarta Pusat, 10210",
    note: "Pengiriman jam kerja (09.00 - 17.00 WIB)"
  }
};

const PROMO_CODES = {
  SOLIS10: { rate: 0.10, label: "Voucher SOLIS10 (10%)" },
  GLOW25: { rate: 0.25, label: "Voucher GLOW25 (25%)" }
};

const FREE_SHIPPING_MIN = 250000;
const STANDARD_SHIPPING_FEE = 15000;
const MULTI_ITEM_DISCOUNT_RATE = 0.10;

let activeCategory = "all";
let activeOrigin = "all";
let searchQuery = "";
let slideIndices = {};
let selectedSizeIndices = {};
let activeDetailId = 1;
let cart = [];
let appliedPromo = null;
let lastOrder = null;
let reviews = loadReviews();

function getSlideIndex(productId) {
  return slideIndices[productId] || 0;
}

function getSizeIndex(productId) {
  return selectedSizeIndices[productId] || 0;
}

// Elemen DOM
const viewPanels = {
  home: document.getElementById("view-home"),
  products: document.getElementById("view-products"),
  "product-detail": document.getElementById("view-product-detail"),
  checkout: document.getElementById("view-checkout"),
  receipt: document.getElementById("view-receipt"),
  ritual: document.getElementById("view-ritual"),
  reviews: document.getElementById("view-reviews"),
  reference: document.getElementById("view-reference")
};

const navTabs = document.querySelectorAll(".nav-tab");
const catalogGrid = document.getElementById("catalogGrid");
const productDetailContent = document.getElementById("productDetailContent");
const detailBreadcrumb = document.getElementById("detailBreadcrumb");
const backToProductsBtn = document.getElementById("backToProductsBtn");
const goToProductsBtn = document.getElementById("goToProductsBtn");
const addBundleBtn = document.getElementById("addBundleBtn");
const heroRatingAvg = document.getElementById("heroRatingAvg");
const heroReviewCount = document.getElementById("heroReviewCount");

const searchInput = document.getElementById("searchInput");
const originBtns = document.querySelectorAll(".origin-btn");
const filterChips = document.querySelectorAll(".filter-chip");

const drawerOverlay = document.getElementById("drawerOverlay");
const cartDrawer = document.getElementById("cartDrawer");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartToolbar = document.getElementById("cartToolbar");
const selectAllCheckbox = document.getElementById("selectAllCheckbox");
const selectedCountText = document.getElementById("selectedCountText");
const removeSelectedBtn = document.getElementById("removeSelectedBtn");
const cartList = document.getElementById("cartList");
const cartCount = document.getElementById("cartCount");

const promoCodeInput = document.getElementById("promoCodeInput");
const applyPromoBtn = document.getElementById("applyPromoBtn");
const promoMsg = document.getElementById("promoMsg");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartDiscountRow = document.getElementById("cartDiscountRow");
const cartDiscountLabel = document.getElementById("cartDiscountLabel");
const cartDiscountVal = document.getElementById("cartDiscountVal");
const shippingInfo = document.getElementById("shippingInfo");
const checkoutActionBtn = document.getElementById("checkoutActionBtn");
const checkoutFeedback = document.getElementById("checkoutFeedback");

// Elemen Pembayaran & Struk
const backFromCheckoutBtn = document.getElementById("backFromCheckoutBtn");
const checkoutForm = document.getElementById("checkoutForm");
const custName = document.getElementById("custName");
const custPhone = document.getElementById("custPhone");
const custEmail = document.getElementById("custEmail");
const custAddress = document.getElementById("custAddress");
const shippingCourier = document.getElementById("shippingCourier");
const paymentMethod = document.getElementById("paymentMethod");
const orderNote = document.getElementById("orderNote");
const checkoutError = document.getElementById("checkoutError");
const checkoutItemsList = document.getElementById("checkoutItemsList");
const summarySubtotal = document.getElementById("summarySubtotal");
const summaryDiscountRow = document.getElementById("summaryDiscountRow");
const summaryDiscount = document.getElementById("summaryDiscount");
const summaryShipping = document.getElementById("summaryShipping");
const summaryGrandTotal = document.getElementById("summaryGrandTotal");

const receiptMeta = document.getElementById("receiptMeta");
const receiptItemsList = document.getElementById("receiptItemsList");
const receiptTotals = document.getElementById("receiptTotals");
const printReceiptBtn = document.getElementById("printReceiptBtn");
const copyReceiptBtn = document.getElementById("copyReceiptBtn");
const newOrderBtn = document.getElementById("newOrderBtn");

// Elemen Ulasan
const reviewForm = document.getElementById("reviewForm");
const reviewerName = document.getElementById("reviewerName");
const reviewerProduct = document.getElementById("reviewerProduct");
const reviewerRating = document.getElementById("reviewerRating");
const reviewerText = document.getElementById("reviewerText");
const reviewFeedback = document.getElementById("reviewFeedback");
const reviewsList = document.getElementById("reviewsList");

const hamburgerBtn = document.getElementById("hamburgerBtn");
const navMenu = document.getElementById("navMenu");
const newsletterForm = document.getElementById("newsletterForm");
const newsletterInput = document.getElementById("newsletterInput");
const newsletterStatus = document.getElementById("newsletterStatus");
const toastEl = document.getElementById("toast");

let toastTimer = null;

function formatIDR(num) {
  return "Rp" + Math.round(num).toLocaleString("id-ID");
}

function getSelectedItems() {
  return cart.filter((item) => item.selected);
}

function calculatePricing() {
  const selected = getSelectedItems();
  const selectedQty = selected.reduce((acc, item) => acc + item.qty, 0);
  const subtotal = selected.reduce((acc, item) => acc + item.price * item.qty, 0);

  let discountAmount = 0;
  const discountNotes = [];

  if (selectedQty >= 3) {
    discountAmount += Math.round(subtotal * MULTI_ITEM_DISCOUNT_RATE);
    discountNotes.push("Hemat 10% (≥3 item)");
  }

  if (appliedPromo && subtotal > 0) {
    discountAmount += Math.round(subtotal * appliedPromo.rate);
    discountNotes.push(appliedPromo.label);
  }

  const netSubtotal = Math.max(0, subtotal - discountAmount);
  const shipping = netSubtotal === 0 ? 0 : (netSubtotal >= FREE_SHIPPING_MIN ? 0 : STANDARD_SHIPPING_FEE);
  const grandTotal = netSubtotal + shipping;

  return {
    selected,
    selectedQty,
    subtotal,
    discountAmount,
    discountLabel: discountNotes.join(" + "),
    netSubtotal,
    shipping,
    grandTotal
  };
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2400);
}

function switchView(viewName) {
  if (!viewPanels[viewName]) return;

  Object.entries(viewPanels).forEach(([key, panel]) => {
    panel.hidden = key !== viewName;
  });

  const activeNavKey = (viewName === "product-detail" || viewName === "checkout" || viewName === "receipt")
    ? "products"
    : viewName;

  navTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.view === activeNavKey);
  });

  navMenu.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function slideProductPhoto(productId, delta, exactIndex = null) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const total = product.gallery.length;
  const current = getSlideIndex(productId);
  const next = exactIndex !== null
    ? Math.max(0, Math.min(total - 1, exactIndex))
    : (current + delta + total) % total;

  slideIndices[productId] = next;
  renderCatalog();
  if (!viewPanels["product-detail"].hidden && activeDetailId === productId) {
    showProductDetailView(productId, false);
  }
}

function selectProductSize(productId, sizeIdx) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product || !product.sizes[sizeIdx]) return;
  selectedSizeIndices[productId] = sizeIdx;
  renderCatalog();
  if (!viewPanels["product-detail"].hidden && activeDetailId === productId) {
    showProductDetailView(productId, false);
  }
}

function renderCatalog() {
  const filtered = PRODUCTS.filter((item) => {
    const matchCategory = activeCategory === "all" || item.category === activeCategory;
    const matchOrigin = activeOrigin === "all" || item.origin === activeOrigin;
    const text = `${item.name} ${item.brand} ${item.originLabel} ${item.categoryLabel} ${item.skinResult} ${item.description}`.toLowerCase();
    const matchSearch = text.includes(searchQuery.trim().toLowerCase());
    return matchCategory && matchOrigin && matchSearch;
  });

  if (filtered.length === 0) {
    catalogGrid.innerHTML = `<p class="empty-state">Tidak ada produk yang cocok dengan filter atau pencarian Anda.</p>`;
    return;
  }

  catalogGrid.innerHTML = filtered.map((product) => {
    const slideIdx = getSlideIndex(product.id);
    const activeSlide = product.gallery[slideIdx] || product.gallery[0];
    const sizeIdx = getSizeIndex(product.id);
    const activeSize = product.sizes[sizeIdx] || product.sizes[0];

    const dotsHTML = product.gallery.map((g, idx) => (
      `<button type="button" class="slider-dot ${idx === slideIdx ? "active" : ""}" data-slide-to="${idx}" data-product-id="${product.id}" aria-label="Foto ${idx + 1}"></button>`
    )).join("");

    const sizePillsHTML = product.sizes.map((sz, idx) => {
      const shortTag = idx === 0 ? "Kecil" : "Besar";
      const detailPart = sz.label.split("•")[1] ? sz.label.split("•")[1].trim() : sz.label;
      return `<button type="button" class="size-pill ${idx === sizeIdx ? "active" : ""}" data-size-idx="${idx}" data-product-id="${product.id}">${shortTag} • ${detailPart}</button>`;
    }).join("");

    return `
      <article class="card">
        <div class="card-slider">
          <span class="origin-pill">${product.originLabel}</span>
          <img
            src="${activeSlide.url}"
            alt="${product.name} — ${activeSlide.label}"
            loading="lazy"
            data-open-detail="${product.id}"
            onerror="this.onerror=null;this.src='${FALLBACK_PHOTO}';"
          />
          <button type="button" class="slider-arrow prev" data-slide-step="-1" data-product-id="${product.id}" aria-label="Foto sebelumnya">‹</button>
          <button type="button" class="slider-arrow next" data-slide-step="1" data-product-id="${product.id}" aria-label="Foto berikutnya">›</button>
          <span class="slide-caption-pill">${activeSlide.label} (${slideIdx + 1}/${product.gallery.length})</span>
          <div class="slider-dots">${dotsHTML}</div>
        </div>

        <div class="card-body">
          <span class="card-cat">${product.categoryLabel} • ${product.brand}</span>
          <h3 class="card-title" data-open-detail="${product.id}">${product.name}</h3>

          <div class="size-selector-row">${sizePillsHTML}</div>

          <div class="skin-result-box">
            <span>Hasil di Kulit / Pemakaian</span>
            ${product.skinResult}
          </div>

          <p class="card-desc">${product.description}</p>

          <div class="card-price-row">
            <div class="card-price">${formatIDR(activeSize.price)}</div>
            <span class="card-size-label">${activeSize.label}</span>
          </div>

          <div class="card-actions">
            <button type="button" class="btn btn-sm btn-cart-add" data-add="${product.id}">+ Keranjang</button>
            <button type="button" class="btn btn-sm btn-quick-buy" data-quick-buy="${product.id}">Pesan Kilat</button>
            <button type="button" class="btn btn-sm btn-detail" data-open-detail="${product.id}">Detail</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function showProductDetailView(id, shouldScroll = true) {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return;
  activeDetailId = id;

  const slideIdx = getSlideIndex(id);
  const activeSlide = product.gallery[slideIdx] || product.gallery[0];
  const sizeIdx = getSizeIndex(id);
  const activeSize = product.sizes[sizeIdx] || product.sizes[0];

  detailBreadcrumb.textContent = `Katalog / ${product.originLabel} / ${product.brand}`;

  const thumbsHTML = product.gallery.map((g, idx) => (
    `<button type="button" class="thumb-btn ${idx === slideIdx ? "active" : ""}" data-slide-to="${idx}" data-product-id="${id}">
      <img src="${g.url}" alt="${g.label}" onerror="this.onerror=null;this.src='${FALLBACK_PHOTO}';" />
    </button>`
  )).join("");

  const detailSizesHTML = product.sizes.map((sz, idx) => (
    `<button type="button" class="size-pill ${idx === sizeIdx ? "active" : ""}" data-size-idx="${idx}" data-product-id="${id}">${sz.label} — ${formatIDR(sz.price)}</button>`
  )).join("");

  productDetailContent.innerHTML = `
    <div class="detail-visual-stack">
      <div class="detail-slider">
        <img
          src="${activeSlide.url}"
          alt="${product.name} — ${activeSlide.label}"
          onerror="this.onerror=null;this.src='${FALLBACK_PHOTO}';"
        />
        <button type="button" class="slider-arrow prev" data-slide-step="-1" data-product-id="${id}" aria-label="Foto sebelumnya">‹</button>
        <button type="button" class="slider-arrow next" data-slide-step="1" data-product-id="${id}" aria-label="Foto berikutnya">›</button>
        <span class="slide-caption-pill">${activeSlide.label} (${slideIdx + 1}/${product.gallery.length})</span>
      </div>
      <div class="thumb-strip">${thumbsHTML}</div>
    </div>

    <div class="detail-info">
      <span class="tag">${product.originLabel} • ${product.brand} • ${product.categoryLabel}</span>
      <h2>${product.name}</h2>
      <div class="detail-price">${formatIDR(activeSize.price)}</div>

      <div class="detail-size-box">
        <span>Pilih Ukuran / Varian:</span>
        <div class="size-selector-row">${detailSizesHTML}</div>
      </div>

      <p class="detail-desc">${product.description}</p>

      <div class="detail-specs">
        <div>
          <strong>Hasil Pemakaian pada Kulit / Manusia</strong>
          <span>${product.skinResult}</span>
        </div>
        <div>
          <strong>Ukuran Terpilih</strong>
          <span>${activeSize.label}</span>
        </div>
        <div>
          <strong>Kandungan / Notes Utama</strong>
          <span>${product.ingredients}</span>
        </div>
        <div>
          <strong>Cara Pemakaian</strong>
          <span>${product.usage}</span>
        </div>
      </div>

      <div class="detail-cta-row">
        <button type="button" class="btn btn-solid" data-quick-buy="${id}">Pesan Kilat (${activeSize.label})</button>
        <button type="button" class="btn btn-ghost" data-add="${id}">+ Tambah ke Keranjang</button>
        <button type="button" class="btn btn-ghost" data-view="reference">Cek Referensi & Bukti</button>
      </div>
    </div>
  `;

  switchView("product-detail");
  if (!shouldScroll) {
    window.scrollTo({ top: document.querySelector(".product-detail-layout").offsetTop - 90, behavior: "instant" });
  }
}

// Keranjang Belanja (tersembunyi di awal, toggle saat diklik)
function openCartDrawer() {
  drawerOverlay.hidden = false;
  cartDrawer.hidden = false;
  openCartBtn.setAttribute("aria-expanded", "true");
}

function closeCartDrawer() {
  cartDrawer.hidden = true;
  drawerOverlay.hidden = true;
  openCartBtn.setAttribute("aria-expanded", "false");
}

function toggleCartDrawer() {
  if (!cartDrawer.hidden) {
    closeCartDrawer();
  } else {
    openCartDrawer();
  }
}

function addToCart(productId, silentToast = false) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const sizeIdx = getSizeIndex(productId);
  const chosenSize = product.sizes[sizeIdx] || product.sizes[0];
  const cartKey = `${product.id}-${sizeIdx}`;
  const mainImage = product.gallery[0] ? product.gallery[0].url : FALLBACK_PHOTO;

  const existing = cart.find((item) => item.cartKey === cartKey);
  if (existing) {
    existing.qty += 1;
    existing.selected = true;
  } else {
    cart.push({
      cartKey,
      id: product.id,
      name: product.name,
      brand: product.brand,
      originLabel: product.originLabel,
      sizeLabel: chosenSize.label,
      price: chosenSize.price,
      image: mainImage,
      qty: 1,
      selected: true
    });
  }

  checkoutFeedback.textContent = "";
  updateCartView();
  if (!silentToast) {
    showToast(`${product.name} (${chosenSize.label}) masuk keranjang`);
  }
}

function addBundleSet() {
  [1, 5, 13].forEach((id) => addToCart(id, true));
  showToast("Set Skincare & Kosmetik Favorit ditambahkan ke keranjang!");
  openCartDrawer();
}

function quickBuyProduct(productId) {
  cart.forEach((item) => {
    item.selected = false;
  });
  addToCart(productId, true);
  checkoutError.textContent = "";
  closeCartDrawer();
  renderCheckoutSummary();
  switchView("checkout");
  showToast("Siap checkout kilat");
}

function toggleItemSelection(cartKey, checked) {
  const target = cart.find((item) => item.cartKey === cartKey);
  if (!target) return;
  target.selected = checked;
  checkoutFeedback.textContent = "";
  updateCartView();
  renderCheckoutSummary();
}

function toggleSelectAll(checked) {
  cart.forEach((item) => {
    item.selected = checked;
  });
  checkoutFeedback.textContent = "";
  updateCartView();
  renderCheckoutSummary();
}

function removeSelectedItems() {
  const beforeLen = cart.length;
  cart = cart.filter((item) => !item.selected);
  if (cart.length < beforeLen) {
    showToast("Item terpilih dihapus dari keranjang");
  }
  checkoutFeedback.textContent = "";
  updateCartView();
  renderCheckoutSummary();
}

function adjustQty(cartKey, delta) {
  const target = cart.find((item) => item.cartKey === cartKey);
  if (!target) return;

  target.qty += delta;
  if (target.qty <= 0) {
    cart = cart.filter((item) => item.cartKey !== cartKey);
  }
  updateCartView();
  renderCheckoutSummary();
}

function updateCartView() {
  const totalCartQty = cart.reduce((acc, item) => acc + item.qty, 0);
  cartCount.textContent = totalCartQty;

  const pricing = calculatePricing();
  cartSubtotal.textContent = formatIDR(pricing.subtotal);

  if (pricing.discountAmount > 0) {
    cartDiscountRow.hidden = false;
    cartDiscountLabel.textContent = pricing.discountLabel;
    cartDiscountVal.textContent = `-${formatIDR(pricing.discountAmount)}`;
  } else {
    cartDiscountRow.hidden = true;
  }

  if (pricing.netSubtotal === 0) {
    shippingInfo.textContent = pricing.subtotal > 0
      ? "Centang item untuk menghitung total & gratis ongkir."
      : "Belanja Rp250.000 lagi untuk gratis ongkir.";
  } else if (pricing.netSubtotal >= FREE_SHIPPING_MIN) {
    shippingInfo.textContent = "Gratis ongkir aktif untuk item terpilih.";
  } else {
    shippingInfo.textContent = `Tambah ${formatIDR(FREE_SHIPPING_MIN - pricing.netSubtotal)} lagi untuk gratis ongkir.`;
  }

  if (cart.length === 0) {
    cartToolbar.hidden = true;
    cartList.innerHTML = `<p class="drawer-empty">Keranjang masih kosong. Pilih produk pada kolom Katalog.</p>`;
    return;
  }

  cartToolbar.hidden = false;
  const selectedCount = cart.filter((i) => i.selected).length;
  selectedCountText.textContent = `${selectedCount}/${cart.length}`;
  selectAllCheckbox.checked = selectedCount === cart.length && cart.length > 0;

  cartList.innerHTML = cart.map((item) => `
    <div class="c-item">
      <input
        type="checkbox"
        class="item-check"
        data-select-key="${item.cartKey}"
        ${item.selected ? "checked" : ""}
        aria-label="Pilih ${item.name}"
      />
      <img src="${item.image}" alt="${item.name}" onerror="this.onerror=null;this.src='${FALLBACK_PHOTO}';" />
      <div>
        <strong>${item.name}</strong>
        <span>${item.sizeLabel} • ${formatIDR(item.price * item.qty)}</span>
      </div>
      <div class="c-qty">
        <button type="button" data-qty="-1" data-key="${item.cartKey}" aria-label="Kurangi jumlah">−</button>
        <span>${item.qty}</span>
        <button type="button" data-qty="1" data-key="${item.cartKey}" aria-label="Tambah jumlah">+</button>
      </div>
    </div>
  `).join("");
}

// Halaman Pembayaran
function renderCheckoutSummary() {
  const pricing = calculatePricing();

  if (pricing.selected.length === 0) {
    checkoutItemsList.innerHTML = `<p class="drawer-empty">Belum ada item yang dicentang di keranjang.</p>`;
  } else {
    checkoutItemsList.innerHTML = pricing.selected.map((item) => `
      <div class="summary-item-row">
        <div>
          <strong>${item.name}</strong>
          <span>${item.qty} × ${formatIDR(item.price)} • ${item.sizeLabel}</span>
        </div>
        <strong>${formatIDR(item.price * item.qty)}</strong>
      </div>
    `).join("");
  }

  summarySubtotal.textContent = formatIDR(pricing.subtotal);

  if (pricing.discountAmount > 0) {
    summaryDiscountRow.hidden = false;
    summaryDiscount.textContent = `-${formatIDR(pricing.discountAmount)}`;
  } else {
    summaryDiscountRow.hidden = true;
  }

  summaryShipping.textContent = pricing.netSubtotal === 0
    ? "Rp0"
    : pricing.shipping === 0
      ? "GRATIS"
      : formatIDR(pricing.shipping);
  summaryGrandTotal.textContent = formatIDR(pricing.grandTotal);
}

function goToCheckout() {
  const pricing = calculatePricing();
  if (pricing.selected.length === 0) {
    checkoutFeedback.textContent = "Pilih minimal satu item di keranjang untuk melanjutkan pembayaran.";
    return;
  }
  checkoutError.textContent = "";
  closeCartDrawer();
  renderCheckoutSummary();
  switchView("checkout");
}

function generateOrderCode() {
  const now = new Date();
  const y = String(now.getFullYear()).slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `AS-${y}${m}${d}-${rand}`;
}

function renderReceipt(order) {
  receiptMeta.innerHTML = `
    <div>
      <span>Nomor Struk</span>
      <strong>${order.code}</strong>
    </div>
    <div>
      <span>Tanggal & Waktu</span>
      <strong>${order.dateLabel}</strong>
    </div>
    <div>
      <span>Nama Penerima</span>
      <strong>${order.customerName}</strong>
    </div>
    <div>
      <span>No. WhatsApp / Telepon</span>
      <strong>${order.customerPhone}</strong>
    </div>
    <div>
      <span>Pengiriman</span>
      <strong>${order.courier}</strong>
    </div>
    <div>
      <span>Metode Pembayaran</span>
      <strong>${order.paymentMethod}</strong>
    </div>
    <div style="grid-column: 1 / -1;">
      <span>Alamat Pengiriman</span>
      <strong>${order.customerAddress}</strong>
    </div>
    ${order.note ? `
      <div style="grid-column: 1 / -1;">
        <span>Catatan Pesanan</span>
        <strong>${order.note}</strong>
      </div>
    ` : ""}
  `;

  receiptItemsList.innerHTML = order.items.map((item) => `
    <div class="receipt-line">
      <div>
        <strong>${item.name}</strong>
        <small> (${item.sizeLabel} • ${item.qty} × ${formatIDR(item.price)})</small>
      </div>
      <strong>${formatIDR(item.price * item.qty)}</strong>
    </div>
  `).join("");

  receiptTotals.innerHTML = `
    <div class="receipt-line">
      <span>Subtotal Produk</span>
      <span>${formatIDR(order.subtotal)}</span>
    </div>
    ${order.discountAmount > 0 ? `
      <div class="receipt-line">
        <span>Potongan (${order.discountLabel})</span>
        <span>-${formatIDR(order.discountAmount)}</span>
      </div>
    ` : ""}
    <div class="receipt-line">
      <span>Ongkos Kirim</span>
      <span>${order.shipping === 0 ? "GRATIS" : formatIDR(order.shipping)}</span>
    </div>
    <div class="receipt-total-final">
      <span>Total Dibayar</span>
      <span>${formatIDR(order.grandTotal)}</span>
    </div>
  `;
}

// Ulasan Pelanggan
function loadReviews() {
  try {
    const saved = localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (err) {
    // Abaikan jika storage diblokir
  }
  return [...DEFAULT_REVIEWS];
}

function saveReviews() {
  try {
    localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
  } catch (err) {
    // Abaikan jika storage diblokir
  }
}

function populateReviewerProductSelect() {
  reviewerProduct.innerHTML = PRODUCTS.map((p) => (
    `<option value="${p.name}">${p.name} (${p.originLabel})</option>`
  )).join("");
}

function updateHeroReviewStats() {
  if (reviews.length === 0) return;
  const avg = reviews.reduce((sum, r) => sum + Number(r.rating || 5), 0) / reviews.length;
  heroRatingAvg.textContent = `${avg.toFixed(1).replace(".", ",")} / 5`;
  heroReviewCount.textContent = `Dari ${reviews.length} ulasan pelanggan`;
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderReviews() {
  reviewsList.innerHTML = reviews.map((rev) => {
    const stars = "★".repeat(rev.rating) + "☆".repeat(5 - rev.rating);
    return `
      <article class="review-card">
        <div>
          <div class="review-top-row">
            <span class="review-stars" aria-label="Rating ${rev.rating} dari 5">${stars}</span>
            <span class="review-tag">${escapeHTML(rev.date)}</span>
          </div>
          <p style="margin-top: 0.65rem;">"${escapeHTML(rev.text)}"</p>
        </div>
        <footer>
          <strong>${escapeHTML(rev.name)}</strong>
          <span>Ulasan Pelanggan • ${escapeHTML(rev.productName)}</span>
        </footer>
      </article>
    `;
  }).join("");

  updateHeroReviewStats();
}

// Event Listener
document.addEventListener("click", (e) => {
  const stepBtn = e.target.closest("[data-slide-step]");
  if (stepBtn) {
    e.stopPropagation();
    slideProductPhoto(Number(stepBtn.dataset.productId), Number(stepBtn.dataset.slideStep));
    return;
  }

  const dotBtn = e.target.closest("[data-slide-to]");
  if (dotBtn) {
    e.stopPropagation();
    slideProductPhoto(Number(dotBtn.dataset.productId), 0, Number(dotBtn.dataset.slideTo));
    return;
  }

  const sizeBtn = e.target.closest("[data-size-idx]");
  if (sizeBtn) {
    e.stopPropagation();
    selectProductSize(Number(sizeBtn.dataset.productId), Number(sizeBtn.dataset.sizeIdx));
    return;
  }

  const viewTrigger = e.target.closest("[data-view]");
  if (viewTrigger) {
    e.preventDefault();
    switchView(viewTrigger.dataset.view);
    return;
  }

  const detailTrigger = e.target.closest("[data-open-detail]");
  if (detailTrigger) {
    showProductDetailView(Number(detailTrigger.dataset.openDetail), true);
    return;
  }

  const quickBuyTrigger = e.target.closest("[data-quick-buy]");
  if (quickBuyTrigger) {
    quickBuyProduct(Number(quickBuyTrigger.dataset.quickBuy));
    return;
  }

  const addTrigger = e.target.closest("[data-add]");
  if (addTrigger) {
    addToCart(Number(addTrigger.dataset.add));
  }
});

goToProductsBtn.addEventListener("click", () => switchView("products"));
addBundleBtn.addEventListener("click", addBundleSet);
backToProductsBtn.addEventListener("click", () => switchView("products"));
backFromCheckoutBtn.addEventListener("click", () => switchView("products"));
checkoutActionBtn.addEventListener("click", goToCheckout);

document.querySelectorAll("[data-preset]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const preset = ADDRESS_PRESETS[btn.dataset.preset];
    if (!preset) return;
    custName.value = preset.name;
    custPhone.value = preset.phone;
    custEmail.value = preset.email;
    custAddress.value = preset.address;
    orderNote.value = preset.note;
    checkoutError.textContent = "";
    showToast("Data alamat diterapkan");
  });
});

clearPresetBtn.addEventListener("click", () => {
  checkoutForm.reset();
  checkoutError.textContent = "";
});

selectAllCheckbox.addEventListener("change", (e) => {
  toggleSelectAll(e.target.checked);
});

removeSelectedBtn.addEventListener("click", removeSelectedItems);

cartList.addEventListener("change", (e) => {
  const chk = e.target.closest("[data-select-key]");
  if (!chk) return;
  toggleItemSelection(chk.dataset.selectKey, chk.checked);
});

cartList.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-qty]");
  if (!btn) return;
  adjustQty(btn.dataset.key, Number(btn.dataset.qty));
});

applyPromoBtn.addEventListener("click", () => {
  const code = promoCodeInput.value.trim().toUpperCase();
  if (!code) {
    appliedPromo = null;
    promoMsg.textContent = "Masukkan kode promo SOLIS10 atau GLOW25.";
    updateCartView();
    renderCheckoutSummary();
    return;
  }
  if (PROMO_CODES[code]) {
    appliedPromo = PROMO_CODES[code];
    promoMsg.textContent = `${appliedPromo.label} berhasil diterapkan!`;
    showToast(`Kode ${code} aktif`);
  } else {
    appliedPromo = null;
    promoMsg.textContent = "Kode tidak dikenal. Coba SOLIS10 atau GLOW25.";
  }
  updateCartView();
  renderCheckoutSummary();
});

checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const pricing = calculatePricing();
  if (pricing.selected.length === 0) {
    checkoutError.textContent = "Tidak ada item terpilih untuk dibayar.";
    return;
  }

  const nameVal = custName.value.trim();
  const phoneVal = custPhone.value.trim();
  const emailVal = custEmail.value.trim();
  const addressVal = custAddress.value.trim();

  if (!nameVal || !phoneVal || !emailVal || !addressVal) {
    checkoutError.textContent = "Mohon lengkapi seluruh kolom pengiriman yang wajib diisi.";
    return;
  }

  const now = new Date();
  lastOrder = {
    code: generateOrderCode(),
    dateLabel: now.toLocaleString("id-ID", {
      dateStyle: "medium",
      timeStyle: "short"
    }),
    customerName: nameVal,
    customerPhone: phoneVal,
    customerEmail: emailVal,
    customerAddress: addressVal,
    courier: shippingCourier.value,
    paymentMethod: paymentMethod.value,
    note: orderNote.value.trim(),
    items: pricing.selected.map((item) => ({ ...item })),
    subtotal: pricing.subtotal,
    discountAmount: pricing.discountAmount,
    discountLabel: pricing.discountLabel,
    shipping: pricing.shipping,
    grandTotal: pricing.grandTotal
  };

  renderReceipt(lastOrder);

  cart = cart.filter((item) => !item.selected);
  appliedPromo = null;
  promoCodeInput.value = "";
  promoMsg.textContent = "";
  updateCartView();
  renderCheckoutSummary();
  checkoutForm.reset();
  checkoutError.textContent = "";

  showToast(`Struk ${lastOrder.code} berhasil diterbitkan`);
  switchView("receipt");
});

printReceiptBtn.addEventListener("click", () => {
  window.print();
});

copyReceiptBtn.addEventListener("click", () => {
  if (!lastOrder) return;
  const lines = [
    `ATELIER SOLIS — Struk ${lastOrder.code}`,
    `Tanggal: ${lastOrder.dateLabel}`,
    `Penerima: ${lastOrder.customerName} (${lastOrder.customerPhone})`,
    `Pengiriman: ${lastOrder.courier}`,
    `Pembayaran: ${lastOrder.paymentMethod}`,
    `Total Dibayar: ${formatIDR(lastOrder.grandTotal)}`
  ].join("\n");

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(lines).then(() => {
      showToast("Ringkasan struk disalin!");
    }).catch(() => {
      showToast("Siap disalin");
    });
  } else {
    showToast("Ringkasan siap");
  }
});

newOrderBtn.addEventListener("click", () => {
  switchView("home");
});

reviewForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const nameVal = reviewerName.value.trim();
  const textVal = reviewerText.value.trim();
  const productVal = reviewerProduct.value;
  const ratingVal = Number(reviewerRating.value) || 5;

  if (!nameVal || !textVal) {
    reviewFeedback.textContent = "Mohon isi nama dan ulasan Anda terlebih dahulu.";
    return;
  }

  const newReview = {
    id: "rev-" + Date.now(),
    name: nameVal,
    productName: productVal,
    rating: ratingVal,
    text: textVal,
    date: "Baru saja"
  };

  reviews.unshift(newReview);
  saveReviews();
  renderReviews();

  reviewForm.reset();
  reviewFeedback.textContent = "Terima kasih! Ulasan baru Anda telah ditambahkan.";
  showToast("Ulasan baru berhasil dipublikasikan");
});

originBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    originBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeOrigin = btn.dataset.origin;
    renderCatalog();
  });
});

filterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    filterChips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    activeCategory = chip.dataset.category;
    renderCatalog();
  });
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderCatalog();
});

openCartBtn.addEventListener("click", toggleCartDrawer);
closeCartBtn.addEventListener("click", closeCartDrawer);
drawerOverlay.addEventListener("click", closeCartDrawer);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeCartDrawer();
  }
});

hamburgerBtn.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = newsletterInput.value.trim();
  if (!email) return;
  newsletterStatus.textContent = `Terdaftar: ${email} akan menerima info koleksi & promo terbaru.`;
  newsletterForm.reset();
});

document.getElementById("currentYear").textContent = new Date().getFullYear();

// Inisialisasi awal di tampilan Home
populateReviewerProductSelect();
renderReviews();
renderCatalog();
updateCartView();
renderCheckoutSummary();
switchView("home");