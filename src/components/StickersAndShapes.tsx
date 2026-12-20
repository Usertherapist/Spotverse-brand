import React from 'react';

/* -------------------------------------------------------------------------- */
/* 4.1 Tactile Badges & Stickers (Scalloped, Starburst, Serrated, Pill, etc.) */
/* -------------------------------------------------------------------------- */

export type StickerType = 'LOVE' | 'BFF' | 'Good Vibes' | 'NEW!' | 'Dreams Shine' | 'I LOVE';

interface TactileStickerProps {
  type: StickerType;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const TactileSticker: React.FC<TactileStickerProps> = ({
  type,
  className = '',
  size = 'md',
}) => {
  const scale = size === 'sm' ? 'scale-[0.82]' : size === 'lg' ? 'scale-110' : 'scale-100';

  if (type === 'LOVE') {
    // Scalloped Circle Badge
    return (
      <div className={`inline-flex items-center justify-center select-none ${scale} ${className}`}>
        <svg width="88" height="88" viewBox="0 0 100 100" className="drop-shadow-[3px_4px_0_#2D1B22]">
          <path
            d="M50 4 C56 4 59 10 64 11 C70 12 75 9 80 14 C85 19 82 24 84 30 C86 35 93 37 94 44 C95 50 90 55 90 61 C90 67 94 72 90 78 C86 84 80 82 75 86 C70 90 68 96 61 96 C55 96 51 91 45 92 C39 93 34 97 28 93 C22 89 24 83 19 78 C14 73 8 72 7 65 C6 59 11 54 10 48 C9 42 5 37 8 31 C11 25 17 26 22 21 C27 16 28 9 35 8 C41 7 44 4 50 4 Z"
            fill="#FF5E3A"
            stroke="#2D1B22"
            strokeWidth="3"
          />
          <text
            x="50"
            y="55"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="18"
            fontWeight="900"
            fontFamily="Nunito, sans-serif"
            letterSpacing="0.06em"
          >
            LOVE
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'NEW!') {
    // Starburst Badge
    return (
      <div className={`inline-flex items-center justify-center select-none ${scale} ${className}`}>
        <svg width="88" height="88" viewBox="0 0 100 100" className="drop-shadow-[3px_4px_0_#2D1B22]">
          <polygon
            points="50,4 61,21 81,14 78,34 96,44 82,59 90,78 70,79 62,96 47,83 31,94 27,75 8,72 19,55 6,39 26,33 25,13 43,22"
            fill="#FF7A18"
            stroke="#2D1B22"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <text
            x="50"
            y="55"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="17"
            fontWeight="900"
            fontFamily="Nunito, sans-serif"
            transform="rotate(-8 50 50)"
          >
            NEW!
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'Good Vibes') {
    // Serrated / Ticket Pill Badge
    return (
      <div
        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFF1ED] text-[#2D1B22] border-2 border-[#2D1B22] shadow-sticker font-en font-extrabold text-xs tracking-wide select-none ${scale} ${className}`}
      >
        <span className="inline-block w-2 h-2 rounded-full bg-[#FF5E3A]" />
        <span>Good Vibes</span>
      </div>
    );
  }

  if (type === 'BFF') {
    // Rounded Pill Badge in Luxe Rose
    return (
      <div
        className={`inline-flex items-center justify-center px-5 py-2 rounded-full bg-[#D61F69] text-white border-2 border-[#2D1B22] shadow-sticker font-en font-black text-sm tracking-widest select-none ${scale} ${className}`}
      >
        BFF
      </div>
    );
  }

  if (type === 'I LOVE') {
    // Speech Bubble Sticker
    return (
      <div className={`inline-flex items-center justify-center select-none ${scale} ${className}`}>
        <svg width="112" height="70" viewBox="0 0 120 76" className="drop-shadow-[3px_4px_0_#2D1B22]">
          <path
            d="M22 10 H98 C108 10 114 16 114 26 V42 C114 52 108 58 98 58 H48 L30 70 L34 58 H22 C12 58 6 52 6 42 V26 C6 16 12 10 22 10 Z"
            fill="#FFFFFF"
            stroke="#2D1B22"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <text
            x="60"
            y="40"
            textAnchor="middle"
            fill="#FF3D54"
            fontSize="16"
            fontWeight="900"
            fontFamily="Nunito, sans-serif"
            letterSpacing="0.04em"
          >
            I ♥ LOVE
          </text>
        </svg>
      </div>
    );
  }

  // Hexagon "Dreams Shine"
  return (
    <div className={`inline-flex items-center justify-center select-none ${scale} ${className}`}>
      <svg width="108" height="84" viewBox="0 0 120 92" className="drop-shadow-[3px_4px_0_#2D1B22]">
        <polygon
          points="30,6 90,6 114,46 90,86 30,86 6,46"
          fill="#FFF1ED"
          stroke="#2D1B22"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <text
          x="60"
          y="42"
          textAnchor="middle"
          fill="#2D1B22"
          fontSize="13"
          fontWeight="900"
          fontFamily="Nunito, sans-serif"
        >
          DREAMS
        </text>
        <text
          x="60"
          y="59"
          textAnchor="middle"
          fill="#FF5E3A"
          fontSize="13"
          fontWeight="900"
          fontFamily="Nunito, sans-serif"
        >
          SHINE
        </text>
      </svg>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4.2 Geometric & Organic 2D Shapes                                          */
/* -------------------------------------------------------------------------- */

export type Shape2DName =
  | 'flower'
  | 'sparkle'
  | 'smiley'
  | 'lightning'
  | 'heart'
  | 'cloud'
  | 'moon'
  | 'ribbon'
  | 'star'
  | 'arch';

interface Shape2DProps {
  name: Shape2DName;
  size?: number;
  stroke?: string;
  fill?: string;
  className?: string;
}

export const Shape2D: React.FC<Shape2DProps> = ({
  name,
  size = 48,
  stroke = '#2D1B22',
  fill = '#FFF1ED',
  className = '',
}) => {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 64 64',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className,
  };

  switch (name) {
    case 'flower':
      return (
        <svg {...common}>
          <path
            d="M32 10C37 10 40 15 39 20C44 17 50 19 52 24C54 29 50 34 45 35C50 38 51 44 47 48C43 52 37 50 35 46C34 51 29 54 24 52C19 50 17 44 20 39C15 40 10 37 10 32C10 27 15 24 20 25C17 20 19 14 24 12C27 11 30 10 32 10Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="32" r="6.5" fill="#FF5E3A" stroke={stroke} strokeWidth="2.5" />
        </svg>
      );
    case 'sparkle':
      return (
        <svg {...common}>
          <path
            d="M32 6C34 22 42 30 58 32C42 34 34 42 32 58C30 42 22 34 6 32C22 30 30 22 32 6Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'smiley':
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="24" fill={fill} stroke={stroke} strokeWidth="2.8" />
          <circle cx="24" cy="26" r="2.8" fill={stroke} />
          <circle cx="40" cy="26" r="2.8" fill={stroke} />
          <path
            d="M22 36C24.5 42 39.5 42 42 36"
            stroke={stroke}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'lightning':
      return (
        <svg {...common}>
          <path
            d="M36 6L14 35H30L26 58L50 28H34L36 6Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'heart':
      return (
        <svg {...common}>
          <path
            d="M32 54C32 54 10 40 10 23C10 15.5 16 10 22.5 10C26.8 10 30.2 12.4 32 15.8C33.8 12.4 37.2 10 41.5 10C48 10 54 15.5 54 23C54 40 32 54 32 54Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'cloud':
      return (
        <svg {...common}>
          <path
            d="M19 46H46C52.1 46 56 41.8 56 36.5C56 31.6 52.3 27.6 47.4 27.1C45.9 19.6 39.3 14 31.5 14C23.6 14 17 19.8 15.8 27.4C11.4 28.2 8 32 8 36.8C8 42.1 12.7 46 19 46Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'moon':
      return (
        <svg {...common}>
          <path
            d="M44 43C31 43 21 33 21 20C21 15.8 22.1 11.9 24.1 8.5C15.5 11.6 9.5 19.9 9.5 29.5C9.5 41.9 19.6 52 32 52C41.6 52 49.9 46 53 37.4C50.2 40.9 47.3 43 44 43Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'ribbon':
      return (
        <svg {...common}>
          <path
            d="M8 38C15 22 25 22 32 34C39 46 49 46 56 28"
            stroke={stroke}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M8 38C15 22 25 22 32 34C39 46 49 46 56 28"
            stroke={fill}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'star':
      return (
        <svg {...common}>
          <path
            d="M32 8L38.9 22.6L55 24.7L43.2 35.8L46.2 51.8L32 44L17.8 51.8L20.8 35.8L9 24.7L25.1 22.6L32 8Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'arch':
    default:
      return (
        <svg {...common}>
          <path
            d="M12 52V30C12 19 21 10 32 10C43 10 52 19 52 30V52H12Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M22 52V32C22 26.5 26.5 22 32 22C37.5 22 42 26.5 42 32V52"
            stroke={stroke}
            strokeWidth="2.4"
          />
        </svg>
      );
  }
};
