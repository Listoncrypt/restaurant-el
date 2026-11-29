import React from 'react';

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = 'w-28 h-auto' }) => {
  return (
    <svg
      viewBox="0 0 220 144"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer plaque border */}
      <path
        d="M22 22 C60 12, 160 12, 198 22 L208 38 L208 106 L198 122 C160 132, 60 132, 22 122 L12 106 L12 38 Z"
        fill="#0D0C0A"
        stroke="#B6A16D"
        strokeWidth="3.5"
      />
      {/* Inner double rule */}
      <path
        d="M27 28 C62 19, 158 19, 193 28 L201 41 L201 103 L193 116 C158 125, 62 125, 27 116 L19 103 L19 41 Z"
        stroke="#B6A16D"
        strokeWidth="1.5"
      />
      {/* Top 5-point star */}
      <polygon
        points="110,27 112.4,33.5 119.2,33.7 113.8,37.8 115.7,44.4 110,40.6 104.3,44.4 106.2,37.8 100.8,33.7 107.6,33.5"
        fill="#B6A16D"
      />
      {/* Typography */}
      <text
        x="110"
        y="62"
        textAnchor="middle"
        fill="#B6A16D"
        fontFamily="Oswald, sans-serif"
        fontWeight="700"
        fontSize="19"
        letterSpacing="2.5"
      >
        RESTAURANT
      </text>
      <text
        x="110"
        y="83"
        textAnchor="middle"
        fill="#B6A16D"
        fontFamily="Oswald, sans-serif"
        fontWeight="700"
        fontSize="22"
        letterSpacing="2"
      >
        BAR EL
      </text>
      <text
        x="110"
        y="102"
        textAnchor="middle"
        fill="#B6A16D"
        fontFamily="Oswald, sans-serif"
        fontWeight="700"
        fontSize="18"
        letterSpacing="2.5"
      >
        PARIAN
      </text>
      <text
        x="110"
        y="116"
        textAnchor="middle"
        fill="#B6A16D"
        fontFamily="DM Sans, sans-serif"
        fontStyle="italic"
        fontSize="9"
        letterSpacing="1"
      >
        Puebla
      </text>
    </svg>
  );
};
