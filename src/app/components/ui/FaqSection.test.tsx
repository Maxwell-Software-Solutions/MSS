import { render, screen } from '@testing-library/react';
import { FaqSection } from './FaqSection';

const items = [
  { question: 'How long does it take?', answer: 'Two weeks, agreed in writing.' },
  { question: 'Who owns the code?', answer: 'You do.' },
];

describe('FaqSection', () => {
  it('shows the questions as h3 under the h2, with no JSON-LD unless asked for', () => {
    const { container } = render(<FaqSection title="Frequently asked questions" items={items} />);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Frequently asked questions');
    expect(screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)).toEqual(
      items.map((item) => item.question)
    );
    expect(container.querySelector('script')).toBeNull();
    expect(container.querySelector('section')).not.toHaveAttribute('id');
  });

  it('emits FAQPage JSON-LD from the same items, and takes a section id', () => {
    const { container } = render(<FaqSection title="Frequently asked questions" items={items} schema id="faq" />);
    expect(container.querySelector('section')).toHaveAttribute('id', 'faq');
    const scripts = container.querySelectorAll('script[type="application/ld+json"]');
    expect(scripts).toHaveLength(1);
    const data = JSON.parse(scripts[0]?.textContent ?? '{}') as {
      '@type': string;
      mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
    };
    expect(data['@type']).toBe('FAQPage');
    expect(data.mainEntity.map((entry) => [entry.name, entry.acceptedAnswer.text])).toEqual(
      items.map((item) => [item.question, item.answer])
    );
  });
});
