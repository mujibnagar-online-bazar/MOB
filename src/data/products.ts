export type Product = {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  unit: string;
  image: string;
  category: string;
  description: string;
  inStock: boolean;
};

export const shopInfo = {
  name: "মুজিবনগর অনলাইন বাজার",
  phone: "8801XXXXXXXXX",      // ← আপনার নম্বর বসাবেন
  whatsapp: "8801XXXXXXXXX",   // ← আপনার হোয়াটসঅ্যাপ নম্বর
  address: "মুজিবনগর, মেহেরপুর",
  hours: "প্রতিদিন সকাল ৮টা – রাত ৯টা",
};

export const products: Product[] = [
  {
    id: "miniket-rice-5kg",
    name: "মিনিকেট চাল",
    price: 380,
    oldPrice: 400,
    unit: "৫ কেজি",
    image: "/products/rice.jpg",
    category: "চাল",
    description: "উন্নত মানের মিনিকেট চাল। মুজিবনগর এলাকায় হোম ডেলিভারি।",
    inStock: true,
  },
  {
    id: "soybean-oil-1l",
    name: "সয়াবিন তেল",
    price: 165,
    unit: "১ লিটার",
    image: "/products/oil.jpg",
    category: "তেল",
    description: "ফ্রেশ বোতলজাত সয়াবিন তেল।",
    inStock: true,
  },
];
