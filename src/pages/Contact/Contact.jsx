import { useSearchParams } from "react-router-dom";

import { VALID_CONTACT_ENQUIRY_VALUES } from "../../data/contactContent";
import usePageMeta from "../../hooks/usePageMeta";
import ContactHero from "./components/ContactHero";
import ContactPrivacy from "./components/ContactPrivacy";
import ContactRequestForm from "./components/ContactRequestForm";
import ContactSuitability from "./components/ContactSuitability";
import EnquiryPathways from "./components/EnquiryPathways";
import "./Contact.css";

export default function Contact() {
  const [searchParams] = useSearchParams();
  const requestedEnquiry = searchParams.get("enquiry") ?? "";
  const initialEnquiry = VALID_CONTACT_ENQUIRY_VALUES.includes(requestedEnquiry)
    ? requestedEnquiry
    : "";

  usePageMeta({
    title: "Contact | CampaignCraft Africa",
    description:
      "Contact CampaignCraft Africa about campaign strategy, digital communications, training, crisis support, partnerships or a responsible public communication mandate.",
  });

  return (
    <div className="contact-page">
      <ContactHero />
      <EnquiryPathways />
      <ContactSuitability />
      <ContactPrivacy />
      <ContactRequestForm
        key={initialEnquiry || "unselected"}
        initialEnquiry={initialEnquiry}
      />
    </div>
  );
}
