export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  ram: string;
  storage: string;
  specs: string[];
  inStock: boolean;
  isOffer?: boolean;
  offerLabel?: string;
}

export interface Branch {
  id: string;
  name: string;
  nameTe: string;
  address: string;
  addressTe: string;
  phones: string[];
  mapUrl: string;
}

export const branches: Branch[] = [
  {
    id: "peddapuram",
    name: "Peddapuram",
    nameTe: "పెద్దాపురం",
    address: "Main Road, Peddapuram",
    addressTe: "మెయిన్ రోడ్, పెద్దాపురం",
    phones: ["9014371183", "9848189881", "9676968888", "9948336813"],
    mapUrl: "https://maps.google.com/?q=Peddapuram",
  },
  {
    id: "divili",
    name: "Divili",
    nameTe: "దివిలి",
    address: "Main Road, Divili",
    addressTe: "మెయిన్ రోడ్, దివిలి",
    phones: ["9014371183"],
    mapUrl: "https://maps.google.com/?q=Divili",
  },
  {
    id: "prathipadu",
    name: "Prathipadu",
    nameTe: "ప్రతిపాడు",
    address: "Main Road, Prathipadu",
    addressTe: "మెయిన్ రోడ్, ప్రతిపాడు",
    phones: ["9014371183"],
    mapUrl: "https://maps.google.com/?q=Prathipadu",
  },
];

export const WHATSAPP_NUMBER = "919014371183";

export const products: Product[] = [
  {
    id: "1",
    name: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    price: 129999,
    originalPrice: 139999,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop",
    ram: "12 GB",
    storage: "256 GB",
    specs: ["6.8\" QHD+ AMOLED", "200MP Camera", "5000mAh Battery", "Snapdragon 8 Gen 3"],
    inStock: true,
    isOffer: true,
    offerLabel: "₹10,000 off",
  },
  {
    id: "2",
    name: "iPhone 15 Pro Max",
    brand: "Apple",
    price: 159900,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=400&fit=crop",
    ram: "8 GB",
    storage: "256 GB",
    specs: ["6.7\" Super Retina XDR", "48MP Camera", "A17 Pro Chip", "Titanium Design"],
    inStock: true,
  },
  {
    id: "3",
    name: "OnePlus 12",
    brand: "OnePlus",
    price: 64999,
    originalPrice: 69999,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop",
    ram: "12 GB",
    storage: "256 GB",
    specs: ["6.82\" QHD+ LTPO", "50MP Hasselblad", "5400mAh Battery", "Snapdragon 8 Gen 3"],
    inStock: true,
    isOffer: true,
    offerLabel: "₹5,000 off",
  },
  {
    id: "4",
    name: "Xiaomi 14",
    brand: "Xiaomi",
    price: 49999,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop",
    ram: "12 GB",
    storage: "256 GB",
    specs: ["6.36\" LTPO AMOLED", "50MP Leica", "4610mAh Battery", "Snapdragon 8 Gen 3"],
    inStock: true,
  },
  {
    id: "5",
    name: "Vivo V30 Pro",
    brand: "Vivo",
    price: 39999,
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400&h=400&fit=crop",
    ram: "8 GB",
    storage: "128 GB",
    specs: ["6.78\" AMOLED", "50MP Camera", "5000mAh Battery", "Dimensity 8200"],
    inStock: true,
  },
  {
    id: "6",
    name: "Realme GT 5 Pro",
    brand: "Realme",
    price: 34999,
    originalPrice: 37999,
    image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=400&h=400&fit=crop",
    ram: "8 GB",
    storage: "128 GB",
    specs: ["6.78\" AMOLED", "50MP Sony IMX890", "5400mAh Battery", "Snapdragon 8 Gen 3"],
    inStock: false,
    isOffer: true,
    offerLabel: "₹3,000 off",
  },
  {
    id: "7",
    name: "OPPO Reno 11 Pro",
    brand: "OPPO",
    price: 34999,
    image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=400&h=400&fit=crop",
    ram: "12 GB",
    storage: "256 GB",
    specs: ["6.7\" AMOLED", "50MP Camera", "4600mAh Battery", "Dimensity 8200"],
    inStock: true,
  },
  {
    id: "8",
    name: "Samsung Galaxy A55",
    brand: "Samsung",
    price: 27999,
    image: "https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?w=400&h=400&fit=crop",
    ram: "8 GB",
    storage: "128 GB",
    specs: ["6.6\" Super AMOLED", "50MP Camera", "5000mAh Battery", "Exynos 1480"],
    inStock: true,
  },
];

export const brands = ["Samsung", "Apple", "OnePlus", "Xiaomi", "Vivo", "Realme", "OPPO"];

export const problemTypes = [
  { value: "screen", en: "Screen Replacement", te: "స్క్రీన్ రీప్లేస్‌మెంట్" },
  { value: "battery", en: "Battery Replacement", te: "బ్యాటరీ రీప్లేస్‌మెంట్" },
  { value: "charging", en: "Charging Problem", te: "ఛార్జింగ్ సమస్య" },
  { value: "speaker", en: "Speaker/Microphone Issue", te: "స్పీకర్/మైక్రోఫోన్ సమస్య" },
  { value: "software", en: "Software Problem", te: "సాఫ్ట్‌వేర్ సమస్య" },
  { value: "water", en: "Water Damage", te: "నీటి నష్టం" },
  { value: "other", en: "Other Issue", te: "ఇతర సమస్య" },
];
