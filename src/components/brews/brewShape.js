import PropTypes from 'prop-types';

/** PropTypes shape for a brew record — keep in sync with the Mongo schema on migration. */
export const brewShape = PropTypes.shape({
  id: PropTypes.string.isRequired,
  bean: PropTypes.string.isRequired,
  origin: PropTypes.string.isRequired,
  method: PropTypes.string.isRequired,
  grind: PropTypes.string.isRequired,
  ratio: PropTypes.number.isRequired,
  brewTimeSec: PropTypes.number.isRequired,
  tempF: PropTypes.number.isRequired,
  rating: PropTypes.number.isRequired,
  notes: PropTypes.string,
  date: PropTypes.string.isRequired,
  createdAt: PropTypes.string,
  updatedAt: PropTypes.string,
});
