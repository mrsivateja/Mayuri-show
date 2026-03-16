import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Product, products as defaultProducts } from "./data";

interface ProductStoreContextType {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  toggleCarousel: (id: string) => void;
  toggleOffer: (id: string, offerLabel?: string) => void;
  carouselItems: string[];
  offerItems: string[];
}

const ProductStoreContext = createContext<ProductStoreContextType | undefined>(undefined);

const STORAGE_KEY = "mayuri_products";
const CAROUSEL_KEY = "mayuri_carousel";
const OFFERS_KEY = "mayuri_offers";

export const ProductStoreProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : defaultProducts;
  });

  const [carouselItems, setCarouselItems] = useState<string[]>(() => {
    const saved = localStorage.getItem(CAROUSEL_KEY);
    return saved ? JSON.parse(saved) : defaultProducts.map((p) => p.id);
  });

  const [offerItems, setOfferItems] = useState<string[]>(() => {
    const saved = localStorage.getItem(OFFERS_KEY);
    return saved ? JSON.parse(saved) : defaultProducts.filter((p) => p.isOffer).map((p) => p.id);
  });

  useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem(CAROUSEL_KEY, JSON.stringify(carouselItems)), [carouselItems]);
  useEffect(() => localStorage.setItem(OFFERS_KEY, JSON.stringify(offerItems)), [offerItems]);

  const addProduct = (product: Product) => setProducts((prev) => [...prev, product]);

  const updateProduct = (id: string, updates: Partial<Product>) =>
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setCarouselItems((prev) => prev.filter((i) => i !== id));
    setOfferItems((prev) => prev.filter((i) => i !== id));
  };

  const toggleCarousel = (id: string) =>
    setCarouselItems((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));

  const toggleOffer = (id: string, offerLabel?: string) => {
    setOfferItems((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
    if (offerLabel) {
      updateProduct(id, { isOffer: true, offerLabel });
    } else {
      updateProduct(id, { isOffer: !offerItems.includes(id), offerLabel: offerLabel || "" });
    }
  };

  return (
    <ProductStoreContext.Provider
      value={{ products, addProduct, updateProduct, deleteProduct, toggleCarousel, toggleOffer, carouselItems, offerItems }}
    >
      {children}
    </ProductStoreContext.Provider>
  );
};

export const useProductStore = () => {
  const ctx = useContext(ProductStoreContext);
  if (!ctx) throw new Error("useProductStore must be used within ProductStoreProvider");
  return ctx;
};
