type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export default function SectionHeader({ eyebrow, title, description, align = "left" }: SectionHeaderProps) {
  return (
    <div className={align === "center" ? "mx-auto mb-10 max-w-3xl text-center" : "mb-10 max-w-3xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="magazine-title mt-3">{title}</h2>
      {description ? <p className="mt-4 text-base leading-8 text-bluegray-600">{description}</p> : null}
    </div>
  );
}
