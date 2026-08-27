import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import {
  AUDIT_CHALLENGE_OPTIONS,
  CAMPAIGN_STAGES,
  ORGANISATION_TYPES,
} from "../../../data/auditContent";
import { ROUTES } from "../../../data/siteNavigation";
import { submitAuditRequest } from "../../../services/auditRequests";
import "./AuditRequestForm.css";

const INITIAL_FORM = Object.freeze({
  fullName: "",
  workEmail: "",
  phone: "",
  organisationName: "",
  organisationType: "",
  affiliation: "",
  mandate: "",
  geography: "",
  timeline: "",
  campaignStage: "",
  primaryChallenge: "",
  next90Days: "",
  challenges: [],
  platforms: "",
  authorityConfirmed: false,
  accurateInformationConfirmed: false,
  ethicalUseConfirmed: false,
  noGuaranteeConfirmed: false,
  privacyConsent: false,
  website: "",
});

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values) {
  const errors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = "Enter your full name.";
  }

  if (!EMAIL_PATTERN.test(values.workEmail.trim())) {
    errors.workEmail = "Enter a valid work email address.";
  }

  if (values.organisationName.trim().length < 2) {
    errors.organisationName = "Enter the campaign or organisation name.";
  }

  if (!values.organisationType) {
    errors.organisationType = "Select the type of organisation or engagement.";
  }

  if (values.mandate.trim().length < 10) {
    errors.mandate = "Describe the office, cause, mandate or public objective.";
  }

  if (values.geography.trim().length < 2) {
    errors.geography = "Enter the geographic area or public scope.";
  }

  if (!values.timeline.trim()) {
    errors.timeline = "Enter the relevant campaign date or decision timeline.";
  }

  if (!values.campaignStage) {
    errors.campaignStage = "Select the current campaign or engagement stage.";
  }

  if (values.primaryChallenge.trim().length < 30) {
    errors.primaryChallenge =
      "Describe the main challenge in at least 30 characters.";
  }

  if (values.next90Days.trim().length < 30) {
    errors.next90Days =
      "Describe what success should look like in at least 30 characters.";
  }

  if (values.challenges.length === 0) {
    errors.challenges = "Select at least one area that needs review.";
  }

  if (!values.authorityConfirmed) {
    errors.authorityConfirmed =
      "Confirm that you have authority to request this audit.";
  }

  if (!values.accurateInformationConfirmed) {
    errors.accurateInformationConfirmed =
      "Confirm that information and evidence will be accurate and authorised.";
  }

  if (!values.ethicalUseConfirmed) {
    errors.ethicalUseConfirmed =
      "Confirm that the request does not involve prohibited practices.";
  }

  if (!values.noGuaranteeConfirmed) {
    errors.noGuaranteeConfirmed =
      "Confirm that you understand public and political outcomes cannot be guaranteed.";
  }

  if (!values.privacyConsent) {
    errors.privacyConsent =
      "Consent is required to review and respond to this request.";
  }

  return errors;
}

function FieldError({ id, message }) {
  if (!message) {
    return null;
  }

  return (
    <p className="audit-form__field-error" id={id}>
      <AlertCircle aria-hidden="true" size={15} />
      {message}
    </p>
  );
}

function describedBy(...ids) {
  const value = ids.filter(Boolean).join(" ");
  return value || undefined;
}

export default function AuditRequestForm() {
  const [values, setValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [submissionMessage, setSubmissionMessage] = useState("");
  const errorSummaryRef = useRef(null);
  const statusRef = useRef(null);
  const abortControllerRef = useRef(null);

  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      errorSummaryRef.current?.focus();
    }
  }, [errors]);

  useEffect(() => {
    if (status === "success" || status === "error") {
      statusRef.current?.focus();
    }
  }, [status]);

  useEffect(
    () => () => {
      abortControllerRef.current?.abort();
    },
    [],
  );

  const updateField = (event) => {
    const { name, type, value, checked } = event.target;
    const nextValue = type === "checkbox" ? checked : value;

    setValues((current) => ({ ...current, [name]: nextValue }));
    setErrors((current) => {
      if (!current[name]) {
        return current;
      }

      const nextErrors = { ...current };
      delete nextErrors[name];
      return nextErrors;
    });
  };

  const updateChallenge = (event) => {
    const { checked, value } = event.target;

    setValues((current) => ({
      ...current,
      challenges: checked
        ? [...current.challenges, value]
        : current.challenges.filter((item) => item !== value),
    }));

    setErrors((current) => {
      if (!current.challenges) {
        return current;
      }

      const nextErrors = { ...current };
      delete nextErrors.challenges;
      return nextErrors;
    });
  };

  const submitForm = async (event) => {
    event.preventDefault();

    if (values.website) {
      setStatus("success");
      setSubmissionMessage(
        "Thank you. Your Campaign Clarity Audit request has been received.",
      );
      return;
    }

    const nextErrors = validateForm(values);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("idle");
      setSubmissionMessage("");
      return;
    }

    setErrors({});
    setStatus("submitting");
    setSubmissionMessage("");

    abortControllerRef.current?.abort();
    abortControllerRef.current = new AbortController();

    const payload = {
      source: "campaign-clarity-audit-page",
      contact: {
        fullName: values.fullName.trim(),
        workEmail: values.workEmail.trim(),
        phone: values.phone.trim() || null,
      },
      engagement: {
        organisationName: values.organisationName.trim(),
        organisationType: values.organisationType,
        affiliation: values.affiliation.trim() || null,
        mandate: values.mandate.trim(),
        geography: values.geography.trim(),
        timeline: values.timeline.trim(),
        campaignStage: values.campaignStage,
        primaryChallenge: values.primaryChallenge.trim(),
        next90Days: values.next90Days.trim(),
        reviewAreas: values.challenges,
        platforms: values.platforms.trim() || null,
      },
      confirmations: {
        authority: values.authorityConfirmed,
        accurateInformation: values.accurateInformationConfirmed,
        ethicalUse: values.ethicalUseConfirmed,
        noGuarantee: values.noGuaranteeConfirmed,
        privacyConsent: values.privacyConsent,
      },
    };

    try {
      await submitAuditRequest(payload, {
        signal: abortControllerRef.current.signal,
      });

      setStatus("success");
      setSubmissionMessage(
        "Your request has been submitted for fit, ethics and scope review. CampaignCraft Africa will use the details provided to determine the appropriate next step.",
      );
      setValues(INITIAL_FORM);
    } catch (error) {
      if (error.name === "AbortError") {
        return;
      }

      setStatus("error");
      setSubmissionMessage(
        "We could not send your request at this time. Please try again or use the Contact page to start a conversation.",
      );
    }
  };

  const errorEntries = Object.entries(errors);
  const isSubmitting = status === "submitting";

  return (
    <section
      className="audit-request section-block"
      id="request-audit"
      aria-labelledby="audit-request-title"
    >
      <div className="container audit-request__layout">
        <Reveal className="audit-request__aside">
          <p className="eyebrow">Request a Campaign Clarity Audit</p>
          <h2 id="audit-request-title">
            Give us enough context to assess fit, scope and the responsible next
            step.
          </h2>
          <p className="audit-request__lead">
            This is a qualification request—not the full discovery
            questionnaire. Please provide accurate, authorised information and
            avoid including passwords, sensitive personal data or confidential
            material at this stage.
          </p>

          <div className="audit-request__next">
            <h3>What happens next</h3>
            <ol>
              <li>
                <span>01</span>
                <p>We review professional fit, ethics and potential conflicts.</p>
              </li>
              <li>
                <span>02</span>
                <p>We clarify scope, decision-makers, fee and timeline.</p>
              </li>
              <li>
                <span>03</span>
                <p>Approved engagements receive the discovery and evidence request.</p>
              </li>
            </ol>
          </div>

          <div className="audit-request__privacy-note">
            <ShieldCheck aria-hidden="true" size={20} />
            <p>
              Share only information you are authorised to provide. Detailed
              files and account access should be transferred through an
              approved secure process after scope confirmation.
            </p>
          </div>
        </Reveal>

        <Reveal className="audit-form-shell" delay={0.06} amount={0.08}>
          {errorEntries.length > 0 ? (
            <div
              className="audit-form__error-summary"
              ref={errorSummaryRef}
              role="alert"
              tabIndex={-1}
            >
              <div>
                <AlertCircle aria-hidden="true" size={22} />
                <h3>Please review the highlighted fields.</h3>
              </div>
              <ul>
                {errorEntries.map(([field, message]) => (
                  <li key={field}>
                    <a href={`#audit-${field}`}>{message}</a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {status === "success" ? (
            <div
              className="audit-form__status audit-form__status--success"
              ref={statusRef}
              role="status"
              tabIndex={-1}
            >
              <CheckCircle2 aria-hidden="true" size={34} />
              <p className="eyebrow">Request received</p>
              <h3>Thank you for beginning with clarity.</h3>
              <p>{submissionMessage}</p>
              <Link className="button button--primary" to={ROUTES.craftMethod}>
                Explore the CRAFT Method™
                <ArrowRight aria-hidden="true" size={18} />
              </Link>
            </div>
          ) : (
            <form className="audit-form" noValidate onSubmit={submitForm}>
              <div className="audit-form__heading">
                <p>Campaign Clarity Audit request</p>
                <span>Fields marked * are required</span>
              </div>

              {status === "error" ? (
                <div
                  className="audit-form__status audit-form__status--error"
                  ref={statusRef}
                  role="alert"
                  tabIndex={-1}
                >
                  <AlertCircle aria-hidden="true" size={22} />
                  <div>
                    <h3>Submission was not completed.</h3>
                    <p>{submissionMessage}</p>
                    <Link to={ROUTES.contact}>Go to the Contact page</Link>
                  </div>
                </div>
              ) : null}

              <fieldset className="audit-form__section">
                <legend>1. Contact and authority</legend>
                <div className="audit-form__grid">
                  <div className="audit-form__field">
                    <label htmlFor="audit-fullName">Full name *</label>
                    <input
                      id="audit-fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={values.fullName}
                      onChange={updateField}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={describedBy(
                        errors.fullName && "audit-fullName-error",
                      )}
                    />
                    <FieldError
                      id="audit-fullName-error"
                      message={errors.fullName}
                    />
                  </div>

                  <div className="audit-form__field">
                    <label htmlFor="audit-workEmail">Work email *</label>
                    <input
                      id="audit-workEmail"
                      name="workEmail"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      value={values.workEmail}
                      onChange={updateField}
                      aria-invalid={Boolean(errors.workEmail)}
                      aria-describedby={describedBy(
                        errors.workEmail && "audit-workEmail-error",
                      )}
                    />
                    <FieldError
                      id="audit-workEmail-error"
                      message={errors.workEmail}
                    />
                  </div>

                  <div className="audit-form__field">
                    <label htmlFor="audit-phone">Phone or WhatsApp</label>
                    <input
                      id="audit-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      value={values.phone}
                      onChange={updateField}
                    />
                  </div>

                  <div className="audit-form__field">
                    <label htmlFor="audit-organisationName">
                      Campaign or organisation name *
                    </label>
                    <input
                      id="audit-organisationName"
                      name="organisationName"
                      type="text"
                      autoComplete="organization"
                      value={values.organisationName}
                      onChange={updateField}
                      aria-invalid={Boolean(errors.organisationName)}
                      aria-describedby={describedBy(
                        errors.organisationName &&
                          "audit-organisationName-error",
                      )}
                    />
                    <FieldError
                      id="audit-organisationName-error"
                      message={errors.organisationName}
                    />
                  </div>

                  <div className="audit-form__field audit-form__field--wide">
                    <label htmlFor="audit-organisationType">
                      Organisation or engagement type *
                    </label>
                    <select
                      id="audit-organisationType"
                      name="organisationType"
                      value={values.organisationType}
                      onChange={updateField}
                      aria-invalid={Boolean(errors.organisationType)}
                      aria-describedby={describedBy(
                        errors.organisationType &&
                          "audit-organisationType-error",
                      )}
                    >
                      <option value="">Select one</option>
                      {ORGANISATION_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    <FieldError
                      id="audit-organisationType-error"
                      message={errors.organisationType}
                    />
                  </div>

                  <div className="audit-form__field audit-form__field--wide">
                    <label htmlFor="audit-affiliation">
                      Political party, institution or affiliation, where applicable
                    </label>
                    <input
                      id="audit-affiliation"
                      name="affiliation"
                      type="text"
                      value={values.affiliation}
                      onChange={updateField}
                    />
                  </div>
                </div>
              </fieldset>

              <fieldset className="audit-form__section">
                <legend>2. Mandate and context</legend>
                <div className="audit-form__grid">
                  <div className="audit-form__field audit-form__field--wide">
                    <label htmlFor="audit-mandate">
                      Office, cause, mandate or public objective *
                    </label>
                    <textarea
                      id="audit-mandate"
                      name="mandate"
                      rows="3"
                      value={values.mandate}
                      onChange={updateField}
                      aria-invalid={Boolean(errors.mandate)}
                      aria-describedby={describedBy(
                        "audit-mandate-help",
                        errors.mandate && "audit-mandate-error",
                      )}
                    />
                    <p className="audit-form__help" id="audit-mandate-help">
                      Explain what the campaign or engagement is trying to achieve.
                    </p>
                    <FieldError
                      id="audit-mandate-error"
                      message={errors.mandate}
                    />
                  </div>

                  <div className="audit-form__field">
                    <label htmlFor="audit-geography">
                      Geographic area or public scope *
                    </label>
                    <input
                      id="audit-geography"
                      name="geography"
                      type="text"
                      value={values.geography}
                      onChange={updateField}
                      aria-invalid={Boolean(errors.geography)}
                      aria-describedby={describedBy(
                        errors.geography && "audit-geography-error",
                      )}
                    />
                    <FieldError
                      id="audit-geography-error"
                      message={errors.geography}
                    />
                  </div>

                  <div className="audit-form__field">
                    <label htmlFor="audit-timeline">
                      Relevant date or decision timeline *
                    </label>
                    <input
                      id="audit-timeline"
                      name="timeline"
                      type="text"
                      placeholder="For example: launch in October 2026"
                      value={values.timeline}
                      onChange={updateField}
                      aria-invalid={Boolean(errors.timeline)}
                      aria-describedby={describedBy(
                        errors.timeline && "audit-timeline-error",
                      )}
                    />
                    <FieldError
                      id="audit-timeline-error"
                      message={errors.timeline}
                    />
                  </div>

                  <div className="audit-form__field audit-form__field--wide">
                    <label htmlFor="audit-campaignStage">
                      Current campaign or engagement stage *
                    </label>
                    <select
                      id="audit-campaignStage"
                      name="campaignStage"
                      value={values.campaignStage}
                      onChange={updateField}
                      aria-invalid={Boolean(errors.campaignStage)}
                      aria-describedby={describedBy(
                        errors.campaignStage && "audit-campaignStage-error",
                      )}
                    >
                      <option value="">Select one</option>
                      {CAMPAIGN_STAGES.map((stage) => (
                        <option key={stage} value={stage}>
                          {stage}
                        </option>
                      ))}
                    </select>
                    <FieldError
                      id="audit-campaignStage-error"
                      message={errors.campaignStage}
                    />
                  </div>
                </div>
              </fieldset>

              <fieldset className="audit-form__section">
                <legend>3. Readiness and priorities</legend>
                <div className="audit-form__grid">
                  <div className="audit-form__field audit-form__field--wide">
                    <label htmlFor="audit-primaryChallenge">
                      What is the most important communication or campaign challenge? *
                    </label>
                    <textarea
                      id="audit-primaryChallenge"
                      name="primaryChallenge"
                      rows="4"
                      value={values.primaryChallenge}
                      onChange={updateField}
                      aria-invalid={Boolean(errors.primaryChallenge)}
                      aria-describedby={describedBy(
                        "audit-primaryChallenge-help",
                        errors.primaryChallenge &&
                          "audit-primaryChallenge-error",
                      )}
                    />
                    <p
                      className="audit-form__help"
                      id="audit-primaryChallenge-help"
                    >
                      Include known weaknesses, public misunderstandings, risks or
                      decisions that are currently blocking progress.
                    </p>
                    <FieldError
                      id="audit-primaryChallenge-error"
                      message={errors.primaryChallenge}
                    />
                  </div>

                  <div className="audit-form__field audit-form__field--wide">
                    <label htmlFor="audit-next90Days">
                      What should success look like over the next 90 days? *
                    </label>
                    <textarea
                      id="audit-next90Days"
                      name="next90Days"
                      rows="4"
                      value={values.next90Days}
                      onChange={updateField}
                      aria-invalid={Boolean(errors.next90Days)}
                      aria-describedby={describedBy(
                        errors.next90Days && "audit-next90Days-error",
                      )}
                    />
                    <FieldError
                      id="audit-next90Days-error"
                      message={errors.next90Days}
                    />
                  </div>

                  <div
                    className="audit-form__field audit-form__field--wide"
                    id="audit-challenges"
                  >
                    <span
                      className="audit-form__group-label"
                      id="audit-challenges-label"
                    >
                      Which areas most need review? *
                    </span>
                    <div
                      className="audit-form__checks"
                      role="group"
                      aria-labelledby="audit-challenges-label"
                      aria-invalid={Boolean(errors.challenges)}
                      aria-describedby={describedBy(
                        errors.challenges && "audit-challenges-error",
                      )}
                    >
                      {AUDIT_CHALLENGE_OPTIONS.map((option, index) => (
                        <label key={option}>
                          <input
                            id={`audit-challenge-${index}`}
                            name="challenges"
                            type="checkbox"
                            value={option}
                            checked={values.challenges.includes(option)}
                            onChange={updateChallenge}
                          />
                          <span>{option}</span>
                        </label>
                      ))}
                    </div>
                    <FieldError
                      id="audit-challenges-error"
                      message={errors.challenges}
                    />
                  </div>

                  <div className="audit-form__field audit-form__field--wide">
                    <label htmlFor="audit-platforms">
                      Current official platforms or communication channels
                    </label>
                    <textarea
                      id="audit-platforms"
                      name="platforms"
                      rows="3"
                      placeholder="List public website and official channels. Do not include passwords."
                      value={values.platforms}
                      onChange={updateField}
                    />
                  </div>
                </div>
              </fieldset>

              <fieldset className="audit-form__section">
                <legend>4. Ethics, authority and consent</legend>
                <div className="audit-form__confirmations">
                  <div id="audit-authorityConfirmed">
                    <label>
                      <input
                        name="authorityConfirmed"
                        type="checkbox"
                        checked={values.authorityConfirmed}
                        onChange={updateField}
                        aria-invalid={Boolean(errors.authorityConfirmed)}
                        aria-describedby={describedBy(
                          errors.authorityConfirmed &&
                            "audit-authorityConfirmed-error",
                        )}
                      />
                      <span>
                        I have authority to request this audit or am acting with
                        the knowledge of an authorised decision-maker. *
                      </span>
                    </label>
                    <FieldError
                      id="audit-authorityConfirmed-error"
                      message={errors.authorityConfirmed}
                    />
                  </div>

                  <div id="audit-accurateInformationConfirmed">
                    <label>
                      <input
                        name="accurateInformationConfirmed"
                        type="checkbox"
                        checked={values.accurateInformationConfirmed}
                        onChange={updateField}
                        aria-invalid={Boolean(
                          errors.accurateInformationConfirmed,
                        )}
                        aria-describedby={describedBy(
                          errors.accurateInformationConfirmed &&
                            "audit-accurateInformationConfirmed-error",
                        )}
                      />
                      <span>
                        Information and evidence supplied will be accurate,
                        lawful and authorised for review. *
                      </span>
                    </label>
                    <FieldError
                      id="audit-accurateInformationConfirmed-error"
                      message={errors.accurateInformationConfirmed}
                    />
                  </div>

                  <div id="audit-ethicalUseConfirmed">
                    <label>
                      <input
                        name="ethicalUseConfirmed"
                        type="checkbox"
                        checked={values.ethicalUseConfirmed}
                        onChange={updateField}
                        aria-invalid={Boolean(errors.ethicalUseConfirmed)}
                        aria-describedby={describedBy(
                          errors.ethicalUseConfirmed &&
                            "audit-ethicalUseConfirmed-error",
                        )}
                      />
                      <span>
                        This request does not involve misinformation, deepfakes,
                        intimidation, hate, impersonation, harassment, stolen
                        data or other prohibited practices. *
                      </span>
                    </label>
                    <FieldError
                      id="audit-ethicalUseConfirmed-error"
                      message={errors.ethicalUseConfirmed}
                    />
                  </div>

                  <div id="audit-noGuaranteeConfirmed">
                    <label>
                      <input
                        name="noGuaranteeConfirmed"
                        type="checkbox"
                        checked={values.noGuaranteeConfirmed}
                        onChange={updateField}
                        aria-invalid={Boolean(errors.noGuaranteeConfirmed)}
                        aria-describedby={describedBy(
                          errors.noGuaranteeConfirmed &&
                            "audit-noGuaranteeConfirmed-error",
                        )}
                      />
                      <span>
                        I understand that CampaignCraft Africa does not guarantee
                        election victory, virality, public acceptance or media
                        coverage. *
                      </span>
                    </label>
                    <FieldError
                      id="audit-noGuaranteeConfirmed-error"
                      message={errors.noGuaranteeConfirmed}
                    />
                  </div>

                  <div id="audit-privacyConsent">
                    <label>
                      <input
                        name="privacyConsent"
                        type="checkbox"
                        checked={values.privacyConsent}
                        onChange={updateField}
                        aria-invalid={Boolean(errors.privacyConsent)}
                        aria-describedby={describedBy(
                          errors.privacyConsent && "audit-privacyConsent-error",
                        )}
                      />
                      <span>
                        I consent to CampaignCraft Africa reviewing this
                        information and contacting me about the request. See the{" "}
                        <Link to={ROUTES.privacy}>Privacy Policy</Link>. *
                      </span>
                    </label>
                    <FieldError
                      id="audit-privacyConsent-error"
                      message={errors.privacyConsent}
                    />
                  </div>
                </div>
              </fieldset>

              <div className="audit-form__honeypot" aria-hidden="true">
                <label htmlFor="audit-website">Website</label>
                <input
                  id="audit-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={updateField}
                />
              </div>

              <div className="audit-form__submit-row">
                <div>
                  <CheckCircle2 aria-hidden="true" size={19} />
                  <p>
                    Submission starts qualification. It does not create a client
                    relationship or confirm acceptance.
                  </p>
                </div>
                <button
                  className="button button--primary"
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span
                        className="audit-form__spinner"
                        aria-hidden="true"
                      />
                      Sending request…
                    </>
                  ) : (
                    <>
                      Submit Audit Request
                      <ArrowRight aria-hidden="true" size={18} />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
