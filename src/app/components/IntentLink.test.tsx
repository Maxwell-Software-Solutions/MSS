import { createRef, type AnchorHTMLAttributes, type ReactElement, type Ref } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import IntentLink from './IntentLink';

// next/link as a plain anchor that shows the prefetch value it was given
jest.mock('next/link', () => ({
  __esModule: true,
  default: function MockLink({
    prefetch,
    ...rest
  }: AnchorHTMLAttributes<HTMLAnchorElement> & { prefetch?: unknown; ref?: Ref<HTMLAnchorElement> }): ReactElement {
    return <a {...rest} data-prefetch={String(prefetch)} />;
  },
}));

const link = (): HTMLElement => screen.getByRole('link', { name: 'Services' });
const prefetch = (): string | null => link().getAttribute('data-prefetch');

describe('IntentLink', () => {
  it('renders with prefetching off until the visitor shows intent', () => {
    render(<IntentLink href="/services">Services</IntentLink>);
    expect(link()).toHaveAttribute('href', '/services');
    expect(prefetch()).toBe('false');
  });

  it.each([
    ['the pointer moves over it', (element: HTMLElement) => fireEvent.mouseEnter(element)],
    ['it is touched', (element: HTMLElement) => fireEvent.touchStart(element)],
    ['it gets focus', (element: HTMLElement) => fireEvent.focus(element)],
  ])('turns prefetching on (next/link default) when %s', (_intent, showIntent) => {
    render(<IntentLink href="/services">Services</IntentLink>);
    showIntent(link());
    expect(prefetch()).toBe('null');
  });

  it('turns prefetching on when reached with the keyboard', async () => {
    render(<IntentLink href="/services">Services</IntentLink>);
    await userEvent.tab();
    expect(link()).toHaveFocus();
    expect(prefetch()).toBe('null');
  });

  it.each([false, true, null, 'auto'] as const)(
    'passes an explicit prefetch={%p} on unchanged, before and after intent',
    (value) => {
      render(
        <IntentLink href="/services" prefetch={value}>
          Services
        </IntentLink>
      );
      expect(prefetch()).toBe(String(value));
      fireEvent.mouseEnter(link());
      fireEvent.touchStart(link());
      fireEvent.focus(link());
      expect(prefetch()).toBe(String(value));
    }
  );

  it("still runs the caller's own mouse, touch and focus handlers", () => {
    const onMouseEnter = jest.fn();
    const onTouchStart = jest.fn();
    const onFocus = jest.fn();
    render(
      <IntentLink href="/services" onMouseEnter={onMouseEnter} onTouchStart={onTouchStart} onFocus={onFocus}>
        Services
      </IntentLink>
    );
    fireEvent.mouseEnter(link());
    expect(onMouseEnter).toHaveBeenCalledTimes(1);
    expect(onMouseEnter).toHaveBeenCalledWith(expect.objectContaining({ type: 'mouseenter' }));
    fireEvent.touchStart(link());
    expect(onTouchStart).toHaveBeenCalledTimes(1);
    expect(onTouchStart).toHaveBeenCalledWith(expect.objectContaining({ type: 'touchstart' }));
    fireEvent.focus(link());
    expect(onFocus).toHaveBeenCalledTimes(1);
    expect(onFocus).toHaveBeenCalledWith(expect.objectContaining({ type: 'focus' }));
    expect(prefetch()).toBe('null');
  });

  it('passes a ref on to the anchor', () => {
    const ref = createRef<HTMLAnchorElement>();
    render(
      <IntentLink href="/services" ref={ref}>
        Services
      </IntentLink>
    );
    expect(ref.current).toBe(link());
  });
});
