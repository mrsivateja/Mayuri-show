const SectionHeading = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="text-center mb-10">
    <h2 className="text-3xl md:text-4xl font-semibold tracking-tighter">{title}</h2>
    {subtitle && <p className="text-muted-foreground mt-2 max-w-lg mx-auto">{subtitle}</p>}
  </div>
);

export default SectionHeading;
