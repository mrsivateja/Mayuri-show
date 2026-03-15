import { Link } from "react-router-dom";
import { useLanguage } from "@/lib/i18n";
import { branches } from "@/lib/data";
import { Phone } from "lucide-react";

const Footer = () => {
  const { t, lang } = useLanguage();
  return (
    <footer className="border-t border-border bg-card">
      <div className="section-padding py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-lg font-semibold mb-3">
            {lang === "en" ? "Mayuri Communications" : "మయూరి కమ్యూనికేషన్స్"}
          </h3>
          <p className="text-sm text-muted-foreground">{t("tagline")}</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm">{t("ourBranches")}</h4>
          <ul className="space-y-2">
            {branches.map((b) => (
              <li key={b.id} className="text-sm text-muted-foreground">
                {lang === "en" ? b.address : b.addressTe}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm">{t("contactUs")}</h4>
          <div className="space-y-1">
            {branches[0].phones.map((p) => (
              <a key={p} href={`tel:${p}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Phone size={14} /> {p}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-border text-center py-4 text-xs text-muted-foreground">
        © {new Date().getFullYear()} Mayuri Communications & Generals. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
