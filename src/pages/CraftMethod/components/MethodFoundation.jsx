import SectionHeader from "../../../components/ui/SectionHeader";
import Reveal from "../../../components/common/Reveal";
import { METHOD_PROMISES } from "../../../data/craftMethodContent";
import CraftIcon from "./CraftIcon";
import "./MethodFoundation.css";

export default function MethodFoundation() {
  return (
    <section
      className="method-foundation section-block"
      aria-labelledby="method-foundation-title"
    >
      <div className="container method-foundation__layout">
        <Reveal>
          <SectionHeader
            eyebrow="Why a method matters"
            title="A repeatable discipline—not a collection of disconnected tactics."
            description="Public campaigns become more credible when every decision can be traced back to a clear mandate, useful evidence, a coherent strategy and an accountable operating standard."
            titleId="method-foundation-title"
          />
        </Reveal>

        <div className="method-foundation__principle">
          <Reveal className="method-foundation__quote" delay={0.06}>
            <span aria-hidden="true">“</span>
            <p>We do not begin with content. We begin with clarity.</p>
            <small>CampaignCraft Africa operating principle</small>
          </Reveal>

          <div className="method-foundation__cards">
            {METHOD_PROMISES.map((promise, index) => (
              <Reveal
                className="method-foundation__card"
                key={promise.title}
                delay={index * 0.05}
              >
                <span className="method-foundation__icon">
                  <CraftIcon name={promise.icon} size={22} />
                </span>
                <h3>{promise.title}</h3>
                <p>{promise.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
