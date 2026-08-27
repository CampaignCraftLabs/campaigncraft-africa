import usePageMeta from "../../hooks/usePageMeta";
import AboutCraft from "./components/AboutCraft";
import AboutCTA from "./components/AboutCTA";
import AboutHero from "./components/AboutHero";
import AboutStory from "./components/AboutStory";
import BrandPrinciples from "./components/BrandPrinciples";
import EthicalPositioning from "./components/EthicalPositioning";
import MissionVision from "./components/MissionVision";
import "./About.css";

export default function About() {
  usePageMeta({
    title: "About CampaignCraft Africa | Strategy. Stories. Trust.",
    description:
      "Learn how CampaignCraft Africa combines strategy, communication, creative media, technology and ethical standards to turn vision into public trust.",
  });

  return (
    <div className="about-page">
      <AboutHero />
      <AboutStory />
      <MissionVision />
      <BrandPrinciples />
      <AboutCraft />
      <EthicalPositioning />
      <AboutCTA />
    </div>
  );
}
