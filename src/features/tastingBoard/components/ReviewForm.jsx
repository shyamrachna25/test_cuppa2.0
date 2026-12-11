import { useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { Send } from 'lucide-react';
import FormField from '../../../components/ui/FormField.jsx';
import CupRating from '../../../components/ui/CupRating.jsx';
import Button from '../../../components/ui/Button.jsx';
import { PROCESSES, ROAST_LEVELS } from '../data/seedReviews.js';
import styles from './ReviewForm.module.css';

export const EMPTY_REVIEW = {
  coffee: '',
  roaster: '',
  origin: '',
  roastLevel: '',
  process: '',
  rating: 0,
  notes: '',
  body: '',
};

export function validateReview(v) {
  const e = {};
  if (!v.coffee.trim()) e.coffee = 'Enter the coffee’s name, for example “Pink Bourbon”.';
  if (!v.roaster.trim()) e.roaster = 'Enter who roasted it.';
  if (!v.origin.trim()) e.origin = 'Enter where it’s from, for example “Ethiopia, Guji”.';
  if (!(v.rating >= 1 && v.rating <= 5)) e.rating = 'Choose a rating from 1 to 5 cups.';
  const notes = v.notes
    .split(',')
    .map((n) => n.trim())
    .filter(Boolean);
  if (notes.length === 0) e.notes = 'Add at least one tasting note, separated by commas.';
  else if (notes.length > 5) e.notes = 'Keep it to five tasting notes or fewer.';
  if (v.body.trim().length < 20)
    e.body = 'Write at least 20 characters so others know what you thought.';
  else if (v.body.length > 600) e.body = 'Keep your review under 600 characters.';
  return e;
}

export function toReviewRecord(v) {
  return {
    coffee: v.coffee.trim(),
    roaster: v.roaster.trim(),
    origin: v.origin.trim(),
    roastLevel: v.roastLevel,
    process: v.process,
    rating: Number(v.rating),
    notes: v.notes
      .split(',')
      .map((n) => n.trim().toLowerCase())
      .filter(Boolean),
    body: v.body.trim(),
  };
}

export default function ReviewForm({ initialValues, submitLabel, onSubmit, onCancel }) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const errors = useMemo(() => validateReview(values), [values]);
  const show = (k) => ((submitted || touched[k]) && errors[k]) || undefined;
  const set = (k) => (ev) => setValues((p) => ({ ...p, [k]: ev?.target ? ev.target.value : ev }));
  const blur = (k) => () => setTouched((t) => ({ ...t, [k]: true }));

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    const first = ['coffee', 'roaster', 'origin', 'rating', 'notes', 'body'].find((k) => errors[k]);
    if (first) {
      event.currentTarget.querySelector(`[name="${first}"]`)?.focus();
      return;
    }
    onSubmit(toReviewRecord(values));
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <p className={styles.note}>
        <span aria-hidden="true">*</span> Required field
      </p>
      <div className={styles.grid}>
        <FormField label="Coffee name" required error={show('coffee')}>
          {(f) => (
            <input
              {...f}
              name="coffee"
              type="text"
              value={values.coffee}
              onChange={set('coffee')}
              onBlur={blur('coffee')}
              maxLength={60}
            />
          )}
        </FormField>
        <FormField label="Roaster" required error={show('roaster')}>
          {(f) => (
            <input
              {...f}
              name="roaster"
              type="text"
              value={values.roaster}
              onChange={set('roaster')}
              onBlur={blur('roaster')}
              maxLength={60}
            />
          )}
        </FormField>
        <FormField label="Origin" hint="Country and region" required error={show('origin')}>
          {(f) => (
            <input
              {...f}
              name="origin"
              type="text"
              value={values.origin}
              onChange={set('origin')}
              onBlur={blur('origin')}
              maxLength={60}
            />
          )}
        </FormField>
        <div className={styles.pair}>
          <FormField label="Roast level">
            {(f) => (
              <select
                {...f}
                name="roastLevel"
                value={values.roastLevel}
                onChange={set('roastLevel')}
              >
                <option value="">Not sure</option>
                {ROAST_LEVELS.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            )}
          </FormField>
          <FormField label="Process">
            {(f) => (
              <select {...f} name="process" value={values.process} onChange={set('process')}>
                <option value="">Not sure</option>
                {PROCESSES.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            )}
          </FormField>
        </div>
      </div>
      <CupRating
        value={Number(values.rating)}
        onChange={set('rating')}
        error={show('rating')}
        required
        legend="Your rating"
      />
      <FormField
        label="Tasting notes"
        hint="Separate with commas, e.g. jasmine, peach, black tea"
        required
        error={show('notes')}
      >
        {(f) => (
          <input
            {...f}
            name="notes"
            type="text"
            value={values.notes}
            onChange={set('notes')}
            onBlur={blur('notes')}
          />
        )}
      </FormField>
      <FormField
        label="Your review"
        hint="How did you brew it, and what stood out? At least 20 characters."
        required
        error={show('body')}
      >
        {(f) => (
          <textarea
            {...f}
            name="body"
            rows={5}
            maxLength={600}
            value={values.body}
            onChange={set('body')}
            onBlur={blur('body')}
          />
        )}
      </FormField>
      <div className={styles.actions}>
        <Button variant="secondary" size="lg" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" size="lg" icon={Send}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}

ReviewForm.propTypes = {
  initialValues: PropTypes.object.isRequired,
  submitLabel: PropTypes.string.isRequired,
  onSubmit: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
};
