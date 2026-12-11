import PropTypes from 'prop-types';

export const reviewShape = PropTypes.shape({
  id: PropTypes.string.isRequired,
  coffee: PropTypes.string.isRequired,
  roaster: PropTypes.string.isRequired,
  origin: PropTypes.string.isRequired,
  process: PropTypes.string,
  roastLevel: PropTypes.string,
  rating: PropTypes.number.isRequired,
  notes: PropTypes.arrayOf(PropTypes.string).isRequired,
  body: PropTypes.string.isRequired,
  authorId: PropTypes.string.isRequired,
  authorName: PropTypes.string.isRequired,
  date: PropTypes.string.isRequired,
});
