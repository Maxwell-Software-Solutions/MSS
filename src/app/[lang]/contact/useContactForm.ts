import { useCallback, useState } from 'react';
import type { FormEvent } from 'react';

import { CONTACT_FORM_HONEYPOT_FIELD } from './contact.constants';

export type ContactFormStatus = 'idle' | 'sending' | 'sent' | 'error';

export interface UseContactFormResult {
  status: ContactFormStatus;
  /** Short diagnostic code for a failed send ('not-configured', 'http-<status>' or 'network'); never shown to visitors. */
  error: string;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
}

export function useContactForm(): UseContactFormResult {
  const [status, setStatus] = useState<ContactFormStatus>('idle');
  const [error, setError] = useState<string>('');

  const handleSubmit = useCallback(async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setStatus('sending');
    setError('');

    const form = new FormData(event.currentTarget);
    const honeypotValue = String(form.get(CONTACT_FORM_HONEYPOT_FIELD) || '').trim();

    if (honeypotValue.length > 0) {
      setStatus('sent');
      return;
    }

    const endpoint = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL;
    if (!endpoint) {
      setStatus('error');
      setError('not-configured');
      return;
    }

    const body = new URLSearchParams({
      token: process.env.NEXT_PUBLIC_SHARED_TOKEN || '',
      name: String(form.get('name') || ''),
      email: String(form.get('email') || ''),
      message: String(form.get('message') || ''),
    });

    try {
      // A URLSearchParams body goes as application/x-www-form-urlencoded, a simple request with no CORS preflight
      // (as before), and fetch follows the Apps Script redirect to script.googleusercontent.com by itself.
      const response = await fetch(endpoint, { method: 'POST', body });
      if (!response.ok) {
        setStatus('error');
        setError(`http-${response.status}`);
        return;
      }
      setStatus('sent');
    } catch {
      // Network failure or a blocked request; ContactStatusMessage shows its own fixed text, never the browser's
      setStatus('error');
      setError('network');
    }
  }, []);

  return {
    status,
    error,
    handleSubmit,
  };
}
