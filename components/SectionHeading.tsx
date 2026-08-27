type SectionHeadingProps = {
  label: string;
  title: string;
  accent: string;
  align?: "left" | "center";
};

export function SectionHeading({
  label,
  title,
  accent,
  align = "left"
}: SectionHeadingProps) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      <p className="section-label">{label}</p>
      <div className="headline-stack">
        <h2>{title}</h2>
        <p className="headline-stack__accent">{accent}</p>
      </div>
      <span className="divider-line" />
    </div>
  );
}
