import { Link } from 'react-router-dom';
import { saveHomeScroll } from '../utils/homeScroll';

export function SectionHead({ id, title, to, label = 'See all' }) {
  return (
    <div className="sec-head rv">
      <h2 id={id}>{title}</h2>
      {to ? (
        <Link
          className="sec-see-all"
          to={to}
          preventScrollReset
          onClick={() => saveHomeScroll()}
        >
          {label}
        </Link>
      ) : null}
    </div>
  );
}
