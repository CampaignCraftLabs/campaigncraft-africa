import { ArrowUpRight, Compass, ShieldCheck, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";

import icon from "../../../assets/logos/campaigncraft-icon.png";
import Reveal from "../../../components/common/Reveal";
import { ROUTES } from "../../../data/siteNavigation";
import "./AboutHero.css";

const heroSignals = [
  { icon: Compass, label: "Clarity" },
  { icon: UsersRound, label: "Participation" },
  { icon: ShieldCheck, label: "Public trust" },
];

export default function AboutHero() {
  return (
    <section className="about-hero" aria-labelledby="about-hero-title">
      <div className="container about-hero__container">
        <Reveal className="about-hero__copy" amount={0.1}>
          <nav className="about-hero__breadcrumb" aria-label="Breadcrumb">
            <Link to={ROUTES.home}>Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">About</span>
          </nav>

          <p className="eyebrow about-hero__eyebrow">About CampaignCraft Africa</p>
          <h1 id="about-hero-title">Turning vision into public trust.</h1>
          <p className="about-hero__lead">
            CampaignCraft Africa is a strategic digital campaign and public
            communications consultancy helping leaders, campaigns, public
            institutions and purpose-driven organisations communicate clearly,
            engage people responsibly and build public trust.
          </p>

          <div className="about-hero__actions">
            <Link className="button button--accent" to={ROUTES.services}>
              Explore Our Services
              <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
            <Link className="button button--hero-ghost" to={ROUTES.craftMethod}>
              View the CRAFT Method™
            </Link>
          </div>
        </Reveal>

        <Reveal className="about-hero__visual" delay={0.08} amount={0.1}>
          <div className="about-hero__orb" aria-hidden="true" />
          <div className="about-hero__brand-mark" aria-hidden="true">
            <img src={icon} alt="" />
          </div>

          <div className="about-hero__positioning">
            <p>Our positioning</p>
            <blockquote>
              A trusted campaign strategy and public communications partner—not
              a propaganda unit or an ordinary posting agency.
            </blockquote>
          </div>

          <ul className="about-hero__signals" aria-label="Our intended outcomes">
            {heroSignals.map(({ icon: SignalIcon, label }) => (
              <li key={label}>
                <SignalIcon aria-hidden="true" size={18} strokeWidth={1.8} />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
