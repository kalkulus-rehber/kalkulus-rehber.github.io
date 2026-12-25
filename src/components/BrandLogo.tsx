interface BrandLogoProps {
  className?: string;
}

/**
 * Kalkülüs Rehberi — Seçenek 1 (Kitap & İntegral) brand mark.
 */
export function BrandLogo({ className = 'brand-logo-svg' }: BrandLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      className={className}
      aria-hidden="true"
    >
      <rect x="32" y="32" width="448" height="448" rx="104" fill="#162936" />
      <rect x="38" y="38" width="436" height="436" rx="98" fill="none" stroke="#2D4A5E" strokeWidth="5" />
      <path
        d="M 132 92 L 316 92 L 404 180 L 404 404 Q 404 424 384 424 L 132 424 Q 112 424 112 404 L 112 112 Q 112 92 132 92 Z"
        fill="#F4EFE6"
      />
      <path
        d="M 132 92 L 152 92 L 152 424 L 132 424 Q 112 424 112 404 L 112 112 Q 112 92 132 92 Z"
        fill="#B84A32"
      />
      <path d="M 316 180 L 404 180 L 404 202 L 326 188 Z" fill="#D5CCBC" />
      <path d="M 316 92 L 404 180 L 334 180 Q 316 180 316 162 Z" fill="#2A5875" />
      <circle cx="304" cy="178" r="17" fill="#162936" />
      <circle cx="222" cy="354" r="17" fill="#162936" />
      <path
        d="M 304 161 C 266 161, 253 196, 249 258 C 245 316, 238 352, 222 354 L 222 371 C 260 371, 273 336, 277 274 C 281 216, 288 180, 304 178 Z"
        fill="#162936"
      />
      <rect x="294" y="336" width="66" height="14" rx="7" fill="#B84A32" />
      <rect x="294" y="360" width="44" height="12" rx="6" fill="#C6BCA8" />
    </svg>
  );
}
