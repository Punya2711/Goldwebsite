/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

interface CrestLogoProps {
  className?: string;
  size?: number | string;
  hideText?: boolean;
  showBg?: boolean;
  animate?: boolean;
}

export const CrestLogo: React.FC<CrestLogoProps> = ({
  className = "",
  size = "100%",
  hideText = false,
  showBg = true,
  animate = true,
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 600 600"
      width={size}
      height={size}
      className={`select-none ${className}`}
      id="garuda-logo-svg"
    >
      <defs>
        {/* Luxury Gold Gradients */}
        <linearGradient id="gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F4D06F" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#A87C01" />
        </linearGradient>

        <linearGradient id="gold-grad-light" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D4AF37" />
          <stop offset="30%" stopColor="#FDF0CD" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="70%" stopColor="#A87C01" />
          <stop offset="100%" stopColor="#D4AF37" />
        </linearGradient>

        {/* Shimmer effect for continuous animation */}
        <linearGradient id="gold-shimmer" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#A87C01">
            {animate && (
              <animate
                attributeName="offset"
                values="-2; 1"
                dur="4s"
                repeatCount="indefinite"
              />
            )}
          </stop>
          <stop offset="50%" stopColor="#FDF0CD">
            {animate && (
              <animate
                attributeName="offset"
                values="-1.5; 1.5"
                dur="4s"
                repeatCount="indefinite"
              />
            )}
          </stop>
          <stop offset="100%" stopColor="#A87C01">
            {animate && (
              <animate
                attributeName="offset"
                values="-1; 2"
                dur="4s"
                repeatCount="indefinite"
              />
            )}
          </stop>
        </linearGradient>

        {/* Deep Maroon Gradients */}
        <linearGradient id="maroon-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#802626" />
          <stop offset="40%" stopColor="#5C1616" />
          <stop offset="100%" stopColor="#2A0606" />
        </linearGradient>

        <linearGradient id="maroon-dark-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4A1212" />
          <stop offset="100%" stopColor="#1A0202" />
        </linearGradient>

        {/* Drop shadow */}
        <filter id="luxury-shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#000000" floodOpacity="0.65" />
        </filter>
        
        <filter id="gold-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="glow" />
          <feComposite in="SourceGraphic" in2="glow" operator="over" />
        </filter>
      </defs>

      {/* Main Shield Background & Borders */}
      {showBg && (
        <g filter="url(#luxury-shadow)">
          {/* Outer Shield Back Drop */}
          <path
            d="M 300,35 C 270,35 240,110 185,110 C 120,110 105,180 105,220 C 105,260 55,285 25,295 C 55,305 105,330 105,370 C 105,410 120,480 185,480 C 240,480 270,555 300,555 C 330,555 360,480 415,480 C 480,480 495,410 495,370 C 495,330 545,305 575,295 C 545,285 495,260 495,220 C 495,180 480,110 415,110 C 360,110 330,35 300,35 Z"
            fill="url(#maroon-grad)"
            stroke="url(#gold-grad)"
            strokeWidth="3"
          />

          {/* Inner Shield Overlay with slight inset */}
          <path
            d="M 300,45 C 273,45 245,115 192,115 C 132,115 117,185 117,225 C 117,265 72,290 42,300 C 72,310 117,335 117,375 C 117,415 132,485 192,485 C 245,485 273,555 300,555 C 327,555 355,485 408,485 C 468,485 483,415 483,375 C 483,335 528,310 558,300 C 528,290 483,265 483,225 C 483,185 468,115 408,115 C 355,115 327,45 300,45 Z"
            fill="url(#maroon-dark-grad)"
            stroke="url(#gold-grad-light)"
            strokeWidth="1.5"
            opacity="0.95"
          />
        </g>
      )}

      {/* Garuda/Eagle Phoenix Center Artwork */}
      <g transform="translate(0, -10)" filter="url(#gold-glow)">
        {/* Garuda Wings (Spread and magnificent) */}
        {/* Left Wing Feathers */}
        <path
          d="M 300,240 
             C 285,200 240,140 185,150 
             C 170,155 195,185 220,205 
             C 200,195 170,180 160,195 
             C 150,210 185,225 210,235
             C 190,230 165,225 155,240
             C 145,255 180,265 215,270
             C 195,270 175,270 170,285
             C 165,300 200,305 230,300
             C 210,310 190,315 190,330
             C 190,345 220,340 245,330
             C 230,345 215,355 220,370
             C 225,385 250,370 270,355
             C 280,345 295,315 303,280"
          fill="url(#gold-grad)"
          opacity="0.95"
        />

        {/* Right Wing Feathers */}
        <path
          d="M 300,240 
             C 315,200 360,140 415,150 
             C 430,155 405,185 380,205 
             C 400,195 430,180 440,195 
             C 450,210 415,225 390,235
             C 410,230 435,225 445,240
             C 455,255 420,265 385,270
             C 405,270 425,270 430,285
             C 435,300 400,305 370,300
             C 390,310 410,315 410,330
             C 410,345 380,340 355,330
             C 370,345 385,355 380,370
             C 375,385 350,370 330,355
             C 320,345 305,315 297,280"
          fill="url(#gold-grad)"
          opacity="0.95"
        />

        {/* Eagle Body, Head, and Tail */}
        <polygon
          points="295,195 300,180 305,195 307,240 300,290 293,240"
          fill="url(#gold-grad)"
        />
        
        {/* Eagle Left-facing Head and Crown */}
        <path
          d="M 300,180 C 298,170 286,170 282,176 L 285,180 C 289,178 296,178 296,182 L 300,183 Z"
          fill="url(#gold-grad)"
        />

        {/* Garuda Logo Tail Finery */}
        <path
          d="M 300,290 L 285,320 L 290,323 L 300,305 L 310,323 L 315,320 Z M 300,305 L 292,340 L 300,345 L 308,340 Z"
          fill="url(#gold-grad)"
        />

        {/* Monogram 'G' in the center tail area */}
        <path
          d="M 300,310 C 295,310 292,313 292,317 C 292,321 295,324 300,324 C 304,324 306,321 306,319 L 300,319 L 300,317 L 308,317 C 308,323 304,326 300,326 C 293,326 289,322 289,317 C 289,311 294,308 300,308 C 305,308 308,311 309,313 L 306,315 C 305,312 303,310 300,310 Z"
          fill="url(#gold-shimmer)"
        />
      </g>

      {/* Brand Typography & Tagline inside Shield */}
      {!hideText && (
        <g transform="translate(0, 0)">
          {/* "GARUDA GOLD" text */}
          <text
            x="300"
            y="355"
            fontFamily="'Cinzel', 'Playfair Display', 'Inter', serif"
            fontSize="32"
            fontWeight="bold"
            letterSpacing="2"
            fill="url(#gold-shimmer)"
            textAnchor="middle"
            fontStyle="italic"
            className="select-none"
            transform="skewX(-4)"
          >
            GARUDA GOLD
          </text>

          {/* "BUYING COMPANY" text */}
          <text
            x="300"
            y="385"
            fontFamily="'Inter', sans-serif"
            fontSize="18"
            fontWeight="900"
            letterSpacing="6"
            fill="url(#gold-grad)"
            textAnchor="middle"
            className="select-none"
          >
            BUYING COMPANY
          </text>

          {/* Decorative Divider Line */}
          {/* Scroll design representing standard flourishes in the logo */}
          <path
            d="M 210,412 C 235,412 245,407 265,412 C 275,414 285,412 292,410 L 295,411 C 298,409 302,409 305,411 L 308,410 C 315,412 325,414 335,412 C 355,407 365,412 390,412"
            fill="none"
            stroke="url(#gold-grad)"
            strokeWidth="1.5"
          />
          {/* Flourish diamonds in divider */}
          <polygon points="300,405 304,411 300,417 296,411" fill="url(#gold-grad-light)" />
          <circle cx="282" cy="411" r="2" fill="url(#gold-grad)" />
          <circle cx="318" cy="411" r="2" fill="url(#gold-grad)" />

          {/* Tagline: "Every Gold Speaks Something" in elegant thin script format */}
          <text
            x="300"
            y="438"
            fontFamily="'Cinzel', 'Playfair Display', Georgia, serif"
            fontSize="15"
            fontStyle="italic"
            fontWeight="500"
            letterSpacing="0.5"
            fill="url(#gold-grad-light)"
            textAnchor="middle"
            className="select-none"
          >
            Every Gold Speaks Something
          </text>
        </g>
      )}
    </svg>
  );
};
