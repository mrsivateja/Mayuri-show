import { useLanguage } from "@/lib/i18n";
import SectionHeading from "@/components/SectionHeading";
import { Shield, Heart, Award } from "lucide-react";

const About = () => {
  const { t } = useLanguage();
  const values = [
    { icon: Shield, title: "Trust", desc: "We build lasting relationships through transparency and honest dealings." },
    { icon: Heart, title: "Service", desc: "Customer satisfaction is at the heart of everything we do." },
    { icon: Award, title: "Quality", desc: "Only genuine products and certified parts in all our repairs." },
  ];

  return (
    <div className="pt-24 pb-16">
      <div className="section-padding">
        <SectionHeading title={t("aboutUs")} />
        <div className="max-w-3xl mx-auto">
          <p className="text-lg text-muted-foreground leading-relaxed text-center mb-16">
            {t("aboutDesc")}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v) => (
              <div key={v.title} className="text-center p-6 rounded-lg bg-card border border-border">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <v.icon size={22} className="text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
