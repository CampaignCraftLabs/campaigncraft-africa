import { Route, Routes } from "react-router-dom";

import AppLayout from "../app/AppLayout";
import About from "../pages/About/About";
import Home from "../pages/Home/Home";
import InsightArticle from "../pages/InsightArticle/InsightArticle";
import Insights from "../pages/Insights/Insights";
import CampaignAudit from "../pages/CampaignAudit/CampaignAudit";
import CraftMethod from "../pages/CraftMethod/CraftMethod";
import Contact from "../pages/Contact/Contact";
import Ethics from "../pages/Ethics/Ethics";
import ServiceDetail from "../pages/ServiceDetail/ServiceDetail";
import Services from "../pages/Services/Services";
import PrivacyPolicy from "../pages/Legal/PrivacyPolicy";
import TermsOfUse from "../pages/Legal/TermsOfUse";
import NotFound from "../pages/System/NotFound";
import { ROUTES } from "../data/siteNavigation";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Home />} />
        <Route path={ROUTES.about} element={<About />} />
        <Route path={ROUTES.services} element={<Services />} />
        <Route path={ROUTES.craftMethod} element={<CraftMethod />} />
        <Route path={ROUTES.contact} element={<Contact />} />
        <Route path={ROUTES.campaignAudit} element={<CampaignAudit />} />
        <Route path={ROUTES.ethics} element={<Ethics />} />
        <Route path={ROUTES.insights} element={<Insights />} />
        <Route path={ROUTES.insightDetail} element={<InsightArticle />} />
        <Route path={ROUTES.serviceDetail} element={<ServiceDetail />} />

        <Route path={ROUTES.privacy} element={<PrivacyPolicy />} />
        <Route path={ROUTES.terms} element={<TermsOfUse />} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
