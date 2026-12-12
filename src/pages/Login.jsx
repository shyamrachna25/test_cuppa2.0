import { useRef, useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { AlertTriangle, LogIn, Sparkles, UserRound } from 'lucide-react';
import AuthLayout from '../components/auth/AuthLayout.jsx';
import PasswordField from '../components/auth/PasswordField.jsx';
import FormField from '../components/ui/FormField.jsx';
import Button from '../components/ui/Button.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { validateLoginPassword } from '../utils/validation.js';
import { capitalize } from '../utils/format.js';
import styles from './Auth.module.css';

/** Only allow in-app redirects (prevents open-redirects via ?next=). */
function safeNext(value) {
  return value && value.startsWith('/') && !value.startsWith('//') ? value : '/brews';
}

export default function Login() {
  useDocumentTitle('Login');
  const { user, login, loginDemo } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = safeNext(params.get('next'));
  const [values, setValues] = useState({ username: '', password: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);
  const alertRef = useRef(null);

  if (user && !busy) return <Navigate to={next} replace />;

  const set = (name) => (e) => setValues((v) => ({ ...v, [name]: e.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {
      username: values.username.trim() ? '' : 'Enter your username.',
      password: validateLoginPassword(values.password),
    };
    setErrors(nextErrors);
    setFormError('');
    if (nextErrors.username || nextErrors.password) {
      const el = event.currentTarget.querySelector(
        nextErrors.username ? '[name="username"]' : '[name="password"]',
      );
      el?.focus();
      return;
    }
    setBusy(true);
    try {
      const session = await login(values);
      notify({ tone: 'success', message: `Welcome back, ${capitalize(session.username)}.` });
      navigate(next, { replace: true });
    } catch (err) {
      setBusy(false);
      setFormError(err.message);
      requestAnimationFrame(() => alertRef.current?.focus());
    }
  };

  const handleDemo = async () => {
    setBusy(true);
    const session = await loginDemo();
    notify({
      tone: 'success',
      message: `Signed in to the demo account as ${capitalize(session.username)}.`,
    });
    navigate(next, { replace: true });
  };

  return (
    <AuthLayout
      title="Welcome back"
      intro="Log in to see your brews, ratings and favourite recipes."
      quote="The best recipe is the one you can make again tomorrow."
    >
      <div className={styles.demo}>
        <Sparkles aria-hidden="true" className={styles.demoIcon} />
        <div className={styles.demoBody}>
          <h2 className={styles.demoTitle}>Exploring the prototype?</h2>
          <p>Use the demo account — it comes with 1,200 sample brews.</p>
          <Button
            variant="secondary"
            onClick={handleDemo}
            disabled={busy}
            className={styles.demoButton}
          >
            Continue with demo account
          </Button>
        </div>
      </div>

      <div className={styles.divider}>
        <span>or log in with your account</span>
      </div>

      {formError && (
        <div ref={alertRef} tabIndex={-1} role="alert" className={styles.formError}>
          <AlertTriangle aria-hidden="true" />
          <p>{formError}</p>
        </div>
      )}

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <FormField label="Username" required error={errors.username || undefined} icon={UserRound}>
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
            />
          )}
        </FormField>
        <PasswordField
          value={values.password}
          onChange={set('password')}
          error={errors.password || undefined}
          autoComplete="current-password"
        />
        <Button type="submit" size="lg" icon={LogIn} disabled={busy} className={styles.submit}>
          {busy ? 'Logging in…' : 'Log in'}
        </Button>
      </form>

      <p className={styles.switch}>
        New to Cuppa?{' '}
        <Link to={`/register${params.get('next') ? `?next=${encodeURIComponent(next)}` : ''}`}>
          Create an account
        </Link>
      </p>
      <p className={styles.disclaimer}>
        Prototype only: accounts are simulated and stored in this browser. Don’t use a real
        password.
      </p>
    </AuthLayout>
  );
}
