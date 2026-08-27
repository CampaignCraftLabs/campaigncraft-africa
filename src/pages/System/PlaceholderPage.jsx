import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

import { ROUTES } from "../../data/siteNavigation";

export default function PlaceholderPage({ title }) {
  return (
    <section className="page-shell section-block" aria-labelledby="page-title">
      <div className="container container--narrow">
        <p className="eyebrow">CampaignCraft Africa</p>
        <h1 id="page-title">{title}</h1>
        <p className="page-shell__copy">
          This route is established and ready for its dedicated production page.
        </p>
        <Link className="button button--secondary" to={ROUTES.home}>
          <ArrowLeft aria-hidden="true" size={18} />
          Back to home
        </Link>
      </div>
    </section>
  );
}
