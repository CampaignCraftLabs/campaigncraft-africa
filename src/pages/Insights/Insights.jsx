import usePageMeta from "../../hooks/usePageMeta";
import EditorialStandard from "./components/EditorialStandard";
import InsightsCTA from "./components/InsightsCTA";
import InsightsHero from "./components/InsightsHero";
import InsightsLibrary from "./components/InsightsLibrary";
import "./Insights.css";

export default function Insights() {
  usePageMeta({
    title: "Insights | CampaignCraft Africa",
    description:
      "Strategic perspectives on campaign clarity, ethical communication, digital engagement, technology and performance intelligence across Africa.",
    canonicalPath: "/insights",
  });

  return (
    <div className="insights-page">
      <InsightsHero />
      <InsightsLibrary />
      <EditorialStandard />
      <InsightsCTA />
    </div>
  );
}
