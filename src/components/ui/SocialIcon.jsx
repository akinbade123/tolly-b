/** Minimal brand glyphs (Lucide no longer ships brand icons). */
const PATHS = {
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" />
    </>
  ),
  facebook: <path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21h3z" />,
  x: <path fill="currentColor" d="M17.6 3h3l-6.6 7.6L21.8 21h-6.1l-4.8-6.2L5.4 21h-3l7.1-8.1L2 3h6.2l4.3 5.7L17.6 3zm-1 16.2h1.7L7.5 4.7H5.7l10.9 14.5z" />,
  tiktok: <path fill="currentColor" d="M16.6 3c.3 2.2 1.6 3.6 3.9 3.8v3a7 7 0 0 1-3.9-1.2v6.2c0 3.3-2.3 5.7-5.6 5.7a5.5 5.5 0 0 1-5.6-5.6c0-3.5 3-6 6.6-5.5v3.2c-1.7-.4-3.4.6-3.4 2.3 0 1.4 1 2.4 2.4 2.4 1.5 0 2.5-1 2.5-2.9V3h3.1z" />,
};

export default function SocialIcon({ name, className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      {PATHS[name]}
    </svg>
  );
}
