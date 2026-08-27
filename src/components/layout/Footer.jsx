import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import icon from "../../assets/logos/campaigncraft-icon.png";
import {
  FOOTER_NAVIGATION,
  ROUTES,
} from "../../data/siteNavigation";
import "./Footer.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__main">
        <div className="footer__brand-column">
          <Link className="footer__brand" to={ROUTES.home} aria-label="CampaignCraft Africa home">
            <img src={icon} alt="" aria-hidden="true" />
            <span className="footer__brand-lockup">
              <strong>
                Campaign<span>Craft</span>
              </strong>
              <small>Africa</small>
            </span>
          </Link>

          <p className="footer__promise">Turning vision into public trust.</p>
          <p className="footer__description">
            Strategic digital campaign and public communications consultancy for
            lawful, purpose-driven leaders and organisations across Africa.
          </p>
          <Link className="footer__audit-link" to={ROUTES.campaignAudit}>
            Request a Campaign Clarity Audit
            <ArrowUpRight aria-hidden="true" size={18} />
          </Link>
        </div>

        <div className="footer__navigation">
          {FOOTER_NAVIGATION.map((group) => {
            const headingId = `footer-${group.title.toLowerCase().replaceAll(" ", "-")}`;

            return (
              <nav key={group.title} aria-labelledby={headingId}>
                <h2 id={headingId}>{group.title}</h2>
                <ul>
                  {group.links.map((link) => (
                    <li key={`${link.label}-${link.to}`}>
                      <Link to={link.to}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            );
          })}
        </div>
      </div>

      <div className="footer__ethics">
        <div className="container footer__ethics-inner">
          <p>
            Strategy before activity. Trust before attention. Ethics before
            victory.
          </p>
          <Link to={ROUTES.ethics}>Read our ethical standards</Link>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {currentYear} CampaignCraft Africa. All rights reserved.</p>
        <div className="footer__legal" aria-label="Legal links">
          <Link to={ROUTES.privacy}>Privacy Policy</Link>
          <Link to={ROUTES.terms}>Terms of Use</Link>
        </div>
        <p className="footer__tagline">Strategy. Stories. Trust.</p>
      </div>
    </footer>
  );
}
