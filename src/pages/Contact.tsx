import { useLanguage } from "@/lib/i18n";
import { branches } from "@/lib/data";
import BranchCard from "@/components/BranchCard";
import SectionHeading from "@/components/SectionHeading";

const Contact = () => {
  const { t } = useLanguage();
  return (
    <div className="pt-24 pb-16">
      <div className="section-padding">
        <SectionHeading title={t("contactUs")} subtitle={t("tagline")} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {branches.map((b) => (
            <BranchCard key={b.id} branch={b} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Contact;
