import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

import { ROUTES } from "../../data/siteNavigation";

export default function NotFound() {
  return (
    <section className="page-shell section-block" aria-labelledby="not-found-title">
      <div className="container container--narrow">
        <p className="eyebrow">404 error</p>
        <h1 id="not-found-title">This page could not be found.</h1>
        <p className="page-shell__copy">
          The address may be incorrect, or the page may have moved.
        </p>
        <Link className="button button--primary" to={ROUTES.home}>
          <ArrowLeft aria-hidden="true" size={18} />
          Return home
        </Link>
      </div>
    </section>
  );
}
