import { forwardRef } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import styles from './Button.module.css';

/**
 * Native <button>, or a router <Link> when `to` is given. Never a clickable div.
 */
const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    to,
    icon: Icon,
    iconPosition = 'start',
    className,
    children,
    ...rest
  },
  ref,
) {
  const classes = [styles.button, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(' ');
  const content = (
    <>
      {Icon && iconPosition === 'start' && <Icon aria-hidden="true" className={styles.icon} />}
      <span>{children}</span>
      {Icon && iconPosition === 'end' && <Icon aria-hidden="true" className={styles.icon} />}
    </>
  );

  if (to) {
    return (
      <Link ref={ref} to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <button ref={ref} type="button" className={classes} {...rest}>
      {content}
    </button>
  );
});

Button.propTypes = {
  variant: PropTypes.oneOf([
    'primary',
    'secondary',
    'ghost',
    'danger',
    'success',
    'light',
    'dark',
    'onDark',
  ]),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  to: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  icon: PropTypes.elementType,
  iconPosition: PropTypes.oneOf(['start', 'end']),
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export default Button;
