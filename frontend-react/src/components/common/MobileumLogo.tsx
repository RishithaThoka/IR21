import React from 'react';

interface MobileumLogoProps {
  className?: string;
  size?: number;
}

export const MobileumLogo: React.FC<MobileumLogoProps> = ({ className = 'w-6 h-6', size }) => {
  const style = size ? { width: size, height: size } : undefined;

  return (
    <svg
      viewBox="0 0 152 152"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-label="Mobileum Logo"
    >
      <defs>
        <linearGradient id="mobileum-v-fade" x1="15.94" y1="1.89" x2="15.94" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="40%" stopColor="#3B82F6" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.25" />
        </linearGradient>
        <linearGradient id="mobileum-diag-cyan" x1="72" y1="86" x2="145" y2="6" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1D4ED8" />
          <stop offset="30%" stopColor="#2563EB" />
          <stop offset="65%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
      </defs>

      {/* Top Middle Dot (Soft Lavender-Blue) */}
      <circle cx="73" cy="18" r="15.5" fill="#818CF8" fillOpacity="0.85" />

      {/* Center-Right Dot (Vibrant Blue) */}
      <circle cx="130" cy="75" r="15.5" fill="#2563EB" />

      {/* Bottom-Left Dot (Soft Lavender-Blue) */}
      <circle cx="16" cy="131" r="15.5" fill="#818CF8" fillOpacity="0.75" />

      {/* Bottom-Middle Dot (Vibrant Blue) */}
      <circle cx="73" cy="131" r="15.5" fill="#1D4ED8" />

      {/* Bottom-Right Dot (Vibrant Blue) */}
      <circle cx="130" cy="131" r="15.5" fill="#1D4ED8" />

      {/* Left Diagonal Stroke (Descending '\') */}
      <path
        d="M26.8 6.47L83.7 63.37C89.75 69.42 89.75 79.32 83.7 85.37C77.65 91.42 67.75 91.42 61.7 85.37L4.8 28.47C-1.25 22.42-1.25 12.52 4.8 6.47C10.85 0.42 20.75 0.42 26.8 6.47Z"
        fill="#1D4ED8"
      />

      {/* Left Vertical Pill with Gradient Fade */}
      <path
        d="M15.94 1.89C7.38 1.89 0.38 8.89 0.38 17.45V74.43C0.38 82.99 7.38 89.99 15.94 89.99C24.49 89.99 31.49 82.99 31.49 74.43V17.45C31.49 8.89 24.49 1.89 15.94 1.89Z"
        fill="url(#mobileum-v-fade)"
      />

      {/* Right Diagonal Stroke (Ascending '/') with Blue to Cyan Gradient */}
      <path
        d="M140.61 6.47C146.66 12.52 146.66 22.42 140.61 28.47L83.71 85.37C77.66 91.42 67.76 91.42 61.71 85.37C55.66 79.32 55.66 69.42 61.71 63.37L118.61 6.47C124.66 0.42 134.56 0.42 140.61 6.47Z"
        fill="url(#mobileum-diag-cyan)"
      />
    </svg>
  );
};
