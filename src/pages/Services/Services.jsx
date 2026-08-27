import usePageMeta from "../../hooks/usePageMeta";
import ServicesApproach from "./components/ServicesApproach";
import ServicesCTA from "./components/ServicesCTA";
import ServicesEngagementModels from "./components/ServicesEngagementModels";
import ServicesHero from "./components/ServicesHero";
import ServicesPracticeAreas from "./components/ServicesPracticeAreas";
import ServicesPathways from "./components/ServicesPathways";
import "./Services.css";

export default function Services() {
  usePageMeta({
    title: "Services | CampaignCraft Africa",
    description:
      "Explore CampaignCraft Africa's connected services across campaign strategy, digital communications, creative production, technology, reputation support and analytics.",
  });

  return (
    <div className="services-page">
      <ServicesHero />
      <ServicesPathways />
      <ServicesPracticeAreas />
      <ServicesEngagementModels />
      <ServicesApproach />
      <ServicesCTA />
    </div>
  );
}
