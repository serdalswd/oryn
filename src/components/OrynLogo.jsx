import React from 'react';

const OrynLogo = ({ size = 86, variant = 'dark' }) => {
  if (variant === 'dark') {
    return (
      <svg width={size} height={size} viewBox="0 0 86 86" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="r1" x1="8" y1="78" x2="43" y2="43" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C4532A" stopOpacity="0"/>
            <stop offset="40%" stopColor="#C4532A" stopOpacity="0.9"/>
            <stop offset="100%" stopColor="#E8845A"/>
          </linearGradient>
          <linearGradient id="r2" x1="78" y1="8" x2="43" y2="43" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F2EFE9" stopOpacity="0"/>
            <stop offset="40%" stopColor="#F2EFE9" stopOpacity="0.7"/>
            <stop offset="100%" stopColor="#F2EFE9" stopOpacity="0.95"/>
          </linearGradient>
          <filter id="cglow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="3.5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="sglow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="6" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <path d="M 6 80 C 10 62, 18 52, 30 46 C 36 43, 40 42, 43 43" stroke="url(#r1)" strokeWidth="7" strokeLinecap="round" fill="none"/>
        <path d="M 6 80 C 10 62, 18 52, 30 46 C 36 43, 40 42, 43 43" stroke="#C4532A" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.3"/>
        <path d="M 80 6 C 74 16, 64 24, 56 32 C 50 38, 46 41, 43 43" stroke="url(#r2)" strokeWidth="5.5" strokeLinecap="round" fill="none"/>
        <path d="M 43 43 C 46 48, 54 58, 62 72" stroke="#E8845A" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.55"/>
        <circle cx="43" cy="43" r="9" fill="#C4532A" opacity="0.15" filter="url(#sglow)"/>
        <circle cx="43" cy="43" r="4.2" fill="#E8845A" filter="url(#cglow)"/>
        <circle cx="43" cy="43" r="7.5" stroke="#E8845A" strokeWidth="0.9" fill="none" opacity="0.35"/>
      </svg>
    );
  }

  // Light Navbar Logo (small size normally)
  return (
    <svg width={size} height={size} viewBox="0 0 86 86" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="vl1" x1="8" y1="78" x2="43" y2="43" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C4532A" stopOpacity="0"/>
          <stop offset="100%" stopColor="#C4532A"/>
        </linearGradient>
        <linearGradient id="vl2" x1="78" y1="8" x2="43" y2="43" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1A1814" stopOpacity="0"/>
          <stop offset="100%" stopColor="#1A1814" stopOpacity="0.6"/>
        </linearGradient>
      </defs>
      <path d="M 6 80 C 10 62, 18 52, 30 46 C 36 43, 40 42, 43 43" stroke="url(#vl1)" strokeWidth="7" strokeLinecap="round" fill="none"/>
      <path d="M 80 6 C 74 16, 64 24, 56 32 C 50 38, 46 41, 43 43" stroke="url(#vl2)" strokeWidth="5.5" strokeLinecap="round" fill="none"/>
      <path d="M 43 43 C 46 48, 54 58, 62 72" stroke="#C4532A" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.5"/>
      <circle cx="43" cy="43" r="4.2" fill="#C4532A"/>
      <circle cx="43" cy="43" r="7.5" stroke="#C4532A" strokeWidth="0.9" fill="none" opacity="0.3"/>
    </svg>
  );
};

export default OrynLogo;
