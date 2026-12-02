import type { CSSProperties } from 'react';

interface IconProps {
  size?: number;
  color?: string;
  className?: string;
  style?: CSSProperties;
}

export function FoodIcon({ size = 15, color = '#dfc183', className, style }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M12 21V5" />
      <path d="M12 16c-4 0-6-2-6-5 4 0 6 2 6 5z" />
      <path d="M12 12c4 0 6-2 6-5-4 0-6 2-6 5z" />
      <path d="M12 8c-3 0-5-1.5-5-4 3 0 5 1.5 5 4z" />
    </svg>
  );
}

export function WoodIcon({ size = 15, color = '#dfc183', className, style }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <rect x="3" y="8" width="18" height="8" rx="1.5" />
      <circle cx="7" cy="12" r="1.5" />
      <path d="M11 10.5h7M11 13.5h5" />
    </svg>
  );
}

export function GoldIcon({ size = 15, color = '#dfc183', className, style }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  );
}

export function StoneIcon({ size = 15, color = '#8993a3', className, style }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinejoin="miter"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <polygon points="6,19 4,11 10,5 18,7 20,16 14,19" />
    </svg>
  );
}

export function ResizeGripIcon({ size = 12, color = '#c9a45c' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="none"
      stroke={color}
      strokeWidth="1.4"
      aria-hidden="true"
    >
      <path d="M11 2.5L2.5 11M11 6.5L6.5 11" />
    </svg>
  );
}
