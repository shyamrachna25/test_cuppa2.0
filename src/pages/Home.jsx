import { Link } from 'react-router-dom';
import { useMemo } from 'react';
import {
  ArrowRight,
  BookOpenText,
  Coffee,
  Globe,
  Lock,
  PenLine,
  Plus,
  MessagesSquare,
  NotebookPen,
  Star,
  Repeat2,
  Compass,
  Thermometer,
  Timer,
  Scale,
} from 'lucide-react';
import Button from '../components/ui/Button.jsx';
import CupScore from '../components/ui/CupScore.jsx';
import HeroStillLife from '../components/illustrations/HeroStillLife.jsx';
import JournalSpread from '../components/illustrations/JournalSpread.jsx';
import CoffeeBag from '../components/illustrations/CoffeeBag.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useBrews } from '../context/BrewsContext.jsx';
import { pickBestBrew } from '../utils/brewStats.js';
import { capitalize } from '../utils/format.js';
import styles from './Home.module.css';

const STEPS = [
  {
    icon: NotebookPen,
    title: 'Log the brew',
    body: 'Note the bean, method, grind, ratio, time and water temperature in under a minute.',
  },
  {
    icon: Star,
    title: 'Rate the cup',
    body: 'Give it one to five cups and jot down what you tasted while it’s fresh.',
  },
  {
    icon: Repeat2,
    title: 'Repeat or discover',
    body: 'Re-brew your best recipes in one tap, or find your next bag in Coffee Reviews.',
  },
];

const BAGS = [
  { seed: 'Ethiopia', label: 'Ethiopia', sub: 'Guji natural' },
  { seed: 'Kenya-AA', label: 'Kenya', sub: 'Nyeri AA' },
  { seed: 'Colombia', label: 'Colombia', sub: 'Huila' },
];

export default function Home() {
  useDocumentTitle('');
  const { user } = useAuth();
  const { brews } = useBrews();
  const best = useMemo(() => (user ? pickBestBrew(brews) : null), [user, brews]);
  const journalHref = user ? '/brews' : '/register';

  return (
    <>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>A brew journal &amp; tasting board</p>
          <h1 id="hero-title" className={styles.title}>
            <span className={styles.titleLead}>Brew it. Rate it.</span> <em>Find your next bag.</em>
          </h1>
          <p className={styles.lede}>
            Cuppa is where your own brew log meets everyone else’s honest reviews.
          </p>
          <div className={styles.actions}>
            <Button to={journalHref} size="lg" icon={ArrowRight} iconPosition="end">
              Start your brew journal
            </Button>
            <Button to="/tastings" size="lg" variant="secondary">
              Explore the tasting board
            </Button>
          </div>
          <ul className={styles.facts} role="list">
            <li>
              <Scale aria-hidden="true" /> Ratios &amp; grind
            </li>
            <li>
              <Timer aria-hidden="true" /> Brew time
            </li>
            <li>
              <Thermometer aria-hidden="true" /> Temperature in °F
            </li>
          </ul>
        </div>

        <figure className={styles.heroArt}>
          <div className={styles.frame}>
            <HeroStillLife title="A ceramic cup of coffee with latte art beside a pour-over dripper, coffee beans and a handwritten brew card on a sunlit table." />
          </div>
          <div className={styles.floatCard} aria-hidden="true">
            <p className={styles.floatEyebrow}>Best brew this week</p>
            <p className={styles.floatTitle}>Copperline · Pink Bourbon</p>
            <p className={styles.floatMeta}>Colombia, Huila · Pour Over</p>
            <dl className={styles.floatRecipe}>
              <div>
                <dt>Ratio</dt>
                <dd>1:16</dd>
              </div>
              <div>
                <dt>Time</dt>
                <dd>3:30</dd>
              </div>
              <div>
                <dt>Water</dt>
                <dd>200°F</dd>
              </div>
            </dl>
            <CupScore rating={5} size="sm" />
          </div>
          <figcaption className={styles.caption}>No. 01 — The morning pour</figcaption>
        </figure>
      </section>

      <section className={styles.doors} aria-labelledby="doors-title">
        <h2 id="doors-title" className="visually-hidden">
          Get started
        </h2>
        <div className={styles.welcome}>
          {user && best ? (
            <>
              <p>
                Welcome back, {capitalize(user.username)}. Your best brew so far is{' '}
                <strong>{best.bean}</strong>, brewed with {best.method}.
              </p>
              <CupScore rating={best.rating} size="sm" />
              <Button to={`/brews/new?repeat=${best.id}`} size="sm" icon={Repeat2}>
                Repeat it
              </Button>
            </>
          ) : user ? (
            <>
              <p>
                Welcome, {capitalize(user.username)}. Log your first brew to start your journal.
              </p>
              <Button to="/brews/new" size="sm">
                Log a Brew
              </Button>
            </>
          ) : (
            <>
              <p>Log in or create an account to start tracking your own brews.</p>
              <div className={styles.welcomeActions}>
                <Button to="/login" size="sm" variant="secondary">
                  Log in
                </Button>
                <Button to="/register" size="sm">
                  Register
                </Button>
              </div>
            </>
          )}
        </div>
        <div className={styles.doorGrid}>
          <article className={`${styles.door} ${styles.doorBrews}`}>
            <div className={styles.doorHead}>
              <Coffee aria-hidden="true" className={styles.doorIcon} />
              <p className={styles.doorBadge}>
                <Lock aria-hidden="true" /> Private · only you
              </p>
            </div>
            <h3 className={styles.doorTitle}>My Brews</h3>
            <p>
              Your brew journal. <strong>Log a Brew</strong> to record a recipe you made at home:
              method, ratio, grind, time, °F and how it tasted.
            </p>
            <div className={styles.doorActions}>
              <Button to={user ? '/brews/new' : '/register'} icon={Plus}>
                Log a Brew
              </Button>
              <Button to={journalHref} variant="secondary" icon={BookOpenText}>
                Open my log
              </Button>
            </div>
          </article>
          <article className={`${styles.door} ${styles.doorTastings}`}>
            <div className={styles.doorHead}>
              <MessagesSquare aria-hidden="true" className={styles.doorIcon} />
              <p className={styles.doorBadge}>
                <Globe aria-hidden="true" /> Public · for everyone
              </p>
            </div>
            <h3 className={styles.doorTitle}>Coffee Reviews</h3>
            <p>
              The Tasting Board. <strong>Write a review</strong> of a coffee you bought, or read
              what others thought before you buy your next bag.
            </p>
            <div className={styles.doorActions}>
              <Button to={user ? '/tastings/new' : '/login?next=%2Ftastings%2Fnew'} icon={PenLine}>
                Write a review
              </Button>
              <Button to="/tastings" variant="secondary" icon={Compass}>
                Browse reviews
              </Button>
            </div>
          </article>
        </div>
      </section>

      <section className={styles.features} aria-labelledby="features-title">
        <h2 id="features-title" className="visually-hidden">
          What you can do with Cuppa
        </h2>

        <article className={styles.feature}>
          <div className={styles.featureArt}>
            <JournalSpread className={styles.journal} />
          </div>
          <div className={styles.featureCopy}>
            <p className={styles.kicker}>
              <span>01</span> For you
            </p>
            <h3 className={styles.featureTitle}>Your personal brew journal</h3>
            <p>
              Record brewing parameters, track your favorite recipes, and recreate exceptional cups.
            </p>
            <ul className={styles.ticks} role="list">
              <li>Bean, origin and brewing method</li>
              <li>Grind, ratio, brew time and water temperature (°F)</li>
              <li>Cup ratings and tasting notes you can search later</li>
            </ul>
            <Link to={journalHref} className={styles.textLink}>
              Open your journal <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </article>

        <article className={`${styles.feature} ${styles.reverse}`}>
          <div className={`${styles.featureArt} ${styles.shelf}`}>
            {BAGS.map((bag) => (
              <CoffeeBag
                key={bag.seed}
                seed={bag.seed}
                label={bag.label}
                sublabel={bag.sub}
                className={styles.bag}
              />
            ))}
          </div>
          <div className={styles.featureCopy}>
            <p className={styles.kicker}>
              <span>02</span> From the community
            </p>
            <h3 className={styles.featureTitle}>Discover new coffees</h3>
            <p>
              Explore coffee reviews, tasting notes, origins, and recommendations from the
              community.
            </p>
            <ul className={styles.ticks} role="list">
              <li>Honest reviews with cup ratings</li>
              <li>Search by coffee, roaster or tasting note</li>
              <li>Share your own finds with other brewers</li>
            </ul>
            <Link to="/tastings" className={styles.textLink}>
              Browse coffee reviews <Compass aria-hidden="true" />
            </Link>
          </div>
        </article>
      </section>

      <section className={styles.how} aria-labelledby="how-title">
        <div className={styles.howHead}>
          <p className={styles.eyebrow}>How Cuppa works</p>
          <h2 id="how-title" className={styles.sectionTitle}>
            Three steps from first sip to your best cup.
          </h2>
        </div>
        <ol className={styles.steps} role="list">
          {STEPS.map(({ icon: Icon, title, body }, index) => (
            <li key={title} className={styles.step}>
              <span className={styles.stepNumber} aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <Icon aria-hidden="true" className={styles.stepIcon} />
              <h3 className={styles.stepTitle}>
                <span className="visually-hidden">Step {index + 1}: </span>
                {title}
              </h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.closing} aria-labelledby="closing-title">
        <div className={styles.closingInner}>
          <h2 id="closing-title" className={styles.closingTitle}>
            Your next great cup is already in your notes.
          </h2>
          <div className={styles.closingActions}>
            <Button to={journalHref} variant="light" size="lg">
              {user ? 'Go to My Brews' : 'Create a free account'}
            </Button>
            {!user && (
              <Link to="/login" className={styles.closingLink}>
                or try the demo account
              </Link>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
