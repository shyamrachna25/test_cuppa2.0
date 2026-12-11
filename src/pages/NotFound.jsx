import Button from '../components/ui/Button.jsx';
import EmptyCup from '../components/illustrations/EmptyCup.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import styles from './NotFound.module.css';

export default function NotFound() {
  useDocumentTitle('Page not found');
  return (
    <div className={styles.page}>
      <EmptyCup className={styles.art} />
      <h1 className={styles.title}>This cup is empty</h1>
      <p>We couldn’t find that page. It may have moved, or the link might be mistyped.</p>
      <div className={styles.actions}>
        <Button to="/">Go to the homepage</Button>
        <Button to="/tasting-board" variant="secondary">
          Browse the Tasting Board
        </Button>
      </div>
    </div>
  );
}
