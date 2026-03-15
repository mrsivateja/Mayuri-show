import { Product, WHATSAPP_NUMBER } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";
import { Phone, MessageCircle } from "lucide-react";

const ProductCard = ({ product }: { product: Product }) => {
  const { t } = useLanguage();
  const whatsappMsg = encodeURIComponent(`Hi, I'm interested in ${product.name} (₹${product.price.toLocaleString()}). Is it available?`);
  const isAccessory = product.category === "accessory";

  return (
    <div className="group rounded-lg bg-card border border-border overflow-hidden hover-lift">
      <div className="relative aspect-square bg-muted flex items-center justify-center overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {product.isOffer && product.offerLabel && (
          <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
            {product.offerLabel}
          </span>
        )}
        {product.category === "used" && product.condition && (
          <span className="absolute top-3 right-3 bg-foreground/80 text-background text-xs font-medium px-3 py-1 rounded-full">
            {product.condition}
          </span>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
            <span className="text-sm font-medium text-muted-foreground">{t("outOfStock")}</span>
          </div>
        )}
      </div>
      <div className="p-4 space-y-3">
        <div>
          {!isAccessory && <p className="text-xs text-muted-foreground font-medium">{product.brand}</p>}
          <h3 className="text-sm font-semibold leading-tight mt-0.5">{product.name}</h3>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-bold">₹{product.price.toLocaleString()}</span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ₹{product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>
        {!isAccessory && (product.ram || product.storage) && (
          <div className="flex flex-wrap gap-2">
            {product.ram && <span className="text-xs bg-muted px-2 py-1 rounded-sm">{product.ram} RAM</span>}
            {product.storage && <span className="text-xs bg-muted px-2 py-1 rounded-sm">{product.storage}</span>}
          </div>
        )}
        <ul className="space-y-1">
          {product.specs.slice(0, 3).map((s) => (
            <li key={s} className="text-xs text-muted-foreground">• {s}</li>
          ))}
        </ul>
        <div className="flex gap-2 pt-1">
          <a
            href="tel:9014371183"
            className="flex-1 flex items-center justify-center gap-1.5 bg-primary text-primary-foreground text-xs font-medium py-2.5 rounded-md hover:opacity-90 transition-opacity"
          >
            <Phone size={14} /> {t("callNow")}
          </a>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 bg-whatsapp text-whatsapp-foreground text-xs font-medium py-2.5 rounded-md hover:opacity-90 transition-opacity"
          >
            <MessageCircle size={14} /> {t("whatsapp")}
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
