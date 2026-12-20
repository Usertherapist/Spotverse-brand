import React, { useId } from 'react';

export const SPOTVERSE_SQUIRCLE_PATH =
  'M 0.00 250.00 C 0.00 140.09 0.00 85.13 30.50 48.25 C 35.84 41.79 41.79 35.84 48.25 30.50 C 85.13 0.00 140.09 0.00 250.00 0.00 L 250.00 0.00 C 359.91 0.00 414.87 0.00 451.75 30.50 C 458.21 35.84 464.16 41.79 469.50 48.25 C 500.00 85.13 500.00 140.09 500.00 250.00 L 500.00 250.00 C 500.00 359.91 500.00 414.87 469.50 451.75 C 464.16 458.21 458.21 464.16 451.75 469.50 C 414.87 500.00 359.91 500.00 250.00 500.00 L 250.00 500.00 C 140.09 500.00 85.13 500.00 48.25 469.50 C 41.79 464.16 35.84 458.21 30.50 451.75 C 0.00 414.87 0.00 359.91 0.00 250.00 L 0.00 250.00 Z';

export const SPOTVERSE_MARK_PATH =
  'M 117.95 339.66 C 121.64 343.33 127.36 343.34 131.07 339.68 C 156.72 314.33 248.82 216.87 249.00 123.79 C 248.89 79.70 213.11 44.00 169.00 44.00 C 131.81 44.00 100.54 69.38 91.58 103.77 C 90.74 106.99 93.27 110.00 96.59 110.00 L 96.59 110.00 C 100.74 110.00 103.31 114.52 101.19 118.08 L 87.02 141.89 C 84.30 146.45 77.70 146.45 74.98 141.89 L 61.46 119.18 C 59.05 115.13 61.97 110.00 66.68 110.00 L 66.68 110.00 C 69.72 110.00 72.28 107.74 72.83 104.75 C 80.51 62.65 111.74 28.77 152.37 17.24 C 159.39 15.25 160.83 5.12 153.73 3.42 C 144.36 1.19 134.57 0.00 124.50 0.00 C 55.74 0.00 0.00 55.30 0.00 123.51 C 0.00 125.57 0.05 127.63 0.14 129.69 C 2.56 171.69 37.39 205.00 80.00 205.00 C 117.40 205.00 148.81 179.33 157.57 144.65 C 158.44 141.20 155.72 138.00 152.16 138.00 L 152.16 138.00 C 147.68 138.00 144.90 133.12 147.19 129.27 L 160.98 106.11 C 163.70 101.55 170.30 101.55 173.02 106.11 L 186.99 129.59 C 189.20 133.30 186.53 138.00 182.21 138.00 L 182.21 138.00 C 179.39 138.00 177.02 140.12 176.58 142.91 C 168.00 196.25 121.76 237.00 66.00 237.00 C 61.02 237.00 56.12 236.68 51.31 236.05 C 45.05 235.22 39.89 242.04 43.27 247.38 C 70.93 291.07 104.12 325.92 117.95 339.66 Z';

interface SpotverseIconProps {
  variant?: 'orange' | 'gradient' | 'dark' | 'white';
  size?: number;
  className?: string;
}

export const SpotverseAppIcon: React.FC<SpotverseIconProps> = ({
  variant = 'gradient',
  size = 64,
  className = '',
}) => {
  const uid = useId();
  const gradId = `sv-grad-${uid}`;

  const bgFill =
    variant === 'gradient'
      ? `url(#${gradId})`
      : variant === 'orange'
      ? '#FF5E3A'
      : variant === 'dark'
      ? '#1F161A'
      : '#FFFFFF';

  const markFill = variant === 'white' ? '#FF5E3A' : '#FFFFFF';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 500 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Spotverse App Icon"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF7A18" />
          <stop offset="50%" stopColor="#FF3D54" />
          <stop offset="100%" stopColor="#D61F69" />
        </linearGradient>
      </defs>
      <path d={SPOTVERSE_SQUIRCLE_PATH} fill={bgFill} />
      <g transform="translate(126, 78)">
        <path d={SPOTVERSE_MARK_PATH} fill={markFill} fillRule="evenodd" />
      </g>
    </svg>
  );
};

interface SpotverseMarkProps {
  variant?: 'orange' | 'gradient' | 'dark' | 'white';
  size?: number;
  className?: string;
}

export const SpotverseMark: React.FC<SpotverseMarkProps> = ({
  variant = 'orange',
  size = 48,
  className = '',
}) => {
  const uid = useId();
  const gradId = `sv-mark-grad-${uid}`;

  const fill =
    variant === 'gradient'
      ? `url(#${gradId})`
      : variant === 'orange'
      ? '#FF5E3A'
      : variant === 'dark'
      ? '#2D1B22'
      : '#FFFFFF';

  return (
    <svg
      width={Math.round((size * 249) / 344)}
      height={size}
      viewBox="0 0 249 344"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Spotverse Logo Mark"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF7A18" />
          <stop offset="50%" stopColor="#FF3D54" />
          <stop offset="100%" stopColor="#D61F69" />
        </linearGradient>
      </defs>
      <path d={SPOTVERSE_MARK_PATH} fill={fill} fillRule="evenodd" />
    </svg>
  );
};

export function buildSpotverseSvgDownload(variant: 'orange' | 'gradient'): string {
  const fill = variant === 'gradient' ? 'url(#sv-dl-grad)' : '#FF5E3A';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" fill="none">
  <defs>
    <linearGradient id="sv-dl-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FF7A18"/>
      <stop offset="50%" stop-color="#FF3D54"/>
      <stop offset="100%" stop-color="#D61F69"/>
    </linearGradient>
  </defs>
  <path d="${SPOTVERSE_SQUIRCLE_PATH}" fill="${fill}"/>
  <g transform="translate(126, 78)">
    <path d="${SPOTVERSE_MARK_PATH}" fill="#FFFFFF" fill-rule="evenodd"/>
  </g>
</svg>`;
}
