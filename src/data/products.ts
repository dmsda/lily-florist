import { Product } from '../types';

export const products: Product[] = [
  {
    id: 1,
    name: "Lily Pink Bouquet",
    slug: "lily-pink-bouquet",
    price: 249000,
    originalPrice: 289000,
    category: "Birthday",
    flowerType: "Lily",
    colorTone: "Pink",
    rating: 4.9,
    reviewCount: 148,
    image: "/images/products/lily-pink-bouquet-01.jpg",
    gallery: [
      "/images/products/lily-pink-bouquet-01.jpg",
      "/images/hero/hero-mobile.jpg",
      "/images/hero/hero-main.jpg"
    ],
    badge: "Best Seller",
    shortDescription: "Rangkaian Oriental Lily merah muda dengan aroma manis lembut dan baby's breath segar.",
    description: "Signature bouquet Lily Florist yang menggabungkan keanggunan Oriental Pink Lily premium dengan sentuhan white filler dan daun eucalyptus pilihan. Dirangkai secara handcrafted dengan pembungkus matte bernuansa soft blush yang romantis.",
    flowersIncluded: ["Pink Oriental Lily (3 tangkai)", "White Baby's Breath", "Silver Dollar Eucalyptus", "Pink Carnations"],
    sizes: ["Small", "Medium", "Large"],
    dimensions: {
      Small: "Tinggi 35cm x Lebar 25cm",
      Medium: "Tinggi 45cm x Lebar 35cm",
      Large: "Tinggi 55cm x Lebar 45cm"
    },
    careTips: [
      "Potong tangkai bunga 1-2 cm secara diagonal sebelum memasukkan ke dalam vas",
      "Ganti air vas setiap 1-2 hari dan jauhkan dari sinar matahari langsung",
      "Buang serbuk sari lily saat mekar agar kelopak tidak ternoda"
    ],
    available: true,
    isBestSeller: true,
  },
  {
    id: 2,
    name: "Blush Romance",
    slug: "blush-romance",
    price: 299000,
    originalPrice: 349000,
    category: "Romantic",
    flowerType: "Rose",
    colorTone: "Pink",
    rating: 5.0,
    reviewCount: 215,
    image: "/images/products/blush-romance-01.jpg",
    gallery: [
      "/images/products/blush-romance-01.jpg",
      "/images/products/sweet-peony-01.jpg",
      "/images/hero/hero-mobile.jpg"
    ],
    badge: "Best Seller",
    shortDescription: "Mawar blush peach dan pink pastel yang merekah sempurna untuk ungkapan cinta tulus.",
    description: "Kombinasi klasik mawar premium impor warna blush pink dan soft peach. Sentuhan daun ruscus dan pita sutra menjadikannya pilihan terfavorit untuk anniversary dan ungkapan kasih sayang yang mendalam.",
    flowersIncluded: ["10 Mawar Blush Pink", "6 Mawar Soft Peach", "White Waxflower", "Italian Ruscus"],
    sizes: ["Small", "Medium", "Large"],
    dimensions: {
      Small: "Tinggi 38cm x Lebar 28cm",
      Medium: "Tinggi 48cm x Lebar 38cm",
      Large: "Tinggi 60cm x Lebar 50cm"
    },
    careTips: [
      "Gunakan air bersih bersuhu ruang dan tambahkan flower food yang disertakan",
      "Hindari meletakkan bouquet tepat di bawah hembusan pendingin udara (AC)"
    ],
    available: true,
    isBestSeller: true,
  },
  {
    id: 3,
    name: "Pastel Garden",
    slug: "pastel-garden",
    price: 279000,
    category: "Anniversary",
    flowerType: "Mixed",
    colorTone: "Pastel",
    rating: 4.8,
    reviewCount: 92,
    image: "/images/products/pastel-garden-01.jpg",
    gallery: [
      "/images/products/pastel-garden-01.jpg",
      "/images/products/garden-love-01.jpg",
      "/images/products/spring-bloom-01.jpg"
    ],
    badge: "Popular",
    shortDescription: "Harmoni taman bunga musim semi dengan campuran lisianthus, carnation, dan aster pastel.",
    description: "Terinspirasi dari kebun bunga khas pedesaan Eropa, rangkaian ini memadukan gradasi warna lavender, peach, dan creamy yellow yang menenangkan hati.",
    flowersIncluded: ["Pink Lisianthus", "Peach Carnation", "Chamomile Aster", "Parvifolia Eucalyptus"],
    sizes: ["Small", "Medium", "Large"],
    dimensions: {
      Small: "Tinggi 32cm x Lebar 25cm",
      Medium: "Tinggi 42cm x Lebar 35cm",
      Large: "Tinggi 52cm x Lebar 45cm"
    },
    careTips: [
      "Semprotkan sedikit air halus pada kelopak di pagi hari untuk kesegaran ekstra",
      "Potong batang miring 45 derajat setiap kali mengganti air"
    ],
    available: true,
    isBestSeller: true,
  },
  {
    id: 4,
    name: "White Serenity",
    slug: "white-serenity",
    price: 349000,
    category: "Wedding",
    flowerType: "Rose",
    colorTone: "White",
    rating: 4.9,
    reviewCount: 110,
    image: "/images/products/white-serenity-01.jpg",
    gallery: [
      "/images/products/white-serenity-01.jpg",
      "/images/products/elegant-white-01.jpg",
      "/images/products/spring-bloom-01.jpg"
    ],
    badge: "Handcrafted",
    shortDescription: "Kemurnian mawar Avalanche putih berpadu dengan anggrek dendrobium dan baby's breath.",
    description: "Simbol ketulusan dan kedamaian abadi. Didesain dengan struktur airy modern, sangat cocok untuk prosesi pernikahan, engagement, atau hadiah penghargaan prestisius.",
    flowersIncluded: ["12 Mawar Avalanche Putih", "White Dendrobium Orchid", "Million Star Gypsophila", "Salal Greens"],
    sizes: ["Small", "Medium", "Large"],
    dimensions: {
      Small: "Tinggi 40cm x Lebar 30cm",
      Medium: "Tinggi 50cm x Lebar 40cm",
      Large: "Tinggi 62cm x Lebar 52cm"
    },
    careTips: [
      "Jaga kebersihan air vas untuk mempertahankan warna putih bersih mahkota bunga",
      "Gunakan vas kaca tinggi untuk menopang batang panjang dengan sempurna"
    ],
    available: true,
    isBestSeller: true,
  },
  {
    id: 5,
    name: "Sweet Peony",
    slug: "sweet-peony",
    price: 329000,
    originalPrice: 389000,
    category: "Birthday",
    flowerType: "Peony",
    colorTone: "Pink",
    rating: 5.0,
    reviewCount: 167,
    image: "/images/products/sweet-peony-01.jpg",
    gallery: [
      "/images/products/sweet-peony-01.jpg",
      "/images/products/blush-romance-01.jpg",
      "/images/products/pink-celebration-01.jpg"
    ],
    badge: "Limited",
    shortDescription: "Sarah Peony mekar mewah berpadu mawar blush pink dan wrapping sutra satin.",
    description: "Rangkaian musiman peony impor Sarah Bernhardt dengan kelopak bertumpuk mewah dan wangi memikat. Pilihan istimewa untuk momen ulang tahun dan perayaan berkelas.",
    flowersIncluded: ["5 Sarah Bernhardt Peonies", "8 Blush Roses", "Astilbe", "Pistacia Greens"],
    sizes: ["Small", "Medium", "Large"],
    dimensions: {
      Small: "Tinggi 35cm x Lebar 28cm",
      Medium: "Tinggi 46cm x Lebar 38cm",
      Large: "Tinggi 58cm x Lebar 48cm"
    },
    careTips: [
      "Peony mekar bertahap dalam 2-3 hari dari bentuk kuncup bulat",
      "Berikan air dingin segar dan potong daun bagian bawah agar air tetap jernih"
    ],
    available: true,
    isBestSeller: true,
  },
  {
    id: 6,
    name: "Rose & Lily",
    slug: "rose-and-lily",
    price: 289000,
    category: "Anniversary",
    flowerType: "Rose",
    colorTone: "Pink",
    rating: 4.8,
    reviewCount: 88,
    image: "/images/products/rose-and-lily-01.jpg",
    gallery: [
      "/images/products/rose-and-lily-01.jpg",
      "/images/products/lily-pink-bouquet-01.jpg",
      "/images/hero/hero-mobile.jpg"
    ],
    badge: "Popular",
    shortDescription: "Perpaduan klasik mawar pink merekah dan bunga lily putih beraroma semerbak segar.",
    description: "Dua bunga paling romantis bersatu dalam satu kreasi. Melambangkan keindahan yang anggun dan cinta abadi dengan balutan pita pastel.",
    flowersIncluded: ["6 Mawar Pink", "3 Tangkai White Lily", "Baby's Breath", "Leather Leaf"],
    sizes: ["Small", "Medium", "Large"],
    dimensions: {
      Small: "Tinggi 36cm x Lebar 26cm",
      Medium: "Tinggi 46cm x Lebar 36cm",
      Large: "Tinggi 56cm x Lebar 46cm"
    },
    careTips: [
      "Ganti air setiap 2 hari",
      "Potong 1cm batang secara berkala untuk menjaga penyerapan air maksimal"
    ],
    available: true,
    isBestSeller: true,
  },
  {
    id: 7,
    name: "Spring Bloom",
    slug: "spring-bloom",
    price: 259000,
    category: "Graduation",
    flowerType: "Tulip",
    colorTone: "Pastel",
    rating: 4.9,
    reviewCount: 134,
    image: "/images/products/spring-bloom-01.jpg",
    gallery: [
      "/images/products/spring-bloom-01.jpg",
      "/images/products/pastel-garden-01.jpg",
      "/images/products/garden-love-01.jpg"
    ],
    badge: "Popular",
    shortDescription: "Tulip Holland pastel yang segar dipadu bunga aster mini untuk ucapan kelulusan bahagia.",
    description: "Membawa keceriaan musim semi langsung ke tangan orang tersayang. Format buket ramping dan modern, favorit untuk wisuda dan graduation ceremony.",
    flowersIncluded: ["10 Tulip Holland Pastel", "White Chamomile", "Asparagus Fern", "Baby Eucalyptus"],
    sizes: ["Small", "Medium", "Large"],
    dimensions: {
      Small: "Tinggi 30cm x Lebar 22cm",
      Medium: "Tinggi 40cm x Lebar 30cm",
      Large: "Tinggi 50cm x Lebar 40cm"
    },
    careTips: [
      "Tulip terus tumbuh ke arah cahaya, putar vas sesekali",
      "Gunakan air dingin dengan sedikit es batu untuk menjaga ketegakan batang"
    ],
    available: true,
    isBestSeller: true,
  },
  {
    id: 8,
    name: "Pink Celebration",
    slug: "pink-celebration",
    price: 319000,
    category: "Congratulations",
    flowerType: "Mixed",
    colorTone: "Pink",
    rating: 4.9,
    reviewCount: 79,
    image: "/images/products/pink-celebration-01.jpg",
    gallery: [
      "/images/products/pink-celebration-01.jpg",
      "/images/products/birthday-bloom-01.jpg",
      "/images/products/sweet-peony-01.jpg"
    ],
    badge: "New",
    shortDescription: "Warna pink penuh selebrasi dengan gradasi fuchsia, blush, dan peach yang ceria.",
    description: "Buket semarak untuk merayakan promosi jabatan, pembukaan bisnis baru, atau pencapaian membanggakan lainnya.",
    flowersIncluded: ["Pink Roses", "Fuchsia Gerberas", "Spray Carnations", "Hypericum Berries", "Silver Dollar Eucalyptus"],
    sizes: ["Small", "Medium", "Large"],
    dimensions: {
      Small: "Tinggi 35cm x Lebar 28cm",
      Medium: "Tinggi 48cm x Lebar 38cm",
      Large: "Tinggi 60cm x Lebar 48cm"
    },
    careTips: [
      "Semprotkan air sejuk di pagi hari",
      "Jauhkan dari buah-buahan yang menghasilkan gas etilen"
    ],
    available: true,
    isBestSeller: false,
  },
  {
    id: 9,
    name: "Elegant White",
    slug: "elegant-white",
    price: 369000,
    category: "Sympathy",
    flowerType: "Orchid",
    colorTone: "White",
    rating: 4.9,
    reviewCount: 64,
    image: "/images/products/elegant-white-01.jpg",
    gallery: [
      "/images/products/elegant-white-01.jpg",
      "/images/products/white-serenity-01.jpg",
      "/images/products/spring-bloom-01.jpg"
    ],
    badge: "Handcrafted",
    shortDescription: "Anggrek bulan putih anggun berpadu mawar salju dan daun hijau tenang sebagai bentuk simpati tulus.",
    description: "Ungkapan belasungkawa dan rasa hormat yang mendalam melalui kesucian bunga anggrek putih premium dan mawar salju.",
    flowersIncluded: ["2 Tangkai Anggrek Bulan Putih", "8 Mawar Putih", "White Statice", "Fern Greens"],
    sizes: ["Small", "Medium", "Large"],
    dimensions: {
      Small: "Tinggi 42cm x Lebar 30cm",
      Medium: "Tinggi 54cm x Lebar 40cm",
      Large: "Tinggi 68cm x Lebar 50cm"
    },
    careTips: [
      "Letakkan di ruangan ber-AC dengan pencahayaan sejuk",
      "Hindari menyemprot air langsung ke kuntum anggrek"
    ],
    available: true,
    isBestSeller: false,
  },
  {
    id: 10,
    name: "Garden Love",
    slug: "garden-love",
    price: 269000,
    category: "Romantic",
    flowerType: "Rose",
    colorTone: "Peach",
    rating: 4.8,
    reviewCount: 105,
    image: "/images/products/garden-love-01.jpg",
    gallery: [
      "/images/products/garden-love-01.jpg",
      "/images/products/pastel-garden-01.jpg",
      "/images/products/birthday-bloom-01.jpg"
    ],
    badge: "Popular",
    shortDescription: "Mawar garden peach Juliet yang mekar merekah alami dengan sentuhan dedaunan botanical.",
    description: "Aroma manis mawar garden Juliet dipadukan dengan tekstur liar bunga chamomile yang menghadirkan nuansa kebun bunga romantis.",
    flowersIncluded: ["8 Mawar Juliet Peach", "Chamomile Flowers", "Eucalyptus Cinerea", "Dusty Miller"],
    sizes: ["Small", "Medium", "Large"],
    dimensions: {
      Small: "Tinggi 34cm x Lebar 26cm",
      Medium: "Tinggi 44cm x Lebar 34cm",
      Large: "Tinggi 54cm x Lebar 44cm"
    },
    careTips: [
      "Potong batang miring 45 derajat saat mengganti air",
      "Beri flower food pada air vas bersih"
    ],
    available: true,
    isBestSeller: false,
  },
  {
    id: 11,
    name: "Birthday Bloom",
    slug: "birthday-bloom",
    price: 259000,
    category: "Birthday",
    flowerType: "Carnation",
    colorTone: "Pastel",
    rating: 4.9,
    reviewCount: 189,
    image: "/images/products/birthday-bloom-01.jpg",
    gallery: [
      "/images/products/birthday-bloom-01.jpg",
      "/images/products/pink-celebration-01.jpg",
      "/images/products/pastel-garden-01.jpg"
    ],
    badge: "Best Seller",
    shortDescription: "Kombinasi ceria anyelir pastel, mawar mini, dan kartu ucapan kustom untuk sahabat terbaik.",
    description: "Hadiah ulang tahun paling tepat untuk sahabat, keluarga, atau pasangan. Warna-warna pastelnya memancarkan energi positif dan kehangatan.",
    flowersIncluded: ["12 Anyelir Pastel", "Spray Roses Pink", "Limonium", "Silver Dollar Greens"],
    sizes: ["Small", "Medium", "Large"],
    dimensions: {
      Small: "Tinggi 32cm x Lebar 24cm",
      Medium: "Tinggi 42cm x Lebar 32cm",
      Large: "Tinggi 52cm x Lebar 42cm"
    },
    careTips: [
      "Anyelir sangat tahan lama, dapat bertahan hingga 10-14 hari dengan perawatan baik",
      "Ganti air vas setiap 2 hari sekali"
    ],
    available: true,
    isBestSeller: true,
  },
  {
    id: 12,
    name: "Forever Rose",
    slug: "forever-rose",
    price: 399000,
    originalPrice: 450000,
    category: "Anniversary",
    flowerType: "Rose",
    colorTone: "Pink",
    rating: 5.0,
    reviewCount: 240,
    image: "/images/products/blush-romance-01.jpg",
    gallery: [
      "/images/products/blush-romance-01.jpg",
      "/images/products/pink-celebration-01.jpg",
      "/images/products/sweet-peony-01.jpg"
    ],
    badge: "Limited",
    shortDescription: "Rangkaian 24 mawar blush premium dengan kemewahan pita satin dan pembungkus ganda eksklusif.",
    description: "Puncak kemewahan rangkaian bunga Lily Florist. 24 tangkai mawar impor premium pilihan dengan kelopak besar yang merekah sempurna.",
    flowersIncluded: ["24 Mawar Blush Premium", "Million Star Gypsophila", "Italian Ruscus", "Preserved Foliage"],
    sizes: ["Small", "Medium", "Large"],
    dimensions: {
      Small: "Tinggi 40cm x Lebar 32cm",
      Medium: "Tinggi 52cm x Lebar 44cm",
      Large: "Tinggi 65cm x Lebar 55cm"
    },
    careTips: [
      "Rendam tangkai dalam air sedalam minimal 10 cm",
      "Ganti air setiap hari untuk mempertahankan kesegaran maksimal"
    ],
    available: true,
    isBestSeller: true,
  },
  {
    id: 13,
    name: "Cherish Carnation",
    slug: "cherish-carnation",
    price: 229000,
    category: "Thank You",
    flowerType: "Carnation",
    colorTone: "Peach",
    rating: 4.7,
    reviewCount: 56,
    image: "/images/products/rose-and-lily-01.jpg",
    gallery: [
      "/images/products/rose-and-lily-01.jpg",
      "/images/products/pastel-garden-01.jpg"
    ],
    badge: "Popular",
    shortDescription: "Anyelir peach manis sebagai ungkapan terima kasih yang tulus dan hangat.",
    description: "Pilihan sempurna untuk menyampaikan rasa terima kasih kepada guru, rekan kerja, orang tua, atau mentor.",
    flowersIncluded: ["10 Anyelir Peach", "White Waxflower", "Eucalyptus", "Pistacia"],
    sizes: ["Small", "Medium", "Large"],
    dimensions: {
      Small: "Tinggi 30cm x Lebar 22cm",
      Medium: "Tinggi 40cm x Lebar 30cm",
      Large: "Tinggi 50cm x Lebar 40cm"
    },
    careTips: [
      "Letakkan di tempat sejuk dengan sirkulasi udara baik"
    ],
    available: true,
    isBestSeller: false,
  },
  {
    id: 14,
    name: "Hydrangea Dream",
    slug: "hydrangea-dream",
    price: 309000,
    category: "Congratulations",
    flowerType: "Hydrangea",
    colorTone: "Pastel",
    rating: 4.9,
    reviewCount: 95,
    image: "/images/products/pastel-garden-01.jpg",
    gallery: [
      "/images/products/pastel-garden-01.jpg",
      "/images/products/garden-love-01.jpg"
    ],
    badge: "Popular",
    shortDescription: "Hortensia pastel bulat mengembang dipadu mawar lembut dan baby's breath.",
    description: "Bentuk kembang hortensia yang bulat bervolume memberikan kesan megah dan ceria untuk berbagai momen perayaan.",
    flowersIncluded: ["2 Hortensia Pastel Impor", "6 Mawar Soft Pink", "White Baby's Breath", "Salal Greens"],
    sizes: ["Small", "Medium", "Large"],
    dimensions: {
      Small: "Tinggi 36cm x Lebar 28cm",
      Medium: "Tinggi 46cm x Lebar 38cm",
      Large: "Tinggi 58cm x Lebar 48cm"
    },
    careTips: [
      "Hortensia membutuhkan banyak air, semprotkan air halus pada kelopaknya setiap pagi"
    ],
    available: true,
    isBestSeller: false,
  },
  {
    id: 15,
    name: "Champagne Bliss",
    slug: "champagne-bliss",
    price: 339000,
    category: "Wedding",
    flowerType: "Rose",
    colorTone: "Cream",
    rating: 5.0,
    reviewCount: 72,
    image: "/images/products/birthday-bloom-01.jpg",
    gallery: [
      "/images/products/birthday-bloom-01.jpg",
      "/images/products/white-serenity-01.jpg"
    ],
    badge: "Handcrafted",
    shortDescription: "Mawar champagne bernuansa hangat dengan aksen pita sutra krem yang mewah.",
    description: "Nuansa warna champagne dan ivory yang netral namun memancarkan kemewahan abadi. Favorit untuk acara pernikahan dan lamaran.",
    flowersIncluded: ["12 Mawar Champagne", "White Lisianthus", "Eucalyptus Parvifolia", "Dry Bunny Tails"],
    sizes: ["Small", "Medium", "Large"],
    dimensions: {
      Small: "Tinggi 38cm x Lebar 28cm",
      Medium: "Tinggi 48cm x Lebar 38cm",
      Large: "Tinggi 60cm x Lebar 48cm"
    },
    careTips: [
      "Potong tangkai secara diagonal dan ganti air secara rutin"
    ],
    available: true,
    isBestSeller: false,
  },
  {
    id: 16,
    name: "Pure Elegance Lily",
    slug: "pure-elegance-lily",
    price: 279000,
    category: "Thank You",
    flowerType: "Lily",
    colorTone: "White",
    rating: 4.8,
    reviewCount: 68,
    image: "/images/products/white-serenity-01.jpg",
    gallery: [
      "/images/products/white-serenity-01.jpg",
      "/images/products/elegant-white-01.jpg"
    ],
    badge: "Handcrafted",
    shortDescription: "Lily Casablanca putih murni berukuran besar dengan aroma keharuman khas yang menyegarkan.",
    description: "Keagungan bunga Lily Casablanca putih yang bersih dan harum semerbak, dirangkai dengan dedaunan hijau segar.",
    flowersIncluded: ["4 Tangkai Lily Casablanca Putih", "Baby's Breath", "Eucalyptus", "Ruscus"],
    sizes: ["Small", "Medium", "Large"],
    dimensions: {
      Small: "Tinggi 38cm x Lebar 26cm",
      Medium: "Tinggi 48cm x Lebar 36cm",
      Large: "Tinggi 58cm x Lebar 46cm"
    },
    careTips: [
      "Jauhkan dari sinar matahari langsung untuk menjaga kelopak tetap segar lebih lama"
    ],
    available: true,
    isBestSeller: false,
  },
];
