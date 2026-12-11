import PropTypes from 'prop-types';

/** An open brew journal with a handwritten-style recipe. Decorative. */
export default function JournalSpread({ className }) {
  const cup = 'M0 4h12v5a5 5 0 0 1-5 5H5a5 5 0 0 1-5-5Z';
  return (
    <svg className={className} viewBox="0 0 420 300" aria-hidden="true" focusable="false">
      <ellipse cx="210" cy="282" rx="190" ry="12" fill="#30221B" opacity="0.14" />
      <path d="M20 40 Q110 20 208 44 L208 274 Q110 252 20 270 Z" fill="#FFFCF7" stroke="#DDD2C2" />
      <path
        d="M212 44 Q310 20 400 40 L400 270 Q310 252 212 274 Z"
        fill="#FBF6EE"
        stroke="#DDD2C2"
      />
      <path d="M208 44 Q210 160 208 274 M212 44 Q210 160 212 274" stroke="#C9B9A3" fill="none" />
      <g fill="none" stroke="#E3D8C8">
        {[96, 124, 152, 180, 208, 236].map((y) => (
          <path key={y} d={`M44 ${y} Q120 ${y - 8} 190 ${y}`} />
        ))}
      </g>
      <text
        x="46"
        y="78"
        fontFamily="Georgia, serif"
        fontStyle="italic"
        fontSize="21"
        fill="#30221B"
      >
        Tue · Huila
      </text>
      <g fontFamily="sans-serif" fontSize="12.5" fill="#68584C">
        <text x="46" y="118">
          Pour-over · medium-fine
        </text>
        <text x="46" y="146">
          Ratio 1:16 · 22g / 352g
        </text>
        <text x="46" y="174">
          3:30 · 200°F
        </text>
        <text x="46" y="202">
          Red apple, panela, cocoa
        </text>
      </g>
      <g fill="#68432D" transform="translate(46 220)">
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} transform={`translate(${i * 20} 0)`} d={cup} />
        ))}
      </g>
      {/* Right page: ring stain + extraction sketch */}
      <circle
        cx="306"
        cy="110"
        r="44"
        fill="none"
        stroke="#B8743F"
        strokeOpacity="0.35"
        strokeWidth="6"
      />
      <circle
        cx="306"
        cy="110"
        r="40"
        fill="none"
        stroke="#B8743F"
        strokeOpacity="0.15"
        strokeWidth="2"
      />
      <g stroke="#68432D" strokeWidth="1.6" fill="none" strokeLinecap="round">
        <path d="M252 226 L252 176 M252 226 L372 226" />
        <path d="M256 214 C280 200 296 188 318 192 C338 196 352 184 366 180" />
      </g>
      <circle cx="318" cy="192" r="5" fill="#45634C" />
      <text x="250" y="252" fontFamily="sans-serif" fontSize="11" fill="#68584C">
        sweeter at 200°F →
      </text>
      <path d="M352 30 l16 0 l0 40 l-8 -8 l-8 8 Z" fill="#45634C" />
    </svg>
  );
}

JournalSpread.propTypes = {
  className: PropTypes.string,
};
