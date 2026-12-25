import type { ReactElement, ReactNode } from 'react';
import StructuredData from '@/app/components/StructuredData';
// Straight from the module: the structured-data index would bring the SEO registry into client bundles
import { generateFAQSchema } from '@/lib/seo/structured-data/faq';

interface FaqSectionProps {
  title: string;
  /**
   * The questions. `answer` is plain text, for the structured data; `content`, where given, is the same answer as the
   * page shows it, with its links, and must read word for word as `answer`.
   */
  items: Array<{ question: string; answer: string; content?: ReactNode }>;
  tone?: boolean;
  /** Also emit FAQPage JSON-LD built from the same items, so the markup always says what the page shows */
  schema?: boolean;
  /** id of the section, for links such as /page#faq */
  id?: string;
}

/** Heading stays on the left while the questions read as rows on the right. */
export function FaqSection({ title, items, tone = false, schema = false, id }: FaqSectionProps): ReactElement {
  return (
    <section id={id} aria-labelledby="faq-heading" className={tone ? 'section section-tone' : 'section'}>
      {schema && <StructuredData schema={generateFAQSchema(items)} />}
      <div className="wrap split split-sticky">
        <h2 id="faq-heading" suppressHydrationWarning>
          {title}
        </h2>
        <div suppressHydrationWarning>
          {items.map((item, i) => (
            <div key={i} className="qa-item">
              <h3>{item.question}</h3>
              <p>{item.content ?? item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FaqSection;
