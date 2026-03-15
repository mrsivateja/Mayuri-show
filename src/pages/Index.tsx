import { Link } from "react-router-dom";
import { useLanguage } from "@/lib/i18n";
import { products, branches } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import BranchCard from "@/components/BranchCard";
import SectionHeading from "@/components/SectionHeading";
import heroBg from "@/assets/hero-bg.jpg";
import { Smartphone, Wrench, ShoppingBag, Recycle, Headphones } from "lucide-react";

const Index = () => {
  const { t } = useLanguage();

  const newPhones = products.filter((p) => p.category === "new");
  const usedPhones = products.filter((p) => p.category === "used");
  const accessories = products.filter((p) => p.category === "accessory");
  const offers = products.filter((p) => p.isOffer);

  const services = [
    { icon: Smartphone, label: t("newSmartphones") },
    { icon: Recycle, label: t("usedPhones") },
    { icon: Headphones, label: t("mobileAccessories") },
    { icon: Wrench, label: t("mobileRepair") },
    { icon: ShoppingBag, label: t("buyOldPhones") },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <img src={heroBg} alt="Smartphones" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-background/70" />
        <div className="relative z-10 text-center section-padding py-32 animate-fade-in">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-4">
            {t("storeName")}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            {t("heroSubtitle")}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/products"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
            >
              {t("exploreProducts")}
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full border border-border font-medium hover:bg-card transition-colors"
            >
              {t("contactUs")}
            </Link>
          </div>
        </div>
      </section>

      {/* New Phones */}
      <section className="section-padding py-20">
        <SectionHeading title={t("newSmartphones")} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newPhones.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/products" className="text-sm font-medium text-primary hover:underline">
            {t("viewAll")} →
          </Link>
        </div>
      </section>

      {/* Used / Refurbished Phones */}
      <section className="surface-alt py-20">
        <div className="section-padding">
          <SectionHeading title={t("usedPhonesSection")} subtitle={t("usedPhonesDesc")} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {usedPhones.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/products" className="text-sm font-medium text-primary hover:underline">
              {t("viewAll")} →
            </Link>
          </div>
        </div>
      </section>

      {/* Accessories */}
      <section className="section-padding py-20">
        <SectionHeading title={t("accessoriesSection")} subtitle={t("accessoriesDesc")} />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {accessories.slice(0, 5).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/products" className="text-sm font-medium text-primary hover:underline">
            {t("viewAll")} →
          </Link>
        </div>
      </section>

      {/* Special Offers */}
      {offers.length > 0 && (
        <section className="surface-alt py-20">
          <div className="section-padding">
            <SectionHeading title={t("specialOffers")} subtitle={t("limitedOffer")} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {offers.slice(0, 3).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Services */}
      <section className="section-padding py-20">
        <SectionHeading title={t("ourServices")} />
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {services.map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-3 p-6 rounded-lg bg-card border border-border hover-lift text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <s.icon size={22} className="text-primary" />
              </div>
              <span className="text-sm font-medium">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Branches */}
      <section className="surface-alt py-20">
        <div className="section-padding">
          <SectionHeading title={t("ourBranches")} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {branches.map((b) => (
              <BranchCard key={b.id} branch={b} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
