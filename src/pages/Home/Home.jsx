import CampaignAuditCTA from "../../components/sections/CampaignAuditCTA";
import ConceptWork from "../../components/sections/ConceptWork";
import CoreServices from "../../components/sections/CoreServices";
import CraftMethod from "../../components/sections/CraftMethod";
import EthicalCommitment from "../../components/sections/EthicalCommitment";
import FinalCTA from "../../components/sections/FinalCTA";
import Hero from "../../components/sections/Hero";
import ProblemsWeSolve from "../../components/sections/ProblemsWeSolve";
import TrustStatement from "../../components/sections/TrustStatement";
import WhoWeServe from "../../components/sections/WhoWeServe";
import WhyCampaignCraft from "../../components/sections/WhyCampaignCraft";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-page">
      <Hero />
      <TrustStatement />
      <ProblemsWeSolve />
      <CoreServices />
      <CraftMethod />
      <WhoWeServe />
      <CampaignAuditCTA />
      <WhyCampaignCraft />
      <ConceptWork />
      <EthicalCommitment />
      <FinalCTA />
    </div>
  );
}
