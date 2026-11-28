import React from 'react';
import { motion } from 'motion/react';
import logoImg from '../../../assets/images/logo.png';
import { prefersReducedMotion } from '../../../utils/playfulFeedback';

interface KidCamelGuideProps {
  message: string;
  onClick: () => void;
  ariaLabel?: string;
}

/**
 * Moroccan Mate's signature Kid Camel mascot standing beside the Fit Check card,
 * using the exact logo head art mounted on an animated pointing baby-camel body
 * with a comic speech bubble directly overhead.
 */
export const KidCamelGuide: React.FC<KidCamelGuideProps> = ({
  message,
  onClick,
  ariaLabel,
}) => {
  const reduceMotion = prefersReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel || message}
      whileHover={reduceMotion ? undefined : { y: -3, scale: 1.03 }}
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      className="group relative flex flex-col items-center justify-end gap-1.5 shrink-0 select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C85A32] rounded-2xl p-1"
    >
      {/* Speech Bubble always centered directly above his head */}
      <motion.div
        animate={reduceMotion ? undefined : { y: [0, -3, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        className="relative max-w-[200px] sm:max-w-[152px] rounded-2xl border-2 border-[#C9A84C] bg-[#FFFBF2] px-3 py-1.5 text-center text-xs font-extrabold leading-snug text-[#142333] shadow-[0_8px_18px_-6px_rgba(20,35,51,0.28)] group-hover:border-[#C85A32] transition-colors"
      >
        <span>{message}</span>
        {/* Downward comic pointer tail aimed at camel's head */}
        <span
          aria-hidden="true"
          className="absolute -bottom-[7px] left-1/2 -translate-x-1/2 h-3 w-3 rotate-45 border-b-2 border-r-2 border-[#C9A84C] bg-[#FFFBF2] group-hover:border-[#C85A32] transition-colors"
        />
      </motion.div>

      {/* Unified Coordinate Kid Camel Mascot (exact logo head + sleek pointing body) */}
      <div className="relative w-[108px] h-[112px] sm:w-[130px] sm:h-[134px] rtl:-scale-x-100 shrink-0">
        <svg
          viewBox="0 0 150 152"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="w-full h-full overflow-visible drop-shadow-[0_6px_12px_rgba(20,35,51,0.18)]"
        >
          {/* Soft ground shadow */}
          <ellipse cx="62" cy="144" rx="34" ry="5.5" fill="#142333" opacity="0.14" />

          {/* Cute curving tail */}
          <path
            d="M27 97 Q15 95 14 107"
            stroke="#D18024"
            strokeWidth="4.8"
            strokeLinecap="round"
          />
          <circle cx="13.5" cy="110" r="4.5" fill="#8C4815" />

          {/* Back far legs (subtle darker amber for depth) */}
          <rect x="33" y="109" width="10.5" height="31" rx="5.2" fill="#C97822" />
          <path d="M32 136 Q38.2 141 44.5 136 L44 141.5 Q38.2 144 32.5 141.5 Z" fill="#5D3313" />
          <rect x="61" y="109" width="10.5" height="31" rx="5.2" fill="#C97822" />
          <path d="M60 136 Q66.2 141 72.5 136 L72 141.5 Q66.2 144 60.5 141.5 Z" fill="#5D3313" />

          {/* Rounded baby camel torso + higher tucked tummy + cute small hump */}
          <path
            d="M25 97 C25 78 39 67 52 67 C63 67 74 74 83 84 C88 90 88 104 80 112 C71 119 41 120 31 113 C25 108 25 103 25 97 Z"
            fill="#E4973A"
            stroke="#CF8229"
            strokeWidth="1.4"
          />
          {/* Cozy warm cream belly */}
          <ellipse cx="56" cy="103" rx="18" ry="10.5" fill="#F7DFB6" opacity="0.95" />

          {/* Front near standing leg */}
          <rect x="46" y="108" width="11.5" height="33" rx="5.75" fill="#E4973A" stroke="#CF8229" strokeWidth="1.2" />
          <path d="M45 137 Q51.7 142 58.5 137 L58 142.5 Q51.7 145 45.5 142.5 Z" fill="#6D3D19" />

          {/* Neck connecting cleanly under logo chin */}
          <path
            d="M60 86 Q62 66 64 52 L83 54 Q81 72 79 90 Z"
            fill="#E4973A"
          />

          {/* Moroccan Atlas-Navy & Terracotta collar scarf + brass charm */}
          <path
            d="M58 72 Q72 80 85 73 L83 82 Q71 89 57 81 Z"
            fill="#173042"
          />
          <path
            d="M60 76 Q72 82 83 76"
            stroke="#C85A32"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="72" cy="83.5" r="3.8" fill="#F5D782" stroke="#173042" strokeWidth="1.3" />

          {/* Pointing arm & hoof: points downward toward the card on mobile, horizontally right beside the card on desktop */}
          <g className="origin-[77px_89px] rotate-[28deg] sm:rotate-0">
            <motion.g
              animate={reduceMotion ? undefined : { x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M76 89 Q100 84 125 82"
                stroke="#E4973A"
                strokeWidth="11"
                strokeLinecap="round"
              />
              <ellipse cx="126" cy="82" rx="6.8" ry="5" fill="#6D3D19" />
              <path
                d="M135 74 L141 70 M137 82 L144 82 M135 90 L141 94"
                stroke="#C85A32"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </motion.g>
          </g>

          {/* Exact MoroccoMate Kid Camel Head from logo.png */}
          <motion.g
            animate={reduceMotion ? undefined : { rotate: [-2, 2, -2] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '72px', originY: '42px' }}
          >
            <image
              href={logoImg}
              x="34"
              y="2"
              width="76"
              height="76"
              preserveAspectRatio="xMidYMid meet"
            />
          </motion.g>
        </svg>
      </div>
    </motion.button>
  );
};
