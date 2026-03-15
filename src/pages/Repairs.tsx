import { useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { branches, problemTypes } from "@/lib/data";
import SectionHeading from "@/components/SectionHeading";
import repairHero from "@/assets/repair-hero.jpg";
import { toast } from "sonner";

const Repairs = () => {
  const { t, lang } = useLanguage();
  const [form, setForm] = useState({
    name: "", phone: "", brand: "", model: "", problemType: "", description: "", branch: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Repair request submitted! We'll contact you soon.");
    setForm({ name: "", phone: "", brand: "", model: "", problemType: "", description: "", branch: "" });
  };

  const inputClass = "w-full text-sm border border-border rounded-md px-3 py-3 bg-background focus:outline-none focus:ring-2 focus:ring-ring";

  return (
    <div className="pt-16">
      {/* Hero */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <img src={repairHero} alt="Repair services" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold tracking-tighter">{t("repairServices")}</h1>
            <p className="text-muted-foreground mt-2">{t("repairDesc")}</p>
          </div>
        </div>
      </div>

      <div className="section-padding py-16 max-w-2xl mx-auto">
        <SectionHeading title={t("submitRequest")} />
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="name" value={form.name} onChange={handleChange} placeholder={t("customerName")} required className={inputClass} />
          <input name="phone" value={form.phone} onChange={handleChange} placeholder={t("phoneNumber")} type="tel" required className={inputClass} />
          <input name="brand" value={form.brand} onChange={handleChange} placeholder={t("deviceBrand")} required className={inputClass} />
          <input name="model" value={form.model} onChange={handleChange} placeholder={t("deviceModel")} required className={inputClass} />
          <select name="problemType" value={form.problemType} onChange={handleChange} required className={inputClass}>
            <option value="">{t("problemType")}</option>
            {problemTypes.map((p) => (
              <option key={p.value} value={p.value}>{lang === "en" ? p.en : p.te}</option>
            ))}
          </select>
          <textarea name="description" value={form.description} onChange={handleChange} placeholder={t("problemDesc")} rows={4} className={inputClass} />
          <div>
            <label className="block text-sm text-muted-foreground mb-1">{t("uploadImage")}</label>
            <input type="file" accept="image/*" className="text-sm" />
          </div>
          <select name="branch" value={form.branch} onChange={handleChange} required className={inputClass}>
            <option value="">{t("preferredBranch")}</option>
            {branches.map((b) => (
              <option key={b.id} value={b.id}>{lang === "en" ? b.name : b.nameTe}</option>
            ))}
          </select>
          <button type="submit" className="w-full py-3 rounded-md bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity">
            {t("submit")}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Repairs;
