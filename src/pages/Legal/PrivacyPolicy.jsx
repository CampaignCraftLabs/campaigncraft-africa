import { PRIVACY_POLICY } from "../../data/legalContent";
import LegalPage from "./LegalPage";

export default function PrivacyPolicy() {
  return <LegalPage document={PRIVACY_POLICY} />;
}
