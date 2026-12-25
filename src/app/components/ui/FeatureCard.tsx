import type { ReactElement, ReactNode } from 'react';
import Link from '@/app/components/IntentLink';

interface FeatureCardProps {
  icon?: ReactNode;
  title: string;
  /** When set, the title links here (the card itself stays plain). */
  href?: string;
  description: string;
  className?: string;
}

/** A capability or value proposition: icon, title, one short paragraph. No box; space separates it. */
export function FeatureCard({ icon, title, href, description, className = '' }: FeatureCardProps): ReactElement {
  return (
    <div className={`item ${className}`.trim()}>
      {icon}
      <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default FeatureCard;
