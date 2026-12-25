import { render, screen } from '@testing-library/react';
import type { ReactElement } from 'react';

jest.mock('@/lib/LanguageContext');

import { LanguageProvider } from '@/lib/LanguageContext';
import ContactStatusMessage from './ContactStatusMessage';
import type { ContactFormStatus } from './useContactForm';

function renderIn(language: 'en' | 'lt', status: ContactFormStatus, error = ''): ReturnType<typeof render> {
  const ui: ReactElement = (
    <LanguageProvider initialLanguage={language}>
      <ContactStatusMessage status={status} error={error} />
    </LanguageProvider>
  );
  return render(ui);
}

const DASHES = /[–—]/;

describe('ContactStatusMessage', () => {
  it('shows nothing before a send', () => {
    const { container } = renderIn('en', 'idle');
    expect(container).toBeEmptyDOMElement();
  });

  it('confirms a sent message in English', () => {
    renderIn('en', 'sent');
    expect(screen.getByRole('status')).toHaveTextContent("Thanks! We'll get back to you soon.");
  });

  it('shows a fixed English error with the contact address, never the transport or server text', () => {
    renderIn('en', 'error', '<html><body>Internal Server Error</body></html>');
    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent(
      'Sorry, something went wrong. Please try again or write to us at admin@maxwellsoftwaresolutions.com.'
    );
    expect(alert).not.toHaveTextContent('Internal Server Error');
    expect(screen.getByRole('link', { name: 'admin@maxwellsoftwaresolutions.com' })).toHaveAttribute(
      'href',
      'mailto:admin@maxwellsoftwaresolutions.com'
    );
    expect(alert.textContent).not.toMatch(DASHES);
  });

  it('speaks Lithuanian on Lithuanian pages', () => {
    const { unmount } = renderIn('lt', 'sent');
    expect(screen.getByRole('status')).toHaveTextContent('Ačiū, jūsų žinutė išsiųsta. Netrukus su jumis susisieksime.');
    unmount();

    renderIn('lt', 'error', 'network');
    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent(
      'Nepavyko išsiųsti žinutės. Bandykite dar kartą arba rašykite adresu admin@maxwellsoftwaresolutions.com.'
    );
    expect(alert).not.toHaveTextContent('network');
    expect(alert.textContent).not.toMatch(DASHES);
  });
});
