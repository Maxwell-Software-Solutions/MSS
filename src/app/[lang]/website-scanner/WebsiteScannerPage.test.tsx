import userEvent from '@testing-library/user-event';
import { renderWithProviders as render, screen, waitFor, within } from '@/test/test-utils';
import WebsiteScannerPage from './WebsiteScannerPage';

interface MockResponse {
  ok: boolean;
  status: number;
  json: () => Promise<unknown>;
}

const jsonResponse = (status: number, body: unknown): MockResponse => ({
  ok: status >= 200 && status < 300,
  status,
  json: async () => body,
});

// An HTML error page from a proxy or the platform: json() fails with a parser error
const htmlResponse = (status: number): MockResponse => ({
  ok: false,
  status,
  json: async () => {
    throw new SyntaxError("Unexpected token '<', \"<html><bod\"... is not valid JSON");
  },
});

// ssl plus 3 of 6 headers: 40 + 30 = 70
const SERVER_RESULT = {
  ssl: true,
  headers: {
    'content-security-policy': true,
    'x-frame-options': false,
    'x-content-type-options': true,
    'strict-transport-security': true,
    'referrer-policy': false,
    'permissions-policy': false,
  },
  tech: [{ name: 'Next.js', confidence: 'high' }],
  metaGenerator: null,
  statusCode: 200,
};

const PSI_RESULT = {
  lighthouseResult: {
    categories: { performance: { score: 0.9 }, accessibility: { score: 0.8 }, seo: { score: 1 } },
    audits: {
      'largest-contentful-paint': { numericValue: 1800 },
      'total-blocking-time': { numericValue: 120 },
      'cumulative-layout-shift': { numericValue: 0.02 },
      'first-contentful-paint': { numericValue: 900 },
    },
  },
};

const GENERIC = 'The scan could not be completed. Please check the address and try again.';

describe('WebsiteScannerPage', () => {
  const originalFetch = global.fetch;
  let fetchMock: jest.Mock;

  beforeEach(() => {
    fetchMock = jest.fn();
    global.fetch = fetchMock as unknown as typeof fetch;
  });

  afterEach(() => {
    global.fetch = originalFetch;
  });

  async function scan(address = 'example.com'): Promise<void> {
    const user = userEvent.setup();
    render(<WebsiteScannerPage />);
    await user.type(screen.getByRole('textbox', { name: 'Enter website URL to scan' }), address);
    await user.click(screen.getByRole('button', { name: 'Scan Website' }));
  }

  it('shows a generic message, not a parser error, when the scan API answers with an HTML error page', async () => {
    fetchMock.mockResolvedValueOnce(htmlResponse(502));
    await scan();
    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(GENERIC);
    expect(alert).not.toHaveTextContent(/Unexpected token|JSON/);
  });

  it("shows the scan API's own message for a refused address", async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse(400, { error: 'This address cannot be scanned' }));
    await scan('localhost');
    expect(await screen.findByRole('alert')).toHaveTextContent('This address cannot be scanned');
  });

  it('shows the generic message, not the browser text, when the request fails', async () => {
    fetchMock.mockRejectedValueOnce(new TypeError('Failed to fetch'));
    await scan();
    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(GENERIC);
    expect(alert).not.toHaveTextContent('Failed to fetch');
  });

  it('marks PageSpeed scores unavailable and leaves them out of the overall score when PageSpeed fails', async () => {
    fetchMock
      .mockResolvedValueOnce(jsonResponse(200, SERVER_RESULT))
      .mockResolvedValueOnce(jsonResponse(429, { error: { code: 429, status: 'RESOURCE_EXHAUSTED' } }));
    await scan();

    expect(await screen.findByText(/overall score uses only the checks that ran/)).toBeInTheDocument();
    // performance, SEO and accessibility in the summary row and again in their cards
    expect(screen.getAllByText('Unavailable')).toHaveLength(6);
    // the overall ring equals the security score alone, never a mean with zeros (70 * 0.2 = 14)
    expect(screen.getAllByText('70').length).toBeGreaterThanOrEqual(3);
    expect(screen.queryByText('14')).not.toBeInTheDocument();
    expect(screen.queryByText('0')).not.toBeInTheDocument();
    expect(screen.getAllByText(/Google PageSpeed Insights returned no result for this check/)).toHaveLength(3);
    expect(screen.queryByText('LCP (Largest Contentful Paint)')).not.toBeInTheDocument();
    expect(fetchMock).toHaveBeenNthCalledWith(1, '/api/scan', expect.objectContaining({ method: 'POST' }));
    expect(String(fetchMock.mock.calls[1]?.[0])).toMatch(/^https:\/\/www\.googleapis\.com\/pagespeedonline\/v5\/runPagespeed\?url=https%3A%2F%2Fexample\.com/);
  });

  it('weights all four scores when PageSpeed answers', async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse(200, SERVER_RESULT)).mockResolvedValueOnce(jsonResponse(200, PSI_RESULT));
    await scan();

    await waitFor(() => expect(screen.getByText('LCP (Largest Contentful Paint)')).toBeInTheDocument());
    // 90 * 0.3 + 100 * 0.25 + 80 * 0.25 + 70 * 0.2 = 86
    expect(screen.getByText('86')).toBeInTheDocument();
    expect(screen.queryByText('Unavailable')).not.toBeInTheDocument();
    expect(screen.queryByText(/overall score uses only the checks that ran/)).not.toBeInTheDocument();
    const lcp = screen.getByText('LCP (Largest Contentful Paint)').parentElement as HTMLElement;
    expect(within(lcp).getByText('1.8 s')).toBeInTheDocument();
  });
});
