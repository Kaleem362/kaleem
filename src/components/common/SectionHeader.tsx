interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({
  badge,
  title,
  subtitle,
  align = 'left',
  className = ''
}: SectionHeaderProps) {
  return (
    <div className={`section-heading ${align === 'center' ? 'section-heading-centered' : ''} ${className}`} data-reveal="">
      {badge && <p className="eyebrow">{badge}</p>}
      <h2>{title}</h2>
      {subtitle && <p className="section-intro">{subtitle}</p>}
    </div>
  );
}
