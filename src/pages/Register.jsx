import { useId, useRef, useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { AlertTriangle, UserPlus, UserRound } from 'lucide-react';
import AuthLayout from '../components/auth/AuthLayout.jsx';
import PasswordField from '../components/auth/PasswordField.jsx';
import PasswordRequirements from '../components/auth/PasswordRequirements.jsx';
import FormField from '../components/ui/FormField.jsx';
import Button from '../components/ui/Button.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { passwordRequirements, validateUsername } from '../utils/validation.js';
import { capitalize } from '../utils/format.js';
import styles from './Auth.module.css';

export default function Register() {
  useDocumentTitle('Create an account');
  const { user, register } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const nextParam = params.get('next');
  const next =
    nextParam && nextParam.startsWith('/') && !nextParam.startsWith('//') ? nextParam : '/brews';
  const reqId = useId();
  const [values, setValues] = useState({ username: '', password: '' });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState(null);
  const [busy, setBusy] = useState(false);
  const alertRef = useRef(null);

  if (user && !busy) return <Navigate to={next} replace />;

  const requirements = passwordRequirements(values.password, values.username);
  const usernameError =
    (touched.username || submitted) && validateUsername(values.username)
      ? validateUsername(values.username)
      : serverError?.field === 'username'
        ? serverError.message
        : '';
  const passwordInvalid = requirements.some((r) => !r.met);
  const passwordError =
    submitted && passwordInvalid ? 'Your password doesn’t meet all the requirements below.' : '';

  const set = (name) => (e) => {
    setValues((v) => ({ ...v, [name]: e.target.value }));
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitted(true);
    const form = event.currentTarget;
    if (validateUsername(values.username)) {
      form.querySelector('[name="username"]')?.focus();
      return;
    }
    if (passwordInvalid) {
      form.querySelector('[name="password"]')?.focus();
      return;
    }
    setBusy(true);
    try {
      const session = await register(values);
      notify({
        tone: 'success',
        title: 'Account created',
        message: `Welcome to Cuppa, ${capitalize(session.username)}. Log your first brew whenever you’re ready.`,
      });
      navigate(next, { replace: true });
    } catch (err) {
      setBusy(false);
      setServerError({ field: err.field, message: err.message });
      if (err.field === 'username') form.querySelector('[name="username"]')?.focus();
      else requestAnimationFrame(() => alertRef.current?.focus());
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      intro="Start a brew journal you’ll actually come back to."
      quote="Write it down while it’s still warm — tomorrow’s cup will thank you."
    >
      {serverError && !serverError.field && (
        <div ref={alertRef} tabIndex={-1} role="alert" className={styles.formError}>
          <AlertTriangle aria-hidden="true" />
          <p>{serverError.message}</p>
        </div>
      )}

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <FormField
          label="Username"
          hint="3–20 letters, numbers, dots, dashes or underscores."
          icon={UserRound}
          required
          error={usernameError || undefined}
        >
          {(field) => (
            <input
              {...field}
              name="username"
              type="text"
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              value={values.username}
              onChange={set('username')}
              onBlur={() => setTouched((t) => ({ ...t, username: true }))}
            />
          )}
        </FormField>
        <PasswordField
          value={values.password}
          onChange={set('password')}
          error={passwordError || undefined}
          autoComplete="new-password"
          describedBy={reqId}
        />
        <PasswordRequirements id={reqId} requirements={requirements} showFailures={submitted} />
        <Button type="submit" size="lg" icon={UserPlus} disabled={busy} className={styles.submit}>
          {busy ? 'Creating account…' : 'Create Account'}
        </Button>
      </form>

      <p className={styles.switch}>
        Already have an account? <Link to="/login">Log in</Link>
      </p>
      <p className={styles.disclaimer}>
        Prototype only: your account is simulated and stored in this browser. Don’t reuse a real
        password.
      </p>
    </AuthLayout>
  );
}
