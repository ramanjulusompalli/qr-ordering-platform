import type { MenuItem, Tenant } from "../types";

export const tenant: Tenant = {
  id: "royal-spice",
  name: "Royal Spice Kitchen",
  tagline: "Freshly prepared favorites, sent straight to the kitchen from your table.",
  primaryColor: "#d94f30",
  heroImage: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=1600&q=82",
  branch: {
    id: "banjara-hills",
    name: "Banjara Hills Branch",
    qrCode: "royal-spice-banjara-hills",
    address: "Road No. 12, Banjara Hills, Hyderabad",
    tables: [
      { id: "t01", label: "T01", capacity: 2 },
      { id: "t02", label: "T02", capacity: 2 },
      { id: "t03", label: "T03", capacity: 4 },
      { id: "t04", label: "T04", capacity: 4 },
      { id: "t05", label: "T05", capacity: 4 },
      { id: "t06", label: "T06", capacity: 6 },
      { id: "t07", label: "T07", capacity: 6 },
      { id: "t08", label: "T08", capacity: 8 },
      { id: "t09", label: "T09", capacity: 2 },
      { id: "t10", label: "T10", capacity: 4 },
      { id: "t11", label: "T11", capacity: 4 },
      { id: "t12", label: "T12", capacity: 6 }
    ]
  }
};

export const menuItems: MenuItem[] = [
  {
    id: 1,
    name: "Paneer Tikka Platter",
    category: "Starters",
    description: "Smoky cottage cheese, bell peppers, mint chutney.",
    price: 280,
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=80",
    isVeg: true,
    isChefPick: true,
    isAvailable: true
  },
  {
    id: 2,
    name: "Butter Chicken",
    category: "Main Course",
    description: "Classic creamy tomato gravy with tender chicken.",
    price: 360,
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80",
    isVeg: false,
    isChefPick: true,
    isAvailable: true
  },
  {
    id: 3,
    name: "Hyderabadi Veg Biryani",
    category: "Rice",
    description: "Fragrant basmati rice, saffron, vegetables, raita.",
    price: 240,
    image: "https://images.unsplash.com/photo-1631515242808-497c3fbd3972?auto=format&fit=crop&w=900&q=80",
    isVeg: true,
    isAvailable: true
  },
  {
    id: 4,
    name: "Lime Mint Cooler",
    category: "Beverages",
    description: "Fresh lime, mint leaves, crushed ice.",
    price: 120,
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=80",
    isVeg: true,
    isAvailable: true
  }
];
