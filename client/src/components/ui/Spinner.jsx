import { cx } from './cx';

/**
 * Loading indicator.
 * - size: 'sm' | 'md' | 'lg'
 * - label: accessible text announced to screen readers (default "Loading")
 * - decorative: hide from assistive tech (use inside a Button that already
 *   announces its own loading state)
 * - tone: 'pine' | 'current' (inherit text color, e.g. on a solid button)
 */
export default function Spinner({
  size = 'md',
  label = 'Loading',
  decorative = false,
  tone = 'pine',
  className,
  ...rest
}) {
  const a11y = decorative
    ? { 'aria-hidden': true }
    : { role: 'status', 'aria-live': 'polite' };

  return (
    <span
      className={cx('ui-spinner', `ui-spinner--${size}`, `ui-spinner--${tone}`, className)}
      {...a11y}
      {...rest}
    >
      <span className="ui-spinner-ring" aria-hidden="true" />
      {!decorative && <span className="ui-sr-only">{label}</span>}
    </span>
  );
}
