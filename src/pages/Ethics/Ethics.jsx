import usePageMeta from "../../hooks/usePageMeta";
import ClientAcceptance from "./components/ClientAcceptance";
import CrisisConduct from "./components/CrisisConduct";
import DataStandards from "./components/DataStandards";
import EthicsCTA from "./components/EthicsCTA";
import EthicsHero from "./components/EthicsHero";
import ProhibitedPractices from "./components/ProhibitedPractices";
import ResponsibleAI from "./components/ResponsibleAI";
import ResponsiblePrinciples from "./components/ResponsiblePrinciples";
import StandardsEnforcement from "./components/StandardsEnforcement";
import "./Ethics.css";

export default function Ethics() {
  usePageMeta({
    title: "Ethics and Standards | CampaignCraft Africa",
    description:
      "Read CampaignCraft Africa’s standards for truthful communication, responsible data, artificial intelligence, crisis conduct and ethical client acceptance.",
  });

  return (
    <div className="ethics-page">
      <EthicsHero />
      <ResponsiblePrinciples />
      <ProhibitedPractices />
      <DataStandards />
      <ResponsibleAI />
      <CrisisConduct />
      <ClientAcceptance />
      <StandardsEnforcement />
      <EthicsCTA />
    </div>
  );
}
