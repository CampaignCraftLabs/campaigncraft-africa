import {
  ArrowDownRight,
  ArrowUpRight,
  Shield,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import Breadcrumbs from "../../../components/ui/Breadcrumbs";
import { ETHICS_HERO_TESTS } from "../../../data/ethicsContent";
import { ROUTES } from "../../../data/siteNavigation";
import "./EthicsHero.css";

export default function EthicsHero() {
  return (
    <section className="ethics-hero" aria-labelledby="ethics-page-title">
      <div className="container ethics-hero__grid">
        <div className="ethics-hero__content">
          <Breadcrumbs
            theme="dark"
            items={[
              { label: "Home", to: ROUTES.home },
              { label: "Ethics and Standards" },
            ]}
          />

          <Reveal>
            <p className="eyebrow ethics-hero__eyebrow">
              Responsible public communication
            </p>
            <h1 id="ethics-page-title">
              Trust is not a campaign tactic. It is the standard.
            </h1>
            <p className="ethics-hero__lead">
              CampaignCraft Africa helps lawful clients communicate with
              discipline and public purpose. We will not trade truth, human
              dignity, privacy or public safety for attention or advantage.
            </p>
          </Reveal>

          <Reveal className="ethics-hero__actions" delay={0.08}>
            <a className="button button--accent" href="#responsible-communication">
              Read Our Standards
              <ArrowDownRight aria-hidden="true" size={18} />
            </a>
            <Link className="ethics-hero__text-link" to={ROUTES.campaignAudit}>
              Request an Ethical Readiness Review
              <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
          </Reveal>

          <Reveal className="ethics-hero__boundary" delay={0.12}>
            <ShieldCheck aria-hidden="true" size={21} />
            <p>
              We do not guarantee election victory, virality, public
              acceptance, nomination or media coverage—and we do not support
              winning at all costs.
            </p>
          </Reveal>
        </div>

        <Reveal className="ethics-hero__standard" delay={0.12} amount={0.1}>
          <div className="ethics-hero__standard-header">
            <span className="ethics-hero__standard-icon" aria-hidden="true">
              <Shield size={28} />
            </span>
            <div>
              <p>CampaignCraft Public Trust Standard</p>
              <span>Applied across every CRAFT phase</span>
            </div>
          </div>

          <p className="ethics-hero__standard-copy">
            Every recommendation, message, platform decision and report is
            tested against six questions.
          </p>

          <ol className="ethics-hero__tests">
            {ETHICS_HERO_TESTS.map((test, index) => (
              <li key={test}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <p>{test}</p>
              </li>
            ))}
          </ol>

          <div className="ethics-hero__standard-footer">
            <span aria-hidden="true" />
            <p>Strategy. Stories. Trust.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
