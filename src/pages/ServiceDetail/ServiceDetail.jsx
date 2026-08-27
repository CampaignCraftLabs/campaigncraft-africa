import { useParams } from "react-router-dom";

import usePageMeta from "../../hooks/usePageMeta";
import { getServiceBySlug } from "../../data/servicesContent";
import NotFound from "../System/NotFound";
import RelatedServices from "./components/RelatedServices";
import ServiceChallenges from "./components/ServiceChallenges";
import ServiceDeliverables from "./components/ServiceDeliverables";
import ServiceDetailCTA from "./components/ServiceDetailCTA";
import ServiceDetailHero from "./components/ServiceDetailHero";
import ServicePracticeAreas from "./components/ServicePracticeAreas";
import ServiceProcess from "./components/ServiceProcess";
import "./ServiceDetail.css";

export default function ServiceDetail() {
  const { serviceSlug } = useParams();
  const service = getServiceBySlug(serviceSlug);

  usePageMeta({
    title: service?.seo.title ?? "Service Not Found | CampaignCraft Africa",
    description:
      service?.seo.description ??
      "Explore CampaignCraft Africa's campaign strategy and public communications services.",
  });

  if (!service) {
    return <NotFound />;
  }

  return (
    <article className="service-detail-page">
      <ServiceDetailHero service={service} />
      <ServiceChallenges service={service} />
      <ServicePracticeAreas service={service} />
      <ServiceDeliverables service={service} />
      <ServiceProcess service={service} />
      <RelatedServices service={service} />
      <ServiceDetailCTA service={service} />
    </article>
  );
}
