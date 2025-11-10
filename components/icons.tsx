
import React from 'react';

interface IconProps {
  className?: string;
}

export const GrainsIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 48c0-13.25 10.75-24 24-24" />
    <path d="M48 48c0-13.25-10.75-24-24-24" />
    <path d="M32 24V12" />
    <path d="M22 18l-4-4" />
    <path d="M42 18l4-4" />
    <path d="M12 52h40" />
  </svg>
);

export const CapitalIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 52h40" />
    <path d="M16 44V28h8v16" />
    <path d="M28 44V20h8v24" />
    <path d="M40 44V12h8v32" />
  </svg>
);

export const IndirectosIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="32" cy="24" r="8" />
    <path d="M32 16V12" />
    <path d="M32 32v-4" />
    <path d="M24 24h-4" />
    <path d="M40 24h4" />
    <path d="m27.51 18.49-2.83-2.83" />
    <path d="m36.49 30.49 2.83 2.83" />
    <path d="m27.51 29.51-2.83 2.83" />
    <path d="m36.49 17.51 2.83-2.83" />
    <circle cx="44" cy="44" r="6" />
    <path d="M44 38v-2" />
    <path d="M44 50v2" />
    <path d="M38 44h-2" />
    <path d="M50 44h2" />
    <path d="m40.24 40.24-1.41-1.41" />
    <path d="m47.76 47.76 1.41 1.41" />
    <path d="m40.24 47.76-1.41 1.41" />
    <path d="m47.76 40.24 1.41-1.41" />
    <path d="M35.17 30.83 24 42" />
  </svg>
);

export const UfyoIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="32" cy="32" r="20" />
    <path d="M12 32h40" />
    <ellipse cx="32" cy="32" rx="10" ry="20" />
  </svg>
);

export const AiIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M32 44c-7.73 0-14-6.27-14-14a14 14 0 0 1 28 0c0 7.73-6.27 14-14 14z" />
    <path d="M32 44v8" />
    <path d="M24 52h16" />
    <path d="M32 20v-8" />
    <path d="M22.5 14.5l-3-3" />
    <path d="M41.5 14.5l3-3" />
    <path d="M28 26v8h8v-8h-8z" />
    <path d="M28 26h-4" />
    <path d="M36 26h4" />
    <path d="M28 34h-4" />
    <path d="M36 34h4" />
    <path d="M32 34v4" />
  </svg>
);

export const CompensationIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="22" cy="20" r="6" />
    <path d="M32 38H12c0-5.52 4.48-10 10-10" />
    <circle cx="44" cy="38" r="10" />
    <path d="M44 32v12" />
    <path d="M48 35h-8" />
    <path d="M48 41h-8" />
  </svg>
);

export const LocationMarkerIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M32 12c-8.84 0-16 7.16-16 16 0 12 16 24 16 24s16-12 16-24c0-8.84-7.16-16-16-16z" />
    <circle cx="32" cy="28" r="6" />
  </svg>
);

export const AirplaneIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M52 12 12 32l20 4 4 20 20-40z" />
    <path d="M32 36 52 12" />
  </svg>
);

export const StarsIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M32 4 38.6 17.2 53 19.4 42.5 29.5 45 44 32 37 19 44 21.5 29.5 11 19.4 25.4 17.2 Z" />
    <path d="M12 44 15.3 50.6 22 53 16.5 58.5 19 63 12 60 5 63 7.5 58.5 2 53 8.7 50.6 Z" />
  </svg>
);

export const BarChartIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 52h40" />
    <path d="M18 52V36" />
    <path d="M32 52V20" />
    <path d="M46 52V28" />
  </svg>
);

export const KeychainEfficiencyIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <defs>
      <linearGradient id="keychainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#c084fc', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#818cf8', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    {/* Efficiency Icon inside the ring */}
    <g stroke="url(#keychainGradient)">
      <circle cx="32" cy="32" r="6" />
      <path d="M32 20v6" />
      <path d="M32 38v6" />
      <path d="m25.88 25.88-4.24-4.24" />
      <path d="m42.36 42.36-4.24-4.24" />
      <path d="M20 32h6" />
      <path d="M38 32h6" />
      <path d="m25.88 38.12-4.24 4.24" />
      <path d="m42.36 21.64-4.24 4.24" />
    </g>
    {/* Keychain Ring */}
    <circle cx="32" cy="32" r="22" stroke="currentColor" />
    {/* Keys */}
    <g transform="rotate(45 32 32) translate(0, -22)">
        <path d="M0 0 V-8" />
        <circle cx="0" cy="-12" r="4" />
        <path d="M0 -16 v-4" />
        <path d="M-2 -20h4" />
    </g>
    <g transform="rotate(-30 32 32) translate(0, 22) rotate(180)">
        <path d="M0 0 V-6" />
        <circle cx="0" cy="-9" r="3" />
        <path d="M0 -12 v-3" />
        <path d="M-1.5 -15h3" />
    </g>
  </svg>
);

export const DocumentCheckIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M44 20H20a4 4 0 0 0-4 4v28a4 4 0 0 0 4 4h24a4 4 0 0 0 4-4V24l-8-8z" />
    <path d="M36 20v8h8" />
    <path d="M26 40l6 6 10-10" />
  </svg>
);

export const GroupIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="24" cy="20" r="6" />
    <path d="M34 38H14c0-5.52 4.48-10 10-10" />
    <circle cx="44" cy="26" r="6" />
    <path d="M54 44H34c0-5.52 4.48-10 10-10" />
  </svg>
);

export const ArrowDownIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="5" x2="12" y2="19"></line>
        <polyline points="19 12 12 19 5 12"></polyline>
    </svg>
);

export const GearIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M32 4v8" />
        <path d="M32 52v8" />
        <path d="M54.56 18.29l-6.93 4" />
        <path d="M16.37 41.71l-6.93 4" />
        <path d="M54.56 45.71l-6.93-4" />
        <path d="M16.37 22.29l-6.93-4" />
        <path d="M9.44 18.29l6.93 4" />
        <path d="M47.63 41.71l6.93 4" />
        <path d="M9.44 45.71l6.93-4" />
        <path d="M47.63 22.29l6.93-4" />
        <circle cx="32" cy="32" r="12" />
    </svg>
);