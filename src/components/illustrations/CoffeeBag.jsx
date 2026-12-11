import PropTypes from 'prop-types';

/** Warm, muted bag colours. Picked deterministically from a seed string. */
const BAG_TONES = [
  { bag: '#45634C', label: '#F3EBDD', ink: '#30221B' },
  { bag: '#68432D', label: '#F8F1E6', ink: '#30221B' },
  { bag: '#B8743F', label: '#FFF8EE', ink: '#30221B' },
  { bag: '#30221B', label: '#E9C9A3', ink: '#30221B' },
  { bag: '#8C3B32', label: '#F6EADF', ink: '#30221B' },
  { bag: '#5C6B7A', label: '#F2EEE7', ink: '#30221B' },
  { bag: '#C9A66B', label: '#FFFBF3', ink: '#30221B' },
];

function toneFor(seed) {
  let h = 0;
  for (let i = 0; i < seed.length; i += 1) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return BAG_TONES[h % BAG_TONES.length];
}

/** Decorative stand-up coffee pouch with a printed label. */
export default function CoffeeBag({ seed, label, sublabel, className }) {
  const tone = toneFor(seed);
  return (
    <svg className={className} viewBox="0 0 160 200" aria-hidden="true" focusable="false">
      <ellipse cx="82" cy="192" rx="62" ry="6" fill="#30221B" opacity="0.18" />
      <path d="M26 30 L134 30 L140 186 Q80 194 20 186 Z" fill={tone.bag} />
      <path d="M26 30 L134 30 L136 44 L24 44 Z" fill="#000" opacity="0.14" />
      <path d="M30 14 L130 14 L134 30 L26 30 Z" fill={tone.bag} />
      <path d="M30 14 L130 14 L134 30 L26 30 Z" fill="#fff" opacity="0.12" />
      <path d="M40 22 H120" stroke="#000" strokeOpacity="0.2" strokeDasharray="3 3" />
      <path
        d="M34 50 Q30 120 34 182"
        stroke="#fff"
        strokeOpacity="0.16"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      <rect x="44" y="70" width="72" height="88" rx="3" fill={tone.label} />
      <circle cx="80" cy="92" r="11" fill="none" stroke={tone.ink} strokeWidth="2.2" />
      <circle cx="80" cy="92" r="3.5" fill={tone.ink} />
      <text
        x="80"
        y="124"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontStyle="italic"
        fontSize="12.5"
        fill={tone.ink}
      >
        {label.length > 11 ? `${label.slice(0, 10)}…` : label}
      </text>
      {sublabel && (
        <text
          x="80"
          y="142"
          textAnchor="middle"
          fontFamily="sans-serif"
          fontSize="8"
          letterSpacing="1"
          fill={tone.ink}
          opacity="0.75"
        >
          {sublabel.toUpperCase().slice(0, 14)}
        </text>
      )}
    </svg>
  );
}

CoffeeBag.propTypes = {
  seed: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  sublabel: PropTypes.string,
  className: PropTypes.string,
};
