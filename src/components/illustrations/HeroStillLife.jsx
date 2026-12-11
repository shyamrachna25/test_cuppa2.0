import { useId } from 'react';
import PropTypes from 'prop-types';
import styles from './HeroStillLife.module.css';

const PALETTES = {
  day: { table: '#E6DBCB', tableDeep: '#D6C6B1', light: '#FAF4EA', wall: '#EFE6D8' },
  dusk: { table: '#4A3427', tableDeep: '#2E2019', light: '#7A5A44', wall: '#3B2A21' },
};

const BEANS = [
  [92, 590, -24],
  [128, 612, 18],
  [66, 628, 64],
  [470, 600, -40],
  [508, 584, 12],
  [492, 626, 72],
  [36, 560, 36],
  [160, 640, -60],
];

function Bean({ x, y, r, u }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <ellipse cx="2" cy="4" rx="17" ry="11" fill="#000" opacity="0.18" filter={`url(#${u}soft)`} />
      <ellipse rx="17" ry="11.5" fill={`url(#${u}bean)`} />
      <path
        d="M-14 1 C-6 -4 4 5 14 -1"
        fill="none"
        stroke="#24150c"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </g>
  );
}

Bean.propTypes = {
  x: PropTypes.number,
  y: PropTypes.number,
  r: PropTypes.number,
  u: PropTypes.string,
};

/**
 * Editorial still life: ceramic cup with latte art, a pour-over dripper on a glass
 * server, scattered beans and a brew card, lit by window light. Decorative —
 * meaning is conveyed by the surrounding text, so the parent supplies alt text.
 */
export default function HeroStillLife({ variant = 'day', className, title }) {
  const p = PALETTES[variant];
  const u = useId().replace(/:/g, '');
  return (
    <svg
      className={`${styles.art} ${className ?? ''}`}
      viewBox="0 0 560 680"
      preserveAspectRatio="xMidYMid slice"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : 'true'}
      focusable="false"
    >
      <defs>
        <linearGradient id={`${u}table`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.wall} />
          <stop offset="0.34" stopColor={p.wall} />
          <stop offset="0.345" stopColor={p.table} />
          <stop offset="1" stopColor={p.tableDeep} />
        </linearGradient>
        <radialGradient id={`${u}coffee`} cx="0.42" cy="0.38" r="0.7">
          <stop offset="0" stopColor="#7a4a2b" />
          <stop offset="0.55" stopColor="#4a2a18" />
          <stop offset="0.86" stopColor="#3a2013" />
          <stop offset="1" stopColor="#b98457" />
        </radialGradient>
        <linearGradient id={`${u}ceramic`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#efe7dc" />
          <stop offset="0.35" stopColor="#fffdf9" />
          <stop offset="0.8" stopColor="#ece2d4" />
          <stop offset="1" stopColor="#d9cbb8" />
        </linearGradient>
        <linearGradient id={`${u}glaze`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5d7b65" />
          <stop offset="0.4" stopColor="#7d9a83" />
          <stop offset="1" stopColor="#3f5a46" />
        </linearGradient>
        <radialGradient id={`${u}bean`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#8a5634" />
          <stop offset="1" stopColor="#4a2a17" />
        </radialGradient>
        <linearGradient id={`${u}glass`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="0.25" stopColor="#ffffff" stopOpacity="0.15" />
          <stop offset="0.8" stopColor="#ffffff" stopOpacity="0.05" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id={`${u}brewed`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8b4f27" />
          <stop offset="1" stopColor="#3c1f10" />
        </linearGradient>
        <filter id={`${u}soft`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id={`${u}softer`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>

      {/* Wall, table and window light */}
      <rect width="560" height="680" fill={`url(#${u}table)`} />
      <g opacity={variant === 'day' ? 0.75 : 0.35} filter={`url(#${u}softer)`}>
        <polygon points="250,230 560,230 560,520 420,680 170,680" fill={p.light} />
      </g>
      <g opacity="0.22" filter={`url(#${u}soft)`}>
        <rect x="330" y="250" width="12" height="440" fill="#5a4030" transform="skewX(-24)" />
        <rect x="440" y="250" width="12" height="440" fill="#5a4030" transform="skewX(-24)" />
      </g>

      {/* Brew card (the homepage overlays its own HTML recipe card instead) */}
      {variant === 'dusk' && (
        <g transform="translate(344 520) rotate(-7)">
          <rect
            x="6"
            y="10"
            width="176"
            height="120"
            rx="4"
            fill="#000"
            opacity="0.16"
            filter={`url(#${u}soft)`}
          />
          <rect width="176" height="120" rx="4" fill="#fffaf2" />
          <text
            x="16"
            y="30"
            fontFamily="Georgia, serif"
            fontStyle="italic"
            fontSize="17"
            fill="#30221b"
          >
            Huila, pour-over
          </text>
          <line x1="16" y1="44" x2="160" y2="44" stroke="#d8cab6" />
          <text x="16" y="66" fontFamily="sans-serif" fontSize="12" fill="#68584c">
            1:16 · 3:30 · 200°F
          </text>
          <g fill="#68432d" transform="translate(16 82)">
            {[0, 1, 2, 3].map((i) => (
              <path
                key={i}
                transform={`translate(${i * 22} 0)`}
                d="M0 4h12v5a5 5 0 0 1-5 5H5a5 5 0 0 1-5-5Z"
              />
            ))}
            <path
              transform="translate(88 0)"
              d="M0 4h12v5a5 5 0 0 1-5 5H5a5 5 0 0 1-5-5Z"
              fill="none"
              stroke="#68432d"
              strokeWidth="1.5"
            />
          </g>
        </g>
      )}

      {/* Glass server */}
      <g>
        <ellipse
          cx="412"
          cy="452"
          rx="82"
          ry="16"
          fill="#000"
          opacity="0.2"
          filter={`url(#${u}soft)`}
        />
        <path
          d="M352 300 C340 350 338 420 350 446 Q412 470 474 446 C486 420 484 350 472 300 Z"
          fill={`url(#${u}brewed)`}
          opacity="0.9"
        />
        <path
          d="M352 300 C340 350 338 420 350 446 Q412 470 474 446 C486 420 484 350 472 300 Z"
          fill={`url(#${u}glass)`}
          stroke="#fff"
          strokeOpacity="0.55"
          strokeWidth="2"
        />
        <path
          d="M344 372 Q412 386 480 372"
          fill="none"
          stroke="#c48a58"
          strokeOpacity="0.55"
          strokeWidth="2"
        />
        <rect x="350" y="292" width="124" height="12" rx="6" fill="#30221b" opacity="0.85" />
      </g>

      {/* Pour-over dripper */}
      <g>
        <path d="M322 186 L502 186 L452 290 L372 290 Z" fill={`url(#${u}ceramic)`} />
        <path
          d="M322 186 L502 186 L452 290 L372 290 Z"
          fill="none"
          stroke="#cdbda8"
          strokeWidth="1.5"
        />
        <ellipse
          cx="412"
          cy="186"
          rx="90"
          ry="15"
          fill="#fbf6ee"
          stroke="#d6c7b3"
          strokeWidth="1.5"
        />
        <ellipse cx="412" cy="188" rx="76" ry="10" fill="#e4c59e" />
        <ellipse cx="412" cy="190" rx="64" ry="7" fill="#7b4b2b" />
        <path
          d="M362 210 L392 286 M392 206 L404 288 M432 206 L420 288 M462 210 L432 286"
          stroke="#e1d5c4"
          strokeWidth="2"
        />
        <rect x="364" y="286" width="96" height="10" rx="3" fill="#e9dfd1" stroke="#cdbda8" />
        <path
          d="M502 200 q26 6 22 30 q-4 20 -36 22"
          fill="none"
          stroke="#efe6da"
          strokeWidth="10"
          strokeLinecap="round"
        />
      </g>

      {/* Cup and saucer */}
      <g>
        <ellipse
          cx="226"
          cy="520"
          rx="176"
          ry="60"
          fill="#000"
          opacity="0.22"
          filter={`url(#${u}softer)`}
        />
        <ellipse
          cx="220"
          cy="500"
          rx="168"
          ry="58"
          fill={`url(#${u}ceramic)`}
          stroke="#d3c4b0"
          strokeWidth="1.5"
        />
        <ellipse cx="220" cy="496" rx="118" ry="38" fill="#e9dfd1" opacity="0.7" />
        <path
          d="M330 436 q56 -6 58 32 q2 34 -52 40"
          fill="none"
          stroke={`url(#${u}glaze)`}
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M108 420 C108 476 136 512 220 512 C304 512 332 476 332 420 Z"
          fill={`url(#${u}glaze)`}
        />
        <path
          d="M128 440 C134 478 160 498 196 504"
          fill="none"
          stroke="#fff"
          strokeOpacity="0.25"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <ellipse cx="220" cy="420" rx="112" ry="38" fill="#fbf6ee" />
        <ellipse cx="220" cy="422" rx="98" ry="31" fill={`url(#${u}coffee)`} />
        {/* Latte art — layered heart / tulip */}
        <path
          d="M220 446 C190 432 176 414 192 404 C204 397 216 404 220 412 C224 404 236 397 248 404 C264 414 250 432 220 446 Z"
          fill="#f1dcc0"
          opacity="0.95"
        />
        <path
          d="M220 438 C204 430 198 420 206 414 C212 410 218 414 220 418 C222 414 228 410 234 414 C242 420 236 430 220 438 Z"
          fill="#b9814f"
          opacity="0.6"
        />
        <path d="M220 446 L220 456" stroke="#f1dcc0" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Steam */}
      <g
        className={styles.steam}
        fill="none"
        stroke={variant === 'day' ? '#ffffff' : '#e9c9a3'}
        strokeLinecap="round"
        filter={`url(#${u}soft)`}
      >
        <path
          d="M196 380 C170 340 226 320 198 270 C184 246 206 226 200 206"
          strokeWidth="9"
          opacity="0.55"
        />
        <path
          d="M244 384 C266 344 222 318 250 280 C266 258 246 236 254 214"
          strokeWidth="7"
          opacity="0.4"
        />
      </g>

      {/* Beans */}
      {BEANS.map(([x, y, r]) => (
        <Bean key={`${x}-${y}`} x={x} y={y} r={r} u={u} />
      ))}
    </svg>
  );
}

HeroStillLife.propTypes = {
  variant: PropTypes.oneOf(['day', 'dusk']),
  className: PropTypes.string,
  title: PropTypes.string,
};
