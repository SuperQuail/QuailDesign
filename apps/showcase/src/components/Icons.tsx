import type { ReactNode, SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

function StrokeIcon({ children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      {children}
    </svg>
  );
}

export function IconSpark(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M8.9 1.4 3.7 8.7h3.8l-.8 5.9 5.6-7.7H8.5l.4-5.5Z" />
    </StrokeIcon>
  );
}

export function IconArrowRight(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M2.2 8h11.2M9.2 3.8 13.4 8l-4.2 4.2" />
    </StrokeIcon>
  );
}

export function IconTarget(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <circle cx="8" cy="8" r="4.6" />
      <path d="M8 .9v3M8 12.1v3M.9 8h3M12.1 8h3" />
      <circle cx="8" cy="8" r=".8" fill="currentColor" stroke="none" />
    </StrokeIcon>
  );
}

export function IconShield(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M8 1.4 13 3.2v4.2c0 3.2-2 5.6-5 7.2-3-1.6-5-4-5-7.2V3.2L8 1.4Z" />
      <path d="m5.8 8 1.5 1.5 2.9-3" />
    </StrokeIcon>
  );
}

export function IconLock(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <rect x="3.1" y="7" width="9.8" height="6.7" />
      <path d="M5.3 7V5a2.7 2.7 0 0 1 5.4 0v2" />
      <path d="M8 9.7v1.5" />
    </StrokeIcon>
  );
}

export function IconSignal(props: IconProps) {
  return (
    <StrokeIcon {...props}>
      <path d="M2.2 12.8V9.2M5.8 12.8V6.5M9.4 12.8V3.8M13 12.8V1.8" />
    </StrokeIcon>
  );
}

export function IconDiamond(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="1em" height="1em" aria-hidden="true" {...props}>
      <path d="M8 1.4 14.6 8 8 14.6 1.4 8 8 1.4Z" fill="currentColor" />
    </svg>
  );
}

export function BrandMark({ size = 32 }: { size?: number }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true" className="brand-mark">
      <path d="M20 2.4 37.6 20 20 37.6 2.4 20 20 2.4Z" fill="none" stroke="currentColor" strokeOpacity=".28" strokeWidth="1" />
      <path d="M20 7.5 32.5 20 20 32.5 7.5 20 20 7.5Z" fill="none" stroke="var(--neo-accent)" strokeWidth="1.1" />
      <path d="M14 25V15l12 10V15" fill="none" stroke="var(--neo-accent)" strokeWidth="2.1" strokeLinejoin="miter" strokeLinecap="square" />
      <path d="M20 2.4 22 5h-4l2-2.6Z" fill="var(--neo-accent)" />
    </svg>
  );
}
