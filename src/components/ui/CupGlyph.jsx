import PropTypes from 'prop-types';

/** Custom cup icon drawn to match Lucide's 24px / 2px-stroke grid, with a fillable body. */
export default function CupGlyph({ filled = false, className, size = 24 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z"
        fill={filled ? 'currentColor' : 'none'}
      />
      <path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16" />
      <path d="M3 21.5h14" />
      <path d="M8 2.5c-.6.8-.6 1.7 0 2.5M12 2.5c-.6.8-.6 1.7 0 2.5" opacity={filled ? 1 : 0.55} />
    </svg>
  );
}

CupGlyph.propTypes = {
  filled: PropTypes.bool,
  className: PropTypes.string,
  size: PropTypes.number,
};
