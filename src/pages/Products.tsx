import { useState, useMemo } from "react";
import { useLanguage } from "@/lib/i18n";
import { products, brands, ProductCategory } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";

const Products = () => {
  const { t } = useLanguage();
  const [category, setCategory] = useState<ProductCategory | "">("");
  const [brand, setBrand] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [ram, setRam] = useState("");
  const [storage, setStorage] = useState("");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (category && p.category !== category) return false;
      if (brand && p.brand !== brand) return false;
      if (maxPrice && p.price > Number(maxPrice)) return false;
      if (ram && p.ram !== ram) return false;
      if (storage && p.storage !== storage) return false;
      return true;
    });
  }, [category, brand, maxPrice, ram, storage]);

  const selectClass = "text-sm border border-border rounded-md px-3 py-2 bg-background focus:outline-none focus:ring-2 focus:ring-ring";
  const tabClass = (active: boolean) =>
    `px-4 py-2 text-sm font-medium rounded-full transition-colors ${
      active ? "bg-primary text-primary-foreground" : "bg-card border border-border text-muted-foreground hover:text-foreground"
    }`;

  return (
    <div className="pt-24 pb-16">
      <div className="section-padding">
        <SectionHeading title={t("products")} />

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-6 justify-center">
          <button onClick={() => setCategory("")} className={tabClass(category === "")}>{t("allCategories")}</button>
          <button onClick={() => setCategory("new")} className={tabClass(category === "new")}>{t("newCategory")}</button>
          <button onClick={() => setCategory("used")} className={tabClass(category === "used")}>{t("usedCategory")}</button>
          <button onClick={() => setCategory("accessory")} className={tabClass(category === "accessory")}>{t("accessoryCategory")}</button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-10 justify-center">
          <select value={brand} onChange={(e) => setBrand(e.target.value)} className={selectClass}>
            <option value="">{t("allBrands")}</option>
            {brands.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
          <select value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className={selectClass}>
            <option value="">{t("filterByPrice")}</option>
            <option value="1000">Under ₹1,000</option>
            <option value="5000">Under ₹5,000</option>
            <option value="20000">Under ₹20,000</option>
            <option value="40000">Under ₹40,000</option>
            <option value="60000">Under ₹60,000</option>
            <option value="100000">Under ₹1,00,000</option>
          </select>
          {category !== "accessory" && (
            <>
              <select value={ram} onChange={(e) => setRam(e.target.value)} className={selectClass}>
                <option value="">{t("filterByRam")}</option>
                <option value="4 GB">4 GB</option>
                <option value="6 GB">6 GB</option>
                <option value="8 GB">8 GB</option>
                <option value="12 GB">12 GB</option>
              </select>
              <select value={storage} onChange={(e) => setStorage(e.target.value)} className={selectClass}>
                <option value="">{t("filterByStorage")}</option>
                <option value="64 GB">64 GB</option>
                <option value="128 GB">128 GB</option>
                <option value="256 GB">256 GB</option>
                <option value="512 GB">512 GB</option>
              </select>
            </>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground py-12">No products found.</p>
        )}
      </div>
    </div>
  );
};

export default Products;
