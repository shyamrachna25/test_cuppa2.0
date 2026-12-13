import { Link } from 'react-router-dom';
import Wordmark from '../ui/Wordmark.jsx';
import styles from './SiteFooter.module.css';

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Wordmark tone="light" />
          <p className={styles.tagline}>
            A brew journal and tasting board for people who care about the cup.
          </p>
        </div>

        <nav aria-label="Footer" className={styles.nav}>
          <div>
            <h2 className={styles.heading}>Cuppa</h2>
            <ul role="list">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/brews">My Brews</Link>
              </li>
              <li>
                <Link to="/brews/new">Log a Brew</Link>
              </li>
              <li>
                <Link to="/recipes">Recipe Book</Link>
              </li>
              <li>
                <Link to="/tastings">Coffee Reviews</Link>
              </li>
              <li>
                <Link to="/tastings/new">Write a review</Link>
              </li>
              <li>
                <Link to="/my-reviews">My Reviews</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className={styles.heading}>Account</h2>
            <ul role="list">
              <li>
                <Link to="/login">Log in</Link>
              </li>
              <li>
                <Link to="/register">Create an account</Link>
              </li>
            </ul>
          </div>
        </nav>

        <div className={styles.project}>
          <h2 className={styles.heading}>About this project</h2>
          <p>
            Cuppa 2.0 is an experimental redesign built for CS 5610 Web Development at Northeastern
            University. All coffee data is synthetic and stored only in your browser.
          </p>
        </div>
      </div>
      <div className={styles.base}>
        <p>© {new Date().getFullYear()} Cuppa · Prototype · MIT License</p>
        <p>Roasters and reviews shown are fictional.</p>
      </div>
    </footer>
  );
}
