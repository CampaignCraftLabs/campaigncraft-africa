import usePageMeta from "../../hooks/usePageMeta";
import AuditAssessmentAreas from "./components/AuditAssessmentAreas";
import AuditDeliverables from "./components/AuditDeliverables";
import AuditEthics from "./components/AuditEthics";
import AuditHero from "./components/AuditHero";
import AuditProcess from "./components/AuditProcess";
import AuditPurpose from "./components/AuditPurpose";
import AuditRequestForm from "./components/AuditRequestForm";
import AuditSuitability from "./components/AuditSuitability";
import "./CampaignAudit.css";

export default function CampaignAudit() {
  usePageMeta({
    title: "Campaign Clarity Audit | CampaignCraft Africa",
    description:
      "Request an evidence-informed Campaign Clarity Audit covering strategy, messaging, content, platforms, community, reputation, technology, data and measurement.",
  });

  return (
    <div className="campaign-audit-page">
      <AuditHero />
      <AuditPurpose />
      <AuditAssessmentAreas />
      <AuditProcess />
      <AuditDeliverables />
      <AuditSuitability />
      <AuditEthics />
      <AuditRequestForm />
    </div>
  );
}
