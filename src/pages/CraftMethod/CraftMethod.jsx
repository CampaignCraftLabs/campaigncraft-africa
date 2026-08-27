import usePageMeta from "../../hooks/usePageMeta";
import ClientJourney from "./components/ClientJourney";
import CraftMethodCTA from "./components/CraftMethodCTA";
import CraftMethodHero from "./components/CraftMethodHero";
import CraftPhases from "./components/CraftPhases";
import MethodFoundation from "./components/MethodFoundation";
import TrustStandard from "./components/TrustStandard";
import "./CraftMethod.css";

export default function CraftMethod() {
  usePageMeta({
    title: "CRAFT Method™ | CampaignCraft Africa",
    description:
      "Explore CampaignCraft Africa's five-stage CRAFT Method™ for clarifying mandates, researching landscapes, architecting strategy, forging campaigns and transferring capability.",
  });

  return (
    <div className="craft-method-page">
      <CraftMethodHero />
      <MethodFoundation />
      <CraftPhases />
      <TrustStandard />
      <ClientJourney />
      <CraftMethodCTA />
    </div>
  );
}
