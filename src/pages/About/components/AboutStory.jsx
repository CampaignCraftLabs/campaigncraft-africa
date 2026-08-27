import { Layers3, MessageSquareText, SearchCheck, Workflow } from "lucide-react";

import Reveal from "../../../components/common/Reveal";
import SectionHeader from "../../../components/ui/SectionHeader";
import { ABOUT_CAPABILITIES } from "../../../data/aboutContent";
import "./AboutStory.css";

const capabilityIcons = [SearchCheck, MessageSquareText, Layers3, Workflow];

export default function AboutStory() {
  return (
    <section className="about-story section-block" aria-labelledby="about-story-title">
      <div className="container">
        <div className="about-story__layout">
          <Reveal className="about-story__heading">
            <SectionHeader
              eyebrow="Why we exist"
              title="Good ideas cannot build trust when the communication around them is fragmented."
              description="Many campaigns possess vision, ambition and committed people, but lack the structure required to explain priorities consistently, organise digital activity responsibly and turn public response into better decisions."
              titleId="about-story-title"
            />
          </Reveal>

          <Reveal className="about-story__narrative" delay={0.08}>
            <p>
              CampaignCraft Africa exists to close that gap. We bring together
              strategy, communication, creative media and technology to create
              organised, ethical and measurable public campaigns.
            </p>
            <p>
              We do more than manage social-media pages. We clarify objectives,
              research the public environment, develop message systems, produce
              credible content, organise channels, support community engagement
              and convert campaign performance into useful leadership decisions.
            </p>

            <blockquote>
              Effective campaigns are not built on noise. They are built on
              strategy, authentic stories and consistent credibility.
            </blockquote>
          </Reveal>
        </div>

        <div className="about-story__capabilities" aria-label="What we bring together">
          {ABOUT_CAPABILITIES.map((capability, index) => {
            const CapabilityIcon = capabilityIcons[index];

            return (
              <Reveal
                className="about-story__capability"
                delay={Math.min(index * 0.05, 0.18)}
                key={capability}
              >
                <span aria-hidden="true">
                  <CapabilityIcon size={21} strokeWidth={1.8} />
                </span>
                <p>{capability}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
