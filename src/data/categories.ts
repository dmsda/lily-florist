import { Category, Collection } from '../types';

export const categories: Category[] = [
  {
    id: "cat-birthday",
    name: "Birthday",
    description: "Koleksi bouquet ceria penuh warna untuk merayakan hari kelahiran orang terkasih.",
    image: "/images/categories/birthday.jpg",
    itemCount: 14,
  },
  {
    id: "cat-anniversary",
    name: "Anniversary",
    description: "Rangkaian mawar dan lily romantis untuk merayakan perjalanan cinta Anda.",
    image: "/images/categories/anniversary.jpg",
    itemCount: 18,
  },
  {
    id: "cat-graduation",
    name: "Graduation",
    description: "Bouquet segar bernuansa pastel untuk menyemarakkan kelulusan dan prestasi.",
    image: "/images/categories/graduation.jpg",
    itemCount: 12,
  },
  {
    id: "cat-wedding",
    name: "Wedding",
    description: "Rangkaian bunga putih dan champagne eksklusif untuk prosesi pernikahan sakral.",
    image: "/images/categories/wedding.jpg",
    itemCount: 9,
  },
  {
    id: "cat-romantic",
    name: "Romantic",
    description: "Ungkapan rasa cinta yang mendalam dengan paduan mawar premium pilihan.",
    image: "/images/categories/romantic.jpg",
    itemCount: 16,
  },
  {
    id: "cat-thank-you",
    name: "Thank You",
    description: "Sampaikan rasa apresiasi tulus kepada sahabat, rekan, dan keluarga.",
    image: "/images/categories/thank-you.jpg",
    itemCount: 10,
  },
  {
    id: "cat-congratulations",
    name: "Congratulations",
    description: "Rayakan pencapaian baru dan grand opening dengan buket yang megah.",
    image: "/images/categories/congratulations.jpg",
    itemCount: 11,
  },
  {
    id: "cat-sympathy",
    name: "Sympathy",
    description: "Rangkaian bunga putih dan hijau yang menenangkan hati untuk ungkapan belasungkawa.",
    image: "/images/categories/sympathy.jpg",
    itemCount: 8,
  },
];

export const curatedCollections: Collection[] = [
  {
    id: "col-signature",
    name: "Lily Florist Signature",
    subtitle: "Koleksi Ikonik Terbaik",
    description: "Dirangkai dengan teknik botanical kontemporer menggunakan Oriental Lily dan Mawar Grade A.",
    image: "/images/products/lily-pink-bouquet-01.jpg",
    tag: "Signature",
    linkOccasion: "Romantic"
  },
  {
    id: "col-seasonal",
    name: "Pastel Spring Garden",
    subtitle: "Edisi Terbatas Musiman",
    description: "Kombinasi bunga liar, peony impor, dan lisianthus warna pastel yang lembut.",
    image: "/images/products/pastel-garden-01.jpg",
    tag: "Seasonal",
    linkOccasion: "Anniversary"
  },
  {
    id: "col-luxury",
    name: "Pure White Collection",
    subtitle: "Kemewahan Abadi",
    description: "Sentuhan anggun Avalanche Rose dan Anggrek Bulan untuk momen paling sakral.",
    image: "/images/products/white-serenity-01.jpg",
    tag: "Luxury",
    linkOccasion: "Wedding"
  },
  {
    id: "col-celebration",
    name: "Celebration Blooms",
    subtitle: "Energi Positif & Bahagia",
    description: "Pilihan warna ceria yang siap menghadirkan senyuman lebar di wajah penerima.",
    image: "/images/products/birthday-bloom-01.jpg",
    tag: "Celebration",
    linkOccasion: "Congratulations"
  }
];

export const featuredCollections = curatedCollections;
