import PropTypes from 'prop-types';

/** A saved recipe: the settings of a brew without its rating, notes or date. */
export const recipeShape = PropTypes.shape({
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  bean: PropTypes.string.isRequired,
  origin: PropTypes.string,
  method: PropTypes.string.isRequired,
  grind: PropTypes.string.isRequired,
  ratio: PropTypes.number.isRequired,
  brewTimeSec: PropTypes.number.isRequired,
  tempF: PropTypes.number.isRequired,
  source: PropTypes.oneOf(['sweet-spot', 'brew']),
  sourceId: PropTypes.string,
  createdAt: PropTypes.string,
});

export const sweetSpotShape = PropTypes.shape({
  method: PropTypes.string.isRequired,
  bean: PropTypes.string.isRequired,
  origin: PropTypes.string,
  grind: PropTypes.string.isRequired,
  ratio: PropTypes.number.isRequired,
  brewTimeSec: PropTypes.number.isRequired,
  tempF: PropTypes.number.isRequired,
  topCount: PropTypes.number.isRequired,
  nearCount: PropTypes.number.isRequired,
  nearAverage: PropTypes.number,
  methodAverage: PropTypes.number.isRequired,
});
