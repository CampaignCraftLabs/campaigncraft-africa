import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Info,
  Send,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import Reveal from "../../../components/common/Reveal";
import {
  CONTACT_FORM_ENQUIRY_TYPES,
  CONTACT_NEXT_STEPS,
  CONTACT_PREFERRED_CHANNELS,
  CONTACT_TIMELINES,
} from "../../../data/contactContent";
import { ROUTES } from "../../../data/siteNavigation";
import { submitContactRequest } from "../../../services/contactRequests";
import "./ContactRequestForm.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ERROR_TARGETS = Object.freeze({
  fullName: "contact-fullName",
  workEmail: "contact-workEmail",
  organisationName: "contact-organisationName",
  country: "contact-country",
  organisationWebsite: "contact-organisationWebsite",
  enquiryType: "contact-enquiryType",
  subject: "contact-subject",
  message: "contact-message",
  timeline: "contact-timeline",
  preferredContact: "contact-preferredContact",
  authorityConfirmed: "contact-authorityConfirmed",
  ethicalConfirmed: "contact-ethicalConfirmed",
  privacyConsent: "contact-privacyConsent",
});

function createInitialForm(initialEnquiry) {
  return {
    fullName: "",
    workEmail: "",
    phone: "",
    organisationName: "",
    roleTitle: "",
    country: "",
    organisationWebsite: "",
    enquiryType: initialEnquiry || "",
    subject: "",
    message: "",
    timeline: "",
    preferredContact: "",
    authorityConfirmed: false,
    ethicalConfirmed: false,
    privacyConsent: false,
    website: "",
  };
}

function isValidWebsite(value) {
  if (!value.trim()) {
    return true;
  }

  try {
    const candidate = value.includes("://") ? value : `https://${value}`;
    const url = new URL(candidate);

    return ["http:", "https:"].includes(url.protocol) && Boolean(url.hostname);
  } catch {
    return false;
  }
}

function validateForm(values) {
  const errors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = "Enter your full name.";
  }

  if (!EMAIL_PATTERN.test(values.workEmail.trim())) {
    errors.workEmail = "Enter a valid work email address.";
  }

  if (values.organisationName.trim().length < 2) {
    errors.organisationName = "Enter the organisation, campaign or institution name.";
  }

  if (values.country.trim().length < 2) {
    errors.country = "Enter the country or primary operating location.";
  }

  if (!isValidWebsite(values.organisationWebsite)) {
    errors.organisationWebsite = "Enter a valid website address or leave this field blank.";
  }

  if (!values.enquiryType) {
    errors.enquiryType = "Select the enquiry pathway that best matches your request.";
  }

  if (values.subject.trim().length < 5) {
    errors.subject = "Enter a clear subject for your enquiry.";
  }

  if (values.message.trim().length < 40) {
    errors.message = "Describe the mandate, context and requested next step in at least 40 characters.";
  }

  if (!values.timeline) {
    errors.timeline = "Select the relevant decision or response timeline.";
  }

  if (!values.preferredContact) {
    errors.preferredContact = "Select your preferred response channel.";
  }

  if (!values.authorityConfirmed) {
    errors.authorityConfirmed =
      "Confirm that you are authorised or have a legitimate reason to make this enquiry.";
  }

  if (!values.ethicalConfirmed) {
    errors.ethicalConfirmed =
      "Confirm that the information is accurate and the request does not involve prohibited practices.";
  }

  if (!values.privacyConsent) {
    errors.privacyConsent =
      "Consent is required for CampaignCraft Africa to review and respond to this enquiry.";
  }

  return errors;
}

function FieldError({ id, message }) {
  if (!message) {
    return null;
  }

  return (
    <p className="contact-form__field-error" id={id}>
      <AlertCircle aria-hidden="true" size={15} />
      {message}
    </p>
  );
}

function describedBy(...ids) {
  const value = ids.filter(Boolean).join(" ");
  return value || undefined;
}

export default function ContactRequestForm({ initialEnquiry = "" }) {
  const [values, setValues] = useState(() => createInitialForm(initialEnquiry));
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

  const clearFieldError = (name) => {
    setErrors((current) => {
      if (!current[name]) {
        return current;
      }

      const nextErrors = { ...current };
      delete nextErrors[name];
      return nextErrors;
    });
  };

  const updateField = (event) => {
    const { name, type, value, checked } = event.target;
    setValues((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
    clearFieldError(name);

    if (status === "error") {
      setStatus("idle");
      setSubmissionMessage("");
    }
  };

  const resetForm = () => {
    setValues(createInitialForm(initialEnquiry));
    setErrors({});
    setStatus("idle");
    setSubmissionMessage("");
  };

  const submitForm = async (event) => {
    event.preventDefault();

    if (values.website) {
      setStatus("success");
      setSubmissionMessage("Thank you. Your enquiry has been received.");
      return;
    }

    const nextErrors = validateForm(values);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("idle");
      return;
    }

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setErrors({});
    setStatus("submitting");
    setSubmissionMessage("");

    try {
      const response = await submitContactRequest(
        {
          fullName: values.fullName.trim(),
          workEmail: values.workEmail.trim(),
          phone: values.phone.trim(),
          organisationName: values.organisationName.trim(),
          roleTitle: values.roleTitle.trim(),
          country: values.country.trim(),
          organisationWebsite: values.organisationWebsite.trim(),
          enquiryType: values.enquiryType,
          subject: values.subject.trim(),
          message: values.message.trim(),
          timeline: values.timeline,
          preferredContact: values.preferredContact,
          confirmations: {
            authorityConfirmed: values.authorityConfirmed,
            ethicalConfirmed: values.ethicalConfirmed,
            privacyConsent: values.privacyConsent,
          },
        },
        { signal: controller.signal },
      );

      setSubmissionMessage(
        response?.message ||
          "Thank you. Your enquiry has been received for review and routing.",
      );
      setStatus("success");
    } catch (error) {
      if (error?.name === "AbortError") {
        return;
      }

      setSubmissionMessage(
        error instanceof Error
          ? error.message
          : "We could not submit your enquiry. Please try again.",
      );
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <section
        id="contact-form-success"
        className="contact-request section-block"
        aria-labelledby="contact-success-title"
      >
        <div className="container contact-request__success-shell">
          <div
            className="contact-form__status contact-form__status--success"
            ref={statusRef}
            role="status"
            tabIndex={-1}
          >
            <CheckCircle2 aria-hidden="true" size={48} />
            <p className="eyebrow">Enquiry submitted</p>
            <h2 id="contact-success-title">Your message is ready for review.</h2>
            <p>{submissionMessage}</p>
            <p className="contact-form__success-note">
              Submission does not guarantee acceptance or create a client
              engagement. We may request further information before proposing a
              next step.
            </p>
            <div className="contact-form__success-actions">
              <button className="button button--primary" type="button" onClick={resetForm}>
                Send Another Enquiry
              </button>
              <Link className="button button--secondary" to={ROUTES.ethics}>
                Review Our Standards
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="contact-form"
      className="contact-request section-block"
      aria-labelledby="contact-form-title"
    >
      <div className="container contact-request__layout">
        <Reveal className="contact-request__aside" amount={0.1}>
          <p className="eyebrow">Send an enquiry</p>
          <h2 id="contact-form-title">Give us enough context to route the conversation well.</h2>
          <p className="contact-request__lead">
            Use this form for service, crisis, training, partnership and general
            enquiries. For a structured readiness assessment, use the dedicated
            Campaign Clarity Audit request.
          </p>

          <div className="contact-request__next">
            <h3>What happens next</h3>
            <ol>
              {CONTACT_NEXT_STEPS.map((step, index) => (
                <li key={step.title}>
                  <span aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4>{step.title}</h4>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="contact-request__privacy-note">
            <ShieldCheck aria-hidden="true" size={21} />
            <p>
              Do not attach or paste confidential evidence, passwords, identity
              documents, banking details, hacked information or sensitive
              databases into this public form.
            </p>
          </div>
        </Reveal>

        <Reveal className="contact-form-shell" delay={0.06} amount={0.05}>
          <form
            className="contact-form"
            onSubmit={submitForm}
            noValidate
            aria-busy={status === "submitting"}
          >
            {Object.keys(errors).length > 0 ? (
              <div
                className="contact-form__error-summary"
                ref={errorSummaryRef}
                role="alert"
                tabIndex={-1}
              >
                <div>
                  <AlertCircle aria-hidden="true" size={21} />
                  <h3>Please review the highlighted fields.</h3>
                </div>
                <ul>
                  {Object.entries(errors).map(([name, message]) => (
                    <li key={name}>
                      <a href={`#${ERROR_TARGETS[name]}`}>{message}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="contact-form__heading">
              <p>CampaignCraft Africa Enquiry Form</p>
              <span>Fields marked * are required</span>
            </div>

            {status === "error" ? (
              <div
                className="contact-form__status contact-form__status--error"
                ref={statusRef}
                role="alert"
                tabIndex={-1}
              >
                <AlertCircle aria-hidden="true" size={22} />
                <div>
                  <h3>Submission was not completed.</h3>
                  <p>{submissionMessage}</p>
                </div>
              </div>
            ) : null}

            <fieldset className="contact-form__section">
              <legend>1. Your details</legend>
              <div className="contact-form__grid">
                <div className="contact-form__field">
                  <label htmlFor="contact-fullName">Full name *</label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={values.fullName}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={describedBy(
                      errors.fullName && "contact-fullName-error",
                    )}
                  />
                  <FieldError id="contact-fullName-error" message={errors.fullName} />
                </div>

                <div className="contact-form__field">
                  <label htmlFor="contact-workEmail">Work email *</label>
                  <input
                    id="contact-workEmail"
                    name="workEmail"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    value={values.workEmail}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.workEmail)}
                    aria-describedby={describedBy(
                      errors.workEmail && "contact-workEmail-error",
                    )}
                  />
                  <FieldError id="contact-workEmail-error" message={errors.workEmail} />
                </div>

                <div className="contact-form__field">
                  <label htmlFor="contact-phone">Phone or WhatsApp</label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    value={values.phone}
                    onChange={updateField}
                  />
                </div>

                <div className="contact-form__field">
                  <label htmlFor="contact-roleTitle">Role or title</label>
                  <input
                    id="contact-roleTitle"
                    name="roleTitle"
                    type="text"
                    autoComplete="organization-title"
                    value={values.roleTitle}
                    onChange={updateField}
                  />
                </div>

                <div className="contact-form__field">
                  <label htmlFor="contact-organisationName">
                    Organisation, campaign or institution *
                  </label>
                  <input
                    id="contact-organisationName"
                    name="organisationName"
                    type="text"
                    autoComplete="organization"
                    value={values.organisationName}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.organisationName)}
                    aria-describedby={describedBy(
                      errors.organisationName && "contact-organisationName-error",
                    )}
                  />
                  <FieldError
                    id="contact-organisationName-error"
                    message={errors.organisationName}
                  />
                </div>

                <div className="contact-form__field">
                  <label htmlFor="contact-country">Country or operating location *</label>
                  <input
                    id="contact-country"
                    name="country"
                    type="text"
                    autoComplete="country-name"
                    value={values.country}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.country)}
                    aria-describedby={describedBy(
                      errors.country && "contact-country-error",
                    )}
                  />
                  <FieldError id="contact-country-error" message={errors.country} />
                </div>

                <div className="contact-form__field contact-form__field--wide">
                  <label htmlFor="contact-organisationWebsite">Organisation website</label>
                  <input
                    id="contact-organisationWebsite"
                    name="organisationWebsite"
                    type="url"
                    autoComplete="url"
                    inputMode="url"
                    placeholder="https://example.org"
                    value={values.organisationWebsite}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.organisationWebsite)}
                    aria-describedby={describedBy(
                      "contact-organisationWebsite-help",
                      errors.organisationWebsite &&
                        "contact-organisationWebsite-error",
                    )}
                  />
                  <p className="contact-form__help" id="contact-organisationWebsite-help">
                    Optional. A public link can help us understand the organisation without requesting extra documents.
                  </p>
                  <FieldError
                    id="contact-organisationWebsite-error"
                    message={errors.organisationWebsite}
                  />
                </div>
              </div>
            </fieldset>

            <fieldset className="contact-form__section">
              <legend>2. Enquiry context</legend>
              <div className="contact-form__grid">
                <div className="contact-form__field contact-form__field--wide">
                  <label htmlFor="contact-enquiryType">Enquiry pathway *</label>
                  <select
                    id="contact-enquiryType"
                    name="enquiryType"
                    value={values.enquiryType}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.enquiryType)}
                    aria-describedby={describedBy(
                      errors.enquiryType && "contact-enquiryType-error",
                    )}
                  >
                    <option value="">Select one</option>
                    {CONTACT_FORM_ENQUIRY_TYPES.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <FieldError
                    id="contact-enquiryType-error"
                    message={errors.enquiryType}
                  />
                </div>

                <div className="contact-form__field contact-form__field--wide">
                  <label htmlFor="contact-subject">Subject *</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={describedBy(
                      errors.subject && "contact-subject-error",
                    )}
                  />
                  <FieldError id="contact-subject-error" message={errors.subject} />
                </div>

                <div className="contact-form__field contact-form__field--wide">
                  <label htmlFor="contact-message">
                    Mandate, context and requested next step *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="7"
                    value={values.message}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={describedBy(
                      "contact-message-help",
                      errors.message && "contact-message-error",
                    )}
                  />
                  <p className="contact-form__help" id="contact-message-help">
                    Explain what you are trying to achieve, what is happening now,
                    what has already been attempted and what decision or support you need.
                  </p>
                  <FieldError id="contact-message-error" message={errors.message} />
                </div>

                <div className="contact-form__field">
                  <label htmlFor="contact-timeline">Relevant timeline *</label>
                  <select
                    id="contact-timeline"
                    name="timeline"
                    value={values.timeline}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.timeline)}
                    aria-describedby={describedBy(
                      errors.timeline && "contact-timeline-error",
                    )}
                  >
                    <option value="">Select one</option>
                    {CONTACT_TIMELINES.map((timeline) => (
                      <option key={timeline} value={timeline}>
                        {timeline}
                      </option>
                    ))}
                  </select>
                  <FieldError id="contact-timeline-error" message={errors.timeline} />
                </div>

                <div className="contact-form__field">
                  <label htmlFor="contact-preferredContact">
                    Preferred response channel *
                  </label>
                  <select
                    id="contact-preferredContact"
                    name="preferredContact"
                    value={values.preferredContact}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.preferredContact)}
                    aria-describedby={describedBy(
                      errors.preferredContact && "contact-preferredContact-error",
                    )}
                  >
                    <option value="">Select one</option>
                    {CONTACT_PREFERRED_CHANNELS.map((channel) => (
                      <option key={channel} value={channel}>
                        {channel}
                      </option>
                    ))}
                  </select>
                  <FieldError
                    id="contact-preferredContact-error"
                    message={errors.preferredContact}
                  />
                </div>
              </div>
            </fieldset>

            <fieldset className="contact-form__section">
              <legend>3. Authority, ethics and privacy</legend>
              <div className="contact-form__confirmations">
                <div className="contact-form__check-field">
                  <input
                    id="contact-authorityConfirmed"
                    name="authorityConfirmed"
                    type="checkbox"
                    checked={values.authorityConfirmed}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.authorityConfirmed)}
                    aria-describedby={describedBy(
                      errors.authorityConfirmed &&
                        "contact-authorityConfirmed-error",
                    )}
                  />
                  <label htmlFor="contact-authorityConfirmed">
                    I am authorised to make this enquiry or have a legitimate
                    reason to begin the conversation. *
                  </label>
                  <FieldError
                    id="contact-authorityConfirmed-error"
                    message={errors.authorityConfirmed}
                  />
                </div>

                <div className="contact-form__check-field">
                  <input
                    id="contact-ethicalConfirmed"
                    name="ethicalConfirmed"
                    type="checkbox"
                    checked={values.ethicalConfirmed}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.ethicalConfirmed)}
                    aria-describedby={describedBy(
                      errors.ethicalConfirmed && "contact-ethicalConfirmed-error",
                    )}
                  />
                  <label htmlFor="contact-ethicalConfirmed">
                    The information I have provided is accurate to the best of my
                    knowledge, and this request does not involve prohibited or
                    unlawful practices. *
                  </label>
                  <FieldError
                    id="contact-ethicalConfirmed-error"
                    message={errors.ethicalConfirmed}
                  />
                </div>

                <div className="contact-form__check-field">
                  <input
                    id="contact-privacyConsent"
                    name="privacyConsent"
                    type="checkbox"
                    checked={values.privacyConsent}
                    onChange={updateField}
                    aria-invalid={Boolean(errors.privacyConsent)}
                    aria-describedby={describedBy(
                      "contact-privacyConsent-help",
                      errors.privacyConsent && "contact-privacyConsent-error",
                    )}
                  />
                  <label htmlFor="contact-privacyConsent">
                    I consent to CampaignCraft Africa reviewing and using these
                    details to assess, route and respond to my enquiry. *
                  </label>
                  <p className="contact-form__help" id="contact-privacyConsent-help">
                    Read the <Link to={ROUTES.privacy}>Privacy Policy</Link> and
                    <Link to={ROUTES.ethics}> Ethics and Standards</Link>.
                  </p>
                  <FieldError
                    id="contact-privacyConsent-error"
                    message={errors.privacyConsent}
                  />
                </div>
              </div>
            </fieldset>

            <div className="contact-form__honeypot" aria-hidden="true">
              <label htmlFor="contact-website">Leave this field blank</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.website}
                onChange={updateField}
              />
            </div>

            <div className="contact-form__submit-row">
              <button
                className="button button--primary"
                type="submit"
                disabled={status === "submitting"}
              >
                {status === "submitting" ? "Submitting Enquiry…" : "Submit Enquiry"}
                {status === "submitting" ? (
                  <Send aria-hidden="true" size={18} />
                ) : (
                  <ArrowRight aria-hidden="true" size={18} />
                )}
              </button>

              <p>
                <Info aria-hidden="true" size={17} />
                Submission does not guarantee acceptance, a particular response
                time or a future engagement.
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
