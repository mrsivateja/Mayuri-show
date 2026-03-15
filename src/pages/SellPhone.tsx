import { useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { branches } from "@/lib/data";
import SectionHeading from "@/components/SectionHeading";
import { toast } from "sonner";

const SellPhone = () => {
  const { t, lang } = useLanguage();
  const [form, setForm] = useState({
    name: "", phone: "", brand: "", model: "", condition: "", expectedPrice: "", branch: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Your request has been submitted! We'll contact you soon.");
    setForm({ name: "", phone: "", brand: "", model: "", condition: "", expectedPrice: "", branch: "" });
  };

  const inputClass = "w-full text-sm border border-border rounded-md px-3 py-3 bg-background focus:outline-none focus:ring-2 focus:ring-ring";

  return (
    <div className="pt-24 pb-16">
      <div className="section-padding max-w-2xl mx-auto">
        <SectionHeading title={t("sellYourPhone")} subtitle={t("sellDesc")} />
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="name" value={form.name} onChange={handleChange} placeholder={t("name")} required className={inputClass} />
          <input name="phone" value={form.phone} onChange={handleChange} placeholder={t("phoneNumber")} type="tel" required className={inputClass} />
          <input name="brand" value={form.brand} onChange={handleChange} placeholder={t("phoneBrand")} required className={inputClass} />
          <input name="model" value={form.model} onChange={handleChange} placeholder={t("model")} required className={inputClass} />
          <select name="condition" value={form.condition} onChange={handleChange} required className={inputClass}>
            <option value="">{t("phoneCondition")}</option>
            <option value="good">{t("good")}</option>
            <option value="average">{t("average")}</option>
            <option value="damaged">{t("damaged")}</option>
          </select>
          <input name="expectedPrice" value={form.expectedPrice} onChange={handleChange} placeholder={t("expectedPrice")} type="number" className={inputClass} />
          <div>
            <label className="block text-sm text-muted-foreground mb-1">{t("uploadPhotos")}</label>
            <input type="file" accept="image/*" multiple className="text-sm" />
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

export default SellPhone;
