import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Product, products as defaultProducts } from "./data";
import { toast } from "sonner";

interface ProductStoreContextType {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  toggleCarousel: (id: string) => void;
  toggleOffer: (id: string, offerLabel?: string) => void;
  toggleWishlist: (id: string) => void;
  toggleCompare: (id: string) => void;
  addToRecentlyViewed: (id: string) => void;
  carouselItems: string[];
  offerItems: string[];
  wishlistItems: string[];
  compareItems: string[];
  recentlyViewed: string[];
}

const ProductStoreContext = createContext<ProductStoreContextType | undefined>(undefined);

const STORAGE_KEY = "mayuri_products";
const CAROUSEL_KEY = "mayuri_carousel";
const OFFERS_KEY = "mayuri_offers";
const WISHLIST_KEY = "mayuri_wishlist";
const COMPARE_KEY = "mayuri_compare";
const RECENTLY_VIEWED_KEY = "mayuri_viewed";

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

  const [wishlistItems, setWishlistItems] = useState<string[]>(() => {
    const saved = localStorage.getItem(WISHLIST_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [compareItems, setCompareItems] = useState<string[]>(() => {
    const saved = localStorage.getItem(COMPARE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() => {
    const saved = localStorage.getItem(RECENTLY_VIEWED_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem(CAROUSEL_KEY, JSON.stringify(carouselItems)), [carouselItems]);
  useEffect(() => localStorage.setItem(OFFERS_KEY, JSON.stringify(offerItems)), [offerItems]);
  useEffect(() => localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlistItems)), [wishlistItems]);
  useEffect(() => localStorage.setItem(COMPARE_KEY, JSON.stringify(compareItems)), [compareItems]);
  useEffect(() => localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(recentlyViewed)), [recentlyViewed]);

  const addProduct = (product: Product) => setProducts((prev) => [...prev, product]);

  const updateProduct = (id: string, updates: Partial<Product>) =>
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setCarouselItems((prev) => prev.filter((i) => i !== id));
    setOfferItems((prev) => prev.filter((i) => i !== id));
    setWishlistItems((prev) => prev.filter((i) => i !== id));
    setCompareItems((prev) => prev.filter((i) => i !== id));
    setRecentlyViewed((prev) => prev.filter((i) => i !== id));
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

  const toggleWishlist = (id: string) =>
    setWishlistItems((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));

  const toggleCompare = (id: string) => {
    setCompareItems((prev) => {
      if (prev.includes(id)) return prev.filter((i) => i !== id);
      if (prev.length >= 4) {
        toast.error("You can compare up to 4 items only");
        return prev;
      }
      return [...prev, id];
    });
  };

  const addToRecentlyViewed = (id: string) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((i) => i !== id);
      return [id, ...filtered].slice(0, 10);
    });
  };

  return (
    <ProductStoreContext.Provider
      value={{ 
        products, 
        addProduct, 
        updateProduct, 
        deleteProduct, 
        toggleCarousel, 
        toggleOffer, 
        toggleWishlist, 
        toggleCompare,
        addToRecentlyViewed,
        carouselItems, 
        offerItems, 
        wishlistItems,
        compareItems,
        recentlyViewed
      }}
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
