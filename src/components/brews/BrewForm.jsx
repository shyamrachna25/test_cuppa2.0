import { useId, useMemo, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { AlertTriangle, Check, Save } from 'lucide-react';
import FormField from '../ui/FormField.jsx';
import CupRating from '../ui/CupRating.jsx';
import Button from '../ui/Button.jsx';
import MethodPicker from './MethodPicker.jsx';
import { GRIND_SIZES } from '../../data/constants.js';
import { validateBrew } from '../../utils/validation.js';
import { parseBrewTime, parseRatio, todayISO } from '../../utils/format.js';
import styles from './BrewForm.module.css';

/** Placeholder recipes that adapt to the chosen method, so examples are always relevant. */
const EXAMPLES = {
  Espresso: { ratio: '1:2', brewTime: '0:28', tempF: '200', grind: 'Fine' },
  'Cold Brew': { ratio: '1:6', brewTime: '14:00:00', tempF: '40', grind: 'Coarse' },
  'French Press': { ratio: '1:14', brewTime: '4:00', tempF: '200', grind: 'Coarse' },
  'Moka Pot': { ratio: '1:8', brewTime: '4:30', tempF: '205', grind: 'Fine' },
  AeroPress: { ratio: '1:14', brewTime: '2:00', tempF: '185', grind: 'Medium-fine' },
  Chemex: { ratio: '1:16', brewTime: '4:15', tempF: '202', grind: 'Medium-coarse' },
  default: { ratio: '1:16', brewTime: '3:30', tempF: '200', grind: 'Medium-fine' },
};

const SECTIONS = [
  { id: 'coffee', title: 'Your coffee', fields: ['bean', 'origin', 'method'] },
  { id: 'recipe', title: 'Your recipe', fields: ['grind', 'ratio', 'brewTime', 'tempF'] },
  { id: 'experience', title: 'Your experience', fields: ['rating', 'notes', 'date'] },
];

const FIELD_LABELS = {
  bean: 'Bean or roaster',
  origin: 'Origin',
  method: 'Brewing method',
  grind: 'Grind size',
  ratio: 'Coffee-to-water ratio',
  brewTime: 'Brew time',
  tempF: 'Water temperature (°F)',
  rating: 'Cup rating',
  notes: 'Tasting notes',
  date: 'Brew date',
};

export const EMPTY_BREW_FORM = {
  bean: '',
  origin: '',
  method: '',
  grind: '',
  ratio: '',
  brewTime: '',
  tempF: '',
  rating: 0,
  notes: '',
  date: todayISO(),
};

/** Convert form strings to a stored brew record. */
export function toBrewRecord(values) {
  return {
    bean: values.bean.trim(),
    origin: values.origin.trim(),
    method: values.method,
    grind: values.grind,
    ratio: parseRatio(values.ratio),
    brewTimeSec: parseBrewTime(values.brewTime),
    tempF: Math.round(Number(values.tempF)),
    rating: Number(values.rating),
    notes: values.notes.trim(),
    date: values.date,
  };
}

export default function BrewForm({
  initialValues,
  submitLabel = 'Save Brew',
  onSubmit,
  onCancel,
  beanSuggestions = [],
  originSuggestions = [],
}) {
  const uid = useId();
  const fid = (name) => `${uid}-${name}`;
  const formRef = useRef(null);
  const summaryRef = useRef(null);
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(() => validateBrew(values), [values]);
  const visibleError = (name) => ((submitted || touched[name]) && errors[name]) || undefined;
  const example = EXAMPLES[values.method] ?? EXAMPLES.default;
  const dirty = JSON.stringify(values) !== JSON.stringify(initialValues);
  const errorList = Object.keys(FIELD_LABELS).filter((key) => errors[key]);

  const set = (name) => (eventOrValue) => {
    const value = eventOrValue?.target ? eventOrValue.target.value : eventOrValue;
    setValues((prev) => ({ ...prev, [name]: value }));
  };
  const blur = (name) => () => setTouched((prev) => ({ ...prev, [name]: true }));

  const focusField = (name) => (event) => {
    event.preventDefault();
    const el = formRef.current?.querySelector(`[name="${name}"]`);
    el?.focus();
    el?.scrollIntoView({ block: 'center' });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    if (errorList.length > 0) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    onSubmit(toBrewRecord(values));
  };

  const sectionComplete = (section) => section.fields.every((f) => !errors[f]);

  return (
    <div className={styles.layout}>
      <nav className={styles.progress} aria-label="Form sections">
        <ol role="list">
          {SECTIONS.map((section, index) => {
            const complete = sectionComplete(section);
            return (
              <li key={section.id}>
                <a href={`#${uid}-${section.id}`} className={styles.progressLink}>
                  <span
                    className={`${styles.progressNum} ${complete ? styles.done : ''}`}
                    aria-hidden="true"
                  >
                    {complete ? <Check /> : index + 1}
                  </span>
                  <span>
                    {section.title}
                    <span className="visually-hidden">
                      {complete ? ' (complete)' : ' (incomplete)'}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
        <p className={styles.requiredNote}>
          <span aria-hidden="true">*</span> Required field
        </p>
      </nav>

      <form ref={formRef} className={styles.form} onSubmit={handleSubmit} noValidate>
        {submitted && errorList.length > 0 && (
          <div
            ref={summaryRef}
            tabIndex={-1}
            className={styles.summary}
            aria-labelledby={`${uid}-summary`}
          >
            <h2 id={`${uid}-summary`} className={styles.summaryTitle}>
              <AlertTriangle aria-hidden="true" />
              {errorList.length === 1
                ? 'There’s 1 thing to fix'
                : `There are ${errorList.length} things to fix`}
            </h2>
            <ul>
              {errorList.map((key) => (
                <li key={key}>
                  <a href={`#${fid(key)}`} onClick={focusField(key)}>
                    {FIELD_LABELS[key]}: {errors[key]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Section 1 */}
        <section className={styles.section} aria-labelledby={`${uid}-coffee`}>
          <h2 id={`${uid}-coffee`} className={styles.sectionTitle}>
            <span className={styles.sectionNum} aria-hidden="true">
              01
            </span>
            Your coffee
          </h2>
          <div className={styles.grid2}>
            <FormField
              id={fid('bean')}
              label="Bean or roaster"
              hint="For example “Copperline · Pink Bourbon”"
              required
              error={visibleError('bean')}
            >
              {(field) => (
                <>
                  <input
                    {...field}
                    name="bean"
                    type="text"
                    autoComplete="off"
                    list={`${uid}-beans`}
                    value={values.bean}
                    onChange={set('bean')}
                    onBlur={blur('bean')}
                    maxLength={80}
                  />
                  <datalist id={`${uid}-beans`}>
                    {beanSuggestions.map((b) => (
                      <option key={b} value={b} />
                    ))}
                  </datalist>
                </>
              )}
            </FormField>
            <FormField
              id={fid('origin')}
              label="Origin"
              hint="Country and region, e.g. “Colombia, Huila”"
              required
              error={visibleError('origin')}
            >
              {(field) => (
                <>
                  <input
                    {...field}
                    name="origin"
                    type="text"
                    autoComplete="off"
                    list={`${uid}-origins`}
                    value={values.origin}
                    onChange={set('origin')}
                    onBlur={blur('origin')}
                    maxLength={60}
                  />
                  <datalist id={`${uid}-origins`}>
                    {originSuggestions.map((o) => (
                      <option key={o} value={o} />
                    ))}
                  </datalist>
                </>
              )}
            </FormField>
          </div>
          <MethodPicker
            value={values.method}
            onChange={set('method')}
            error={visibleError('method')}
          />
        </section>

        {/* Section 2 */}
        <section className={styles.section} aria-labelledby={`${uid}-recipe`}>
          <h2 id={`${uid}-recipe`} className={styles.sectionTitle}>
            <span className={styles.sectionNum} aria-hidden="true">
              02
            </span>
            Your recipe
          </h2>
          <div className={styles.grid2}>
            <FormField
              id={fid('grind')}
              label="Grind size"
              required
              error={visibleError('grind')}
              hint={`Typical for ${values.method || 'pour-over'}: ${example.grind.toLowerCase()}`}
            >
              {(field) => (
                <select
                  {...field}
                  name="grind"
                  value={values.grind}
                  onChange={set('grind')}
                  onBlur={blur('grind')}
                >
                  <option value="">Choose a grind size</option>
                  {GRIND_SIZES.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              )}
            </FormField>
            <FormField
              id={fid('ratio')}
              label="Coffee-to-water ratio"
              hint={`Grams of coffee to grams of water, e.g. ${example.ratio}`}
              required
              error={visibleError('ratio')}
            >
              {(field) => (
                <input
                  {...field}
                  name="ratio"
                  type="text"
                  inputMode="text"
                  autoComplete="off"
                  placeholder={`e.g. ${example.ratio}`}
                  value={values.ratio}
                  onChange={set('ratio')}
                  onBlur={blur('ratio')}
                />
              )}
            </FormField>
            <FormField
              id={fid('brewTime')}
              label="Brew time"
              hint={`Minutes:seconds, e.g. ${example.brewTime}`}
              required
              error={visibleError('brewTime')}
            >
              {(field) => (
                <input
                  {...field}
                  name="brewTime"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder={`e.g. ${example.brewTime}`}
                  value={values.brewTime}
                  onChange={set('brewTime')}
                  onBlur={blur('brewTime')}
                />
              )}
            </FormField>
            <FormField
              id={fid('tempF')}
              label="Water temperature (°F)"
              hint={`In Fahrenheit. Just off the boil is about 200°F.`}
              required
              error={visibleError('tempF')}
              adornment="°F"
            >
              {(field) => (
                <input
                  {...field}
                  name="tempF"
                  type="number"
                  inputMode="numeric"
                  min={32}
                  max={212}
                  step={1}
                  placeholder={`e.g. ${example.tempF}`}
                  value={values.tempF}
                  onChange={set('tempF')}
                  onBlur={blur('tempF')}
                />
              )}
            </FormField>
          </div>
        </section>

        {/* Section 3 */}
        <section className={styles.section} aria-labelledby={`${uid}-experience`}>
          <h2 id={`${uid}-experience`} className={styles.sectionTitle}>
            <span className={styles.sectionNum} aria-hidden="true">
              03
            </span>
            Your experience
          </h2>
          <CupRating
            value={Number(values.rating)}
            onChange={set('rating')}
            error={visibleError('rating')}
            required
          />
          <FormField
            id={fid('notes')}
            label="Tasting notes"
            hint="What did you taste? e.g. red apple, panela, cocoa. Optional."
            error={visibleError('notes')}
          >
            {(field) => (
              <>
                <textarea
                  {...field}
                  name="notes"
                  rows={4}
                  maxLength={500}
                  value={values.notes}
                  onChange={set('notes')}
                  onBlur={blur('notes')}
                />
                <p className={styles.counter} aria-hidden="true">
                  {values.notes.length}/500
                </p>
              </>
            )}
          </FormField>
          <FormField
            id={fid('date')}
            label="Brew date"
            required
            error={visibleError('date')}
            className={styles.dateField}
          >
            {(field) => (
              <input
                {...field}
                name="date"
                type="date"
                max={todayISO()}
                value={values.date}
                onChange={set('date')}
                onBlur={blur('date')}
              />
            )}
          </FormField>
        </section>

        <div className={styles.actions}>
          <Button variant="secondary" size="lg" onClick={() => onCancel(dirty)}>
            Cancel
          </Button>
          <Button type="submit" size="lg" icon={Save}>
            {submitLabel}
          </Button>
        </div>
      </form>
    </div>
  );
}

BrewForm.propTypes = {
  initialValues: PropTypes.shape({
    bean: PropTypes.string,
    origin: PropTypes.string,
    method: PropTypes.string,
    grind: PropTypes.string,
    ratio: PropTypes.string,
    brewTime: PropTypes.string,
    tempF: PropTypes.string,
    rating: PropTypes.number,
    notes: PropTypes.string,
    date: PropTypes.string,
  }).isRequired,
  submitLabel: PropTypes.string,
  onSubmit: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  beanSuggestions: PropTypes.arrayOf(PropTypes.string),
  originSuggestions: PropTypes.arrayOf(PropTypes.string),
};
