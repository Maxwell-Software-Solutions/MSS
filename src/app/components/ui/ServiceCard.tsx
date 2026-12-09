import type { ReactElement, ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export interface ServiceCardProps {
  title: string;
  /** Plain text, or text with links in it */
  summary: ReactNode;
  imageSrc?: string; // optional supplemental image
  imageAlt?: string;
  meta?: string;
  tone?: 'default' | 'accent';
  /** When set, the title is a link to this address */
  href?: string | undefined;
  /** Element id, for linking to the card */
  id?: string | undefined;
}

/** A service: a short rule above the title, a summary, and its promise. The featured one has the accent rule. */
export function ServiceCard({
  title,
  summary,
  imageSrc,
  imageAlt,
  meta,
  tone = 'default',
  href,
  id,
}: ServiceCardProps): ReactElement {
  return (
    <article id={id} className={tone === 'accent' ? 'service service-featured' : 'service'}>
      <h3>
        {href ? (
          <Link href={href} className="link">
            {title}
          </Link>
        ) : (
          title
        )}
      </h3>
      <p>{summary}</p>
      {meta && <p className="service-meta">{meta}</p>}
      {imageSrc && (
        <div className="mt-3">
          <Image src={imageSrc} alt={imageAlt || title} width={32} height={32} />
        </div>
      )}
    </article>
  );
}

export default ServiceCard;
