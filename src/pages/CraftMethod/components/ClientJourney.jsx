import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import { CLIENT_JOURNEY } from "../../../data/craftMethodContent";
import CraftIcon from "./CraftIcon";
import "./ClientJourney.css";

export default function ClientJourney() {
  return (
    <section
      className="client-journey section-block"
      aria-labelledby="client-journey-title"
    >
      <div className="container client-journey__layout">
        <Reveal className="client-journey__intro">
          <SectionHeader
            eyebrow="The client journey"
            title="A collaborative process with visible decisions and clear ownership."
            description="The CRAFT Method™ works best when the client remains close to the mandate, evidence and approvals. We bring structure and senior guidance; the client brings authority, context and timely decisions."
            titleId="client-journey-title"
            theme="dark"
          />

          <div className="client-journey__agreement">
            <p>What the journey protects</p>
            <ul>
              <li>Clear authority and decision rights</li>
              <li>Documented evidence and recommendations</li>
              <li>Client-owned accounts, assets and data</li>
              <li>Knowledge transfer instead of dependency</li>
            </ul>
          </div>
        </Reveal>

        <ol className="client-journey__steps">
          {CLIENT_JOURNEY.map((step, index) => (
            <li key={step.title}>
              <Reveal className="client-journey__step" delay={(index % 2) * 0.05}>
                <div className="client-journey__marker">
                  <span>{step.number}</span>
                  <i aria-hidden="true" />
                </div>

                <article>
                  <span className="client-journey__icon">
                    <CraftIcon name={step.icon} size={21} />
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  <div className="client-journey__client-role">
                    <strong>Client contribution</strong>
                    <span>{step.clientRole}</span>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
