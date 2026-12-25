import type { ReactElement } from 'react';
import { Alert } from '@/app/components/ui/Alert';
import { useLanguage } from '@/lib/LanguageContext';
import { CONTACT_EMAIL, CONTACT_EMAIL_MAILTO } from './contact.constants';
import type { ContactFormStatus } from './useContactForm';

interface ContactStatusMessageProps {
  status: ContactFormStatus;
  /** Diagnostic code from useContactForm; visitors only ever see the fixed text below. */
  error: string;
}

interface StatusText {
  sent: string;
  /** Followed by the contact address and a full stop */
  failed: string;
}

// Fixed text in the page language: no transport, server or HTML error text ever reaches the page
const MESSAGES: Record<'en' | 'lt', StatusText> = {
  en: {
    sent: "Thanks! We'll get back to you soon.",
    failed: 'Sorry, something went wrong. Please try again or write to us at',
  },
  lt: {
    sent: 'Ačiū, jūsų žinutė išsiųsta. Netrukus su jumis susisieksime.',
    failed: 'Nepavyko išsiųsti žinutės. Bandykite dar kartą arba rašykite adresu',
  },
};

export default function ContactStatusMessage({ status }: ContactStatusMessageProps): ReactElement | null {
  const { language } = useLanguage();
  const text = MESSAGES[language];

  if (status === 'sent') {
    return (
      <div role="status" className="mt-6">
        <Alert variant="success" icon="✓">
          {text.sent}
        </Alert>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div role="alert" className="mt-6">
        <Alert variant="error" icon="✕">
          {text.failed}{' '}
          <a className="link" href={CONTACT_EMAIL_MAILTO}>
            {CONTACT_EMAIL}
          </a>
          .
        </Alert>
      </div>
    );
  }

  return null;
}
