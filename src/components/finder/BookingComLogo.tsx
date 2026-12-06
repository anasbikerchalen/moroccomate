import React from 'react';
import { cn } from '../../utils/cn';

interface BookingComIconProps {
  className?: string;
  withBorder?: boolean;
  rounded?: 'md' | 'full';
}

/**
 * Crisp high-DPI vector emblem for Booking.com ("B." in Booking Navy #003580 + Aqua #009FE3 dot).
 * Renders reliably at any pixel density without external image dependencies.
 */
export const BookingComIcon: React.FC<BookingComIconProps> = ({
  className = 'w-6 h-6',
  withBorder = false,
  rounded = 'md',
}) => {
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center bg-[#003580] shrink-0 select-none',
        rounded === 'full' ? 'rounded-full' : 'rounded-lg',
        withBorder ? 'ring-1 ring-white/40 shadow-2xs' : 'shadow-2xs',
        className
      )}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[72%] h-[72%]"
      >
        <path
          d="M6.2 5.2H13.5C17.2 5.2 19.6 7.05 19.6 10.1C19.6 12.1 18.45 13.5 16.65 14.15C18.85 14.75 20.3 16.4 20.3 18.85C20.3 22.15 17.65 24.1 13.7 24.1H6.2V5.2ZM10.05 12.65H13.15C14.85 12.65 15.85 11.85 15.85 10.45C15.85 9.05 14.85 8.3 13.15 8.3H10.05V12.65ZM10.05 20.95H13.5C15.4 20.95 16.45 20.1 16.45 18.55C16.45 17 15.4 16.15 13.5 16.15H10.05V20.95Z"
          fill="#FFFFFF"
        />
        <circle cx="22.85" cy="22.15" r="2.15" fill="#009FE3" />
      </svg>
    </span>
  );
};

interface BookingComWordmarkProps {
  className?: string;
  size?: 'sm' | 'md';
}

/**
 * Clean vector brand badge displaying the Booking.com wordmark in official colors.
 */
export const BookingComWordmark: React.FC<BookingComWordmarkProps> = ({
  className,
  size = 'sm',
}) => {
  return (
    <span
      dir="ltr"
      className={cn(
        'inline-flex items-center rounded-md bg-white border border-[#D4E2F4] px-2 py-0.5 font-sans font-extrabold tracking-tight shadow-2xs select-none shrink-0',
        size === 'md' ? 'text-xs' : 'text-[11px]',
        className
      )}
    >
      <span className="text-[#003580]">Booking</span>
      <span className="text-[#006CE4]">.com</span>
    </span>
  );
};
