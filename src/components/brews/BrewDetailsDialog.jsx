import PropTypes from 'prop-types';
import { useLocation } from 'react-router-dom';
import { Coffee, Pencil, Repeat2 } from 'lucide-react';
import Dialog from '../ui/Dialog.jsx';
import Button from '../ui/Button.jsx';
import CupScore from '../ui/CupScore.jsx';
import RecipeSpecs from './RecipeSpecs.jsx';
import { brewShape } from './brewShape.js';
import { formatDate } from '../../utils/format.js';
import { RATING_LABELS } from '../../data/constants.js';
import styles from './BrewDetailsDialog.module.css';

export default function BrewDetailsDialog({ brew, open, onClose, returnFocusRef }) {
  const location = useLocation();
  return (
    <Dialog
      open={open}
      onClose={onClose}
      size="md"
      icon={Coffee}
      closeOnBackdrop
      returnFocusRef={returnFocusRef}
      title={brew?.bean ?? 'Brew details'}
      description={
        brew
          ? `${brew.origin} · ${brew.method} · ${formatDate(brew.date, { dateStyle: 'long' })}`
          : null
      }
      footer={
        brew && (
          <>
            <Button
              variant="secondary"
              to={`/brews/${brew.id}/edit`}
              state={{ from: location.search }}
              icon={Pencil}
            >
              Edit
            </Button>
            <Button to={`/brews/new?repeat=${brew.id}`} icon={Repeat2}>
              Repeat this brew
            </Button>
          </>
        )
      }
    >
      {brew && (
        <div className={styles.body}>
          <div className={styles.rating}>
            <CupScore rating={brew.rating} size="lg" />
            <p>
              <strong>{brew.rating} of 5 cups</strong> · {RATING_LABELS[brew.rating]}
            </p>
          </div>
          <RecipeSpecs brew={brew} variant="grid" />
          <div>
            <h3 className={styles.notesTitle}>Tasting notes</h3>
            <p className={styles.notes}>{brew.notes || 'No tasting notes for this brew.'}</p>
          </div>
        </div>
      )}
    </Dialog>
  );
}

BrewDetailsDialog.propTypes = {
  brew: brewShape,
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  returnFocusRef: PropTypes.shape({ current: PropTypes.any }),
};
