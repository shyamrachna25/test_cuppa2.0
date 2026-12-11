import PropTypes from 'prop-types';

/** Empty-state illustration: an empty cup with a single coffee ring. */
export default function EmptyCup({ className }) {
  return (
    <svg className={className} viewBox="0 0 120 100" aria-hidden="true" focusable="false">
      <ellipse cx="60" cy="86" rx="50" ry="9" fill="currentColor" opacity="0.12" />
      <circle
        cx="94"
        cy="30"
        r="14"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="3"
      />
      <path
        d="M24 40h60v18a24 24 0 0 1-24 24h-12a24 24 0 0 1-24-24Z"
        fill="#FFFCF7"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <path d="M84 46h6a10 10 0 0 1 0 20h-6" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <ellipse
        cx="54"
        cy="40"
        rx="30"
        ry="5"
        fill="#E8DFD1"
        stroke="currentColor"
        strokeWidth="2.5"
      />
    </svg>
  );
}

EmptyCup.propTypes = {
  className: PropTypes.string,
};
