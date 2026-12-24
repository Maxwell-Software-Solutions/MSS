import type { ReactElement, ReactNode } from 'react';
import { BOOKING_URL } from '@/lib/booking';

interface BookingLinkProps {
  children: ReactNode;
  /** "(opens in a new tab)" in the page language, for screen readers */
  newTab: string;
  className?: string;
}

/** A button that opens the Google Calendar booking page in a new tab. Its words come from the page, so it renders on the server. */
export function BookingLink({ children, newTab, className = 'btn btn-accent' }: BookingLinkProps): ReactElement {
  return (
    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> {newTab}</span>
    </a>
  );
}
