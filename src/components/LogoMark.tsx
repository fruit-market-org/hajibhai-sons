type Props = { className?: string; title?: string };

/** The Hajibhai & Sons emblem: a golden fruit with twin leaves and an "H" monogram. */
export default function LogoMark({ className, title = "Hajibhai & Sons logo" }: Props) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label={title} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="lmFruit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F2B84B" />
          <stop offset="1" stopColor="#D9822B" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="31" fill="#1F4D3A" />
      <circle cx="32" cy="32" r="27.5" fill="none" stroke="#E9C77B" strokeWidth="1" opacity="0.7" />
      <path d="M32 19 C27 12 19 11 15 14 C19 20 26 21 32 19Z" fill="#7DB46C" />
      <path d="M32 19 C37 11 46 10 50 13 C45 20 37 21 32 19Z" fill="#9CCB7F" />
      <path d="M32 19 L32 23" stroke="#E9C77B" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="32" cy="37" r="15" fill="url(#lmFruit)" />
      <path d="M26 29.5 V44.5 M38 29.5 V44.5 M26 37 H38" stroke="#FBF8F2" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="25" cy="31" rx="2.2" ry="4" fill="#fff" opacity="0.35" transform="rotate(30 25 31)" />
    </svg>
  );
}
