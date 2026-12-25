import type { FormEvent } from 'react';
import { act, renderHook } from '@testing-library/react';

import { CONTACT_FORM_HONEYPOT_FIELD } from './contact.constants';
import { useContactForm } from './useContactForm';

const ENDPOINT = 'https://script.google.com/macros/s/TEST/exec';

function submitEvent(fields: Record<'name' | 'email' | 'message', string> & { honeypot?: string }): FormEvent<HTMLFormElement> {
  const form = document.createElement('form');
  const values: [string, string][] = [
    ['name', fields.name],
    ['email', fields.email],
    ['message', fields.message],
    [CONTACT_FORM_HONEYPOT_FIELD, fields.honeypot ?? ''],
  ];
  for (const [name, value] of values) {
    const input = document.createElement('input');
    input.name = name;
    input.value = value;
    form.appendChild(input);
  }
  return { preventDefault: jest.fn(), currentTarget: form } as unknown as FormEvent<HTMLFormElement>;
}

const fields = { name: 'Test Person', email: 'test@example.com', message: 'Hello' };

// process.env turns undefined into the string "undefined", so a missing value is deleted instead
function restoreEnv(name: 'NEXT_PUBLIC_APPS_SCRIPT_URL' | 'NEXT_PUBLIC_SHARED_TOKEN', value: string | undefined): void {
  if (value === undefined) delete process.env[name];
  else process.env[name] = value;
}

describe('useContactForm', () => {
  const originalFetch = global.fetch;
  const originalUrl = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL;
  const originalToken = process.env.NEXT_PUBLIC_SHARED_TOKEN;
  let fetchMock: jest.Mock;

  beforeEach(() => {
    fetchMock = jest.fn();
    global.fetch = fetchMock as unknown as typeof fetch;
    process.env.NEXT_PUBLIC_APPS_SCRIPT_URL = ENDPOINT;
    process.env.NEXT_PUBLIC_SHARED_TOKEN = 'token-123';
  });

  afterEach(() => {
    global.fetch = originalFetch;
    restoreEnv('NEXT_PUBLIC_APPS_SCRIPT_URL', originalUrl);
    restoreEnv('NEXT_PUBLIC_SHARED_TOKEN', originalToken);
  });

  it('posts the form as a urlencoded body with fetch and reports sent on a 2xx answer', async () => {
    fetchMock.mockResolvedValue({ ok: true, status: 200 });
    const { result } = renderHook(() => useContactForm());
    const event = submitEvent(fields);

    await act(async () => {
      await result.current.handleSubmit(event);
    });

    expect(event.preventDefault).toHaveBeenCalled();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe(ENDPOINT);
    expect(init.method).toBe('POST');
    // URLSearchParams keeps it a simple CORS request (application/x-www-form-urlencoded, no preflight)
    expect(init.body).toBeInstanceOf(URLSearchParams);
    expect(init.headers).toBeUndefined();
    const body = init.body as URLSearchParams;
    expect(Object.fromEntries(body.entries())).toEqual({
      token: 'token-123',
      name: 'Test Person',
      email: 'test@example.com',
      message: 'Hello',
    });
    expect(result.current.status).toBe('sent');
    expect(result.current.error).toBe('');
  });

  it('keeps an HTML error page out of the error value', async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 500, text: async () => '<html><body>Internal error</body></html>' });
    const { result } = renderHook(() => useContactForm());

    await act(async () => {
      await result.current.handleSubmit(submitEvent(fields));
    });

    expect(result.current.status).toBe('error');
    expect(result.current.error).toBe('http-500');
  });

  it('turns a network failure into a code, not the browser message', async () => {
    fetchMock.mockRejectedValue(new TypeError('Failed to fetch'));
    const { result } = renderHook(() => useContactForm());

    await act(async () => {
      await result.current.handleSubmit(submitEvent(fields));
    });

    expect(result.current.status).toBe('error');
    expect(result.current.error).toBe('network');
  });

  it('answers a filled honeypot with sent and sends nothing', async () => {
    const { result } = renderHook(() => useContactForm());

    await act(async () => {
      await result.current.handleSubmit(submitEvent({ ...fields, honeypot: 'Spam Ltd' }));
    });

    expect(fetchMock).not.toHaveBeenCalled();
    expect(result.current.status).toBe('sent');
  });

  it('reports an error without a request when the endpoint is not configured', async () => {
    delete process.env.NEXT_PUBLIC_APPS_SCRIPT_URL;
    const { result } = renderHook(() => useContactForm());

    await act(async () => {
      await result.current.handleSubmit(submitEvent(fields));
    });

    expect(fetchMock).not.toHaveBeenCalled();
    expect(result.current.status).toBe('error');
    expect(result.current.error).toBe('not-configured');
  });
});
