import { TERMS_OF_USE } from "../../data/legalContent";
import LegalPage from "./LegalPage";

export default function TermsOfUse() {
  return <LegalPage document={TERMS_OF_USE} />;
}
