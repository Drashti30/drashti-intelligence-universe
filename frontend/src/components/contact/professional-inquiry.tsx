"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Professional Inquiry & Direct Messaging
   Version: 2.0

   Features:
   - Netlify Forms integration
   - Professional inquiry categories
   - Same-page assistant handoff
   - Cross-page assistant handoff
   - Five-minute handoff expiration
   - React Strict Mode compatibility
   - Visitor-controlled submission
   - Form validation
   - Honeypot spam protection
   - Direct email fallback
   - Accessible form controls

   Understand. Analyze. Activate.
   ========================================================= */


/* =========================================================
   01 — PROFESSIONAL CONTACT CONFIGURATION
   ========================================================= */

const PROFESSIONAL_EMAIL = "mdrashti143@gmail.com";

const FORM_NAME = "professional-inquiry";

const MAX_MESSAGE_LENGTH = 3000;

const HANDOFF_EVENT = "dm-professional-inquiry";

const HANDOFF_STORAGE_KEY = "dm-inquiry-handoff";


/* =========================================================
   02 — INQUIRY CATEGORIES
   ========================================================= */

const inquiryCategories = [
  {
    value: "career",
    label: "Career opportunities & recruitment",
  },
  {
    value: "research",
    label: "Research & academic collaboration",
  },
  {
    value: "consulting",
    label: "Consulting & business inquiries",
  },
  {
    value: "technical",
    label: "Technical & project questions",
  },
  {
    value: "innovation",
    label: "Innovation & entrepreneurship",
  },
  {
    value: "general",
    label: "General inquiry",
  },
] as const;


/* =========================================================
   03 — TYPE DEFINITIONS
   ========================================================= */

type InquiryCategory =
  (typeof inquiryCategories)[number]["value"];

type SubmissionStatus =
  | "idle"
  | "submitting"
  | "success"
  | "error";

type InquirySource =
  | "portfolio"
  | "assistant";

type InquiryPrefill = {
  subject?: string;
  message?: string;
  source?: InquirySource;
};

type StoredInquiryPrefill = InquiryPrefill & {
  expiresAt?: number;
};


/* =========================================================
   04 — MESSAGE ICON
   ========================================================= */

function MessageIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2"
      />

      <path d="M3 7L12 13L21 7" />
    </svg>
  );
}


/* =========================================================
   05 — SEND ICON
   ========================================================= */

function SendIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M22 2L11 13" />

      <path d="M22 2L15 22L11 13L2 9Z" />
    </svg>
  );
}


/* =========================================================
   06 — SUCCESS ICON
   ========================================================= */

function SuccessIcon() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle
        cx="12"
        cy="12"
        r="9"
      />

      <path d="M8 12L11 15L16 9" />
    </svg>
  );
}


/* =========================================================
   07 — MAIN PROFESSIONAL INQUIRY COMPONENT
   ========================================================= */

export default function ProfessionalInquiry() {

  /* =======================================================
     COMPONENT REFERENCES
     ======================================================= */

  const formRef =
    useRef<HTMLFormElement>(null);

  const headingRef =
    useRef<HTMLHeadingElement>(null);

  const requestRef =
    useRef<AbortController | null>(null);

  const mountedRef =
    useRef(false);


  /* =======================================================
     CONTACT INFORMATION STATE
     ======================================================= */

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [organization, setOrganization] =
    useState("");

  const [category, setCategory] =
    useState<InquiryCategory>("general");

  const [subject, setSubject] =
    useState("");

  const [message, setMessage] =
    useState("");

  const [consent, setConsent] =
    useState(false);

  const [source, setSource] =
    useState<InquirySource>("portfolio");


  /* =======================================================
     SUBMISSION STATE
     ======================================================= */

  const [status, setStatus] =
    useState<SubmissionStatus>("idle");

  const [error, setError] =
    useState("");

  const [handoffNotice, setHandoffNotice] =
    useState("");


  /* =======================================================
     08 — ASSISTANT-TO-HUMAN HANDOFF

     Supports:
     - Same-page question forwarding
     - Cross-page question forwarding
     - Five-minute handoff expiration
     - React Strict Mode compatibility
     - Preservation of existing drafts

     No automatic conversation transmission.
     ======================================================= */

  useEffect(() => {

    mountedRef.current = true;


    /* Process an explicitly forwarded question */

    function handleHandoff(event: Event) {

      if (requestRef.current) {
        return;
      }

      const customEvent =
        event as CustomEvent<InquiryPrefill>;

      const detail = customEvent.detail;

      if (!detail || typeof detail !== "object") {
        return;
      }


      /* Validate incoming subject */

      const incomingSubject =
        typeof detail.subject === "string"
          ? detail.subject.trim().slice(0, 150)
          : "";


      /* Validate incoming message */

      const incomingMessage =
        typeof detail.message === "string"
          ? detail.message
              .trim()
              .slice(0, MAX_MESSAGE_LENGTH)
          : "";


      /* Preserve existing visitor drafts */

      setSubject(
        (previous) => previous || incomingSubject
      );

      setMessage(
        (previous) => previous || incomingMessage
      );


      /* Preserve explicitly selected categories */

      setCategory(
        (previous) =>
          previous === "general"
            ? "technical"
            : previous
      );


      /* Update submission metadata */

      setSource("assistant");

      setStatus("idle");

      setError("");


      /* Require fresh consent before sending */

      setConsent(false);


      /* Display forwarding notice */

      setHandoffNotice(
        "Review and edit your message before sending. " +
        "Your forwarded question has been used to " +
        "fill empty fields, and any existing draft " +
        "has been preserved."
      );

    }


    /* =====================================================
       SAME-PAGE HANDOFF
       ===================================================== */

    window.addEventListener(
      HANDOFF_EVENT,
      handleHandoff
    );


    /* =====================================================
       CROSS-PAGE HANDOFF

       Defer storage consumption until the component
       is mounted.

       This avoids losing the forwarded question during
       React Strict Mode's development effect cycle.
       ===================================================== */

    const frame = requestAnimationFrame(() => {

      try {

        const stored = sessionStorage.getItem(
          HANDOFF_STORAGE_KEY
        );

        if (!stored) {
          return;
        }


        /* Consume the handoff only once */

        sessionStorage.removeItem(
          HANDOFF_STORAGE_KEY
        );


        /* Parse stored information */

        const pending = JSON.parse(
          stored
        ) as StoredInquiryPrefill;


        /* Validate stored handoff structure */

        if (
          !pending ||
          typeof pending !== "object"
        ) {
          return;
        }


        /* Reject expired handoffs */

        if (
          typeof pending.expiresAt !== "number" ||
          !Number.isFinite(pending.expiresAt) ||
          pending.expiresAt <= Date.now()
        ) {
          return;
        }


        /* Restore the forwarded question */

        const event = new CustomEvent<InquiryPrefill>(
          HANDOFF_EVENT,
          {
            detail: {
              subject: pending.subject,
              message: pending.message,
              source: "assistant",
            },
          }
        );

        handleHandoff(event);


        /* Transfer keyboard focus */

        headingRef.current?.focus({
          preventScroll: true,
        });

      } catch {

        /*
          The standard contact form remains available
          if session storage is blocked, unavailable
          or contains invalid information.
        */

      }

    });


    /* =====================================================
       UNIFIED COMPONENT CLEANUP

       Only one cleanup function is required.
       ===================================================== */

    return () => {

      mountedRef.current = false;

      cancelAnimationFrame(frame);

      window.removeEventListener(
        HANDOFF_EVENT,
        handleHandoff
      );

      requestRef.current?.abort();

      requestRef.current = null;

    };

  }, []);


  /* =======================================================
     09 — RESET FORM
     ======================================================= */

  function resetForm() {

    requestRef.current?.abort();

    requestRef.current = null;

    setName("");

    setEmail("");

    setOrganization("");

    setCategory("general");

    setSubject("");

    setMessage("");

    setConsent(false);

    setSource("portfolio");

    setStatus("idle");

    setError("");

    setHandoffNotice("");

    formRef.current?.reset();

    requestAnimationFrame(() => {

      headingRef.current?.focus({
        preventScroll: true,
      });

    });

  }


  /* =======================================================
     10 — DIRECT EMAIL FALLBACK

     Opens the visitor's configured email application.
     Does not send messages automatically.
     ======================================================= */

  function createEmailLink(): string {

    const emailSubject =
      subject.trim() ||
      "Professional inquiry — Portfolio";


    const selectedCategory =
      inquiryCategories.find(
        (item) => item.value === category
      )?.label ?? "General inquiry";


    const emailBody = [

      "Hello Drashti,",

      "",

      message.trim(),

      "",

      `Name: ${name.trim()}`,

      `Email: ${email.trim()}`,

      `Organization: ${
        organization.trim() || "Not specified"
      }`,

      `Inquiry category: ${selectedCategory}`,

    ].join("\n");


    return (

      `mailto:${PROFESSIONAL_EMAIL}` +

      `?subject=${encodeURIComponent(emailSubject)}` +

      `&body=${encodeURIComponent(emailBody)}`

    );

  }


  /* =======================================================
     11 — VALIDATION ERROR HANDLER
     ======================================================= */

  function showValidationError(
    message: string
  ) {

    setStatus("error");

    setError(message);

  }


  /* =======================================================
     12 — PROFESSIONAL INQUIRY SUBMISSION
     ======================================================= */

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {

    event.preventDefault();


    /* Prevent duplicate submissions */

    if (requestRef.current) {
      return;
    }


    const form = event.currentTarget;

    const formData = new FormData(form);

    setError("");


    /* =====================================================
       REQUIRED FIELD VALIDATION
       ===================================================== */

    if (
      !name.trim() ||
      !email.trim() ||
      !subject.trim() ||
      !message.trim()
    ) {

      showValidationError(
        "Please complete all required fields."
      );

      return;

    }


    /* =====================================================
       CONTACT INFORMATION LENGTH VALIDATION
       ===================================================== */

    if (
      name.trim().length > 100 ||
      email.trim().length > 254 ||
      organization.trim().length > 150 ||
      subject.trim().length > 150
    ) {

      showValidationError(
        "One or more contact fields exceed " +
        "the permitted character limit."
      );

      return;

    }


    /* =====================================================
       EMAIL VALIDATION
       ===================================================== */

    const validEmail =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!validEmail.test(email.trim())) {

      showValidationError(
        "Please enter a valid email address."
      );

      return;

    }


    /* =====================================================
       CATEGORY VALIDATION
       ===================================================== */

    const validCategory =
      inquiryCategories.some(
        (item) => item.value === category
      );

    if (!validCategory) {

      showValidationError(
        "Please select a valid inquiry category."
      );

      return;

    }


    /* =====================================================
       MESSAGE LENGTH VALIDATION
       ===================================================== */

    if (
      message.trim().length < 10 ||
      message.length > MAX_MESSAGE_LENGTH
    ) {

      showValidationError(
        "Please enter a message between 10 and " +
        `${MAX_MESSAGE_LENGTH} characters.`
      );

      return;

    }


    /* =====================================================
       VISITOR CONSENT
       ===================================================== */

    if (!consent) {

      showValidationError(
        "Please confirm that your information may " +
        "be used to respond to your inquiry."
      );

      return;

    }


    /* =====================================================
       HONEYPOT SPAM PROTECTION
       ===================================================== */

    const honeypot = String(
      formData.get("bot-field") ?? ""
    ).trim();

    if (honeypot) {

      showValidationError(
        "The submission could not be processed. " +
        "Please review the form or use direct email."
      );

      return;

    }


    /* =====================================================
       LOCAL DEVELOPMENT PROTECTION

       Prevent false delivery confirmations
       on the local development server.
       ===================================================== */

    const hostname =
      window.location.hostname;

    const isLocalDevelopment =
      process.env.NODE_ENV === "development" ||
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname === "[::1]";

    if (isLocalDevelopment) {

      showValidationError(
        "Online message delivery will be available " +
        "after the Netlify form is deployed and enabled. " +
        "You can use the direct email option below."
      );

      return;

    }


    /* =====================================================
       INITIALIZE BOUNDED NETWORK REQUEST
       ===================================================== */

    const controller =
      new AbortController();

    requestRef.current = controller;

    const timeout = window.setTimeout(
      () => controller.abort(),
      15000
    );

    setStatus("submitting");


    /* =====================================================
       PREPARE NETLIFY FORM PAYLOAD
       ===================================================== */

    const payload = new URLSearchParams();

    payload.set(
      "form-name",
      FORM_NAME
    );

    payload.set(
      "bot-field",
      honeypot
    );

    payload.set(
      "name",
      name.trim()
    );

    payload.set(
      "email",
      email.trim()
    );

    payload.set(
      "organization",
      organization.trim()
    );

    payload.set(
      "category",
      category
    );

    payload.set(
      "subject",
      subject.trim()
    );

    payload.set(
      "message",
      message.trim()
    );

    payload.set(
      "consent",
      "yes"
    );

    payload.set(
      "source",
      source
    );


    /* =====================================================
       SUBMIT TO NETLIFY FORMS
       ===================================================== */

    try {

      const response = await fetch(
        "/__forms.html",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/x-www-form-urlencoded",
          },

          body: payload.toString(),

          signal: controller.signal,
        }
      );


      /* Validate hosting response */

      if (!response.ok) {

        throw new Error(
          "Message submission was not accepted."
        );

      }


      /* Ignore outdated or unmounted requests */

      if (
        !mountedRef.current ||
        requestRef.current !== controller
      ) {
        return;
      }


      /* ===================================================
         SUBMISSION ACCEPTED

         This confirms an HTTP success response.
         Actual inbox delivery must be verified
         through the deployed Netlify Forms service.
         =================================================== */

      setStatus("success");

      setError("");

      setHandoffNotice("");


      /* Clear submitted personal information */

      setName("");

      setEmail("");

      setOrganization("");

      setSubject("");

      setMessage("");

      setConsent(false);

      setCategory("general");

      setSource("portfolio");


      /* Transfer focus to confirmation section */

      requestAnimationFrame(() => {

        if (mountedRef.current) {

          headingRef.current?.focus({
            preventScroll: true,
          });

        }

      });

    } catch {

      if (
        !mountedRef.current ||
        requestRef.current !== controller
      ) {
        return;
      }


      /* Preserve the visitor's message on failure */

      setStatus("error");

      setError(

        controller.signal.aborted

          ? "The submission timed out. Delivery could " +
            "not be confirmed. Your message has been " +
            "preserved. You may retry or use direct email."

          : "Your submission could not be confirmed. " +
            "Your message has been preserved. You can " +
            "try again or use the direct email option."

      );

    } finally {

      window.clearTimeout(timeout);

      if (requestRef.current === controller) {

        requestRef.current = null;

      }

    }

  }


  /* =======================================================
     13 — DERIVED COMPONENT STATE
     ======================================================= */

  const submitting =
    status === "submitting";


  /* =======================================================
     14 — MAIN COMPONENT RENDER
     ======================================================= */

  return (

    <section
      id="professional-inquiry"
      className="dm-inquiry"
      aria-labelledby="dm-inquiry-heading"
    >

      {/* =================================================
          EDITORIAL INTRODUCTION
          ================================================= */}

      <header className="dm-inquiry-header">

        <div className="dm-inquiry-header-icon">

          <MessageIcon />

        </div>

        <div>

          <p className="dm-eyebrow">

            Connect / Direct communication

          </p>

          <h2
            id="dm-inquiry-heading"
            ref={headingRef}
            tabIndex={-1}
          >

            Let&apos;s build something meaningful.

          </h2>

          <p>

            Have a question, professional opportunity,
            research proposal or interesting idea?
            I&apos;d love to hear from you.

          </p>

        </div>

      </header>


      {/* =================================================
          SUCCESSFUL SUBMISSION
          ================================================= */}

      {status === "success" ? (

        <div
          className="dm-inquiry-success"
          role="status"
        >

          <span className="dm-inquiry-success-icon">

            <SuccessIcon />

          </span>

          <h3>

            Thank you for reaching out.

          </h3>

          <p>

            The form endpoint has accepted your
            message submission.

            I appreciate your interest in connecting
            with The Intelligence Universe.

          </p>

          <p>

            If a reply is needed, I can contact you
            using the email address you provided.

          </p>

          <button
            type="button"
            className="dm-button dm-button-secondary"
            onClick={resetForm}
          >

            Send another message

          </button>

        </div>

      ) : (

        /* ===============================================
           PROFESSIONAL INQUIRY FORM
           =============================================== */

        <form
          ref={formRef}
          name={FORM_NAME}
          method="POST"
          className="dm-inquiry-form"
          aria-busy={submitting}
          onSubmit={handleSubmit}
        >

          {/* Netlify form registration */}

          <input
            type="hidden"
            name="form-name"
            value={FORM_NAME}
          />


          {/* Honeypot spam protection */}

          <div
            hidden
            aria-hidden="true"
          >

            <label>

              Leave this field empty

              <input
                type="text"
                name="bot-field"
                tabIndex={-1}
                autoComplete="off"
              />

            </label>

          </div>


          {/* Submission source */}

          <input
            type="hidden"
            name="source"
            value={source}
          />


          {/* =============================================
              ASSISTANT HANDOFF NOTICE
              ============================================= */}

          {handoffNotice && (

            <p
              className="dm-inquiry-notice"
              role="status"
            >

              {handoffNotice}

            </p>

          )}


          <p className="dm-inquiry-required">

            Fields marked with * are required.

          </p>


          <fieldset disabled={submitting}>

            <legend className="dm-inquiry-legend">

              Professional contact details

            </legend>


            {/* ===========================================
                CONTACT INFORMATION GRID
                =========================================== */}

            <div className="dm-inquiry-grid">


              {/* Full name */}

              <label>

                Full name *

                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={100}
                  required
                  value={name}
                  placeholder="Your full name"
                  onChange={(event) =>
                    setName(event.target.value)
                  }
                />

              </label>


              {/* Email address */}

              <label>

                Email address *

                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                  value={email}
                  placeholder="you@company.com"
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                />

              </label>


              {/* Organization */}

              <label>

                Company / University

                <input
                  name="organization"
                  type="text"
                  autoComplete="organization"
                  maxLength={150}
                  value={organization}
                  placeholder="Your organization"
                  onChange={(event) =>
                    setOrganization(event.target.value)
                  }
                />

              </label>


              {/* Inquiry category */}

              <label>

                Nature of inquiry *

                <select
                  name="category"
                  required
                  value={category}
                  onChange={(event) => {
                    setCategory(event.target.value as InquiryCategory);
                  }}
                >

                  {inquiryCategories.map((item) => (

                    <option
                      key={item.value}
                      value={item.value}
                    >

                      {item.label}

                    </option>

                  ))}

                </select>

              </label>

            </div>


            {/* ===========================================
                MESSAGE SUBJECT
                =========================================== */}

            <label>

              Subject *

              <input
                name="subject"
                type="text"
                maxLength={150}
                required
                value={subject}
                placeholder="What would you like to discuss?"
                onChange={(event) =>
                  setSubject(event.target.value)
                }
              />

            </label>


            {/* ===========================================
                PROFESSIONAL MESSAGE
                =========================================== */}

            <label>

              Your message *

              <textarea
                name="message"
                rows={7}
                minLength={10}
                maxLength={MAX_MESSAGE_LENGTH}
                required
                value={message}
                aria-describedby="dm-inquiry-character-count"
                placeholder={
                  "Tell me about your question, " +
                  "opportunity or collaboration idea..."
                }
                onChange={(event) =>
                  setMessage(event.target.value)
                }
              />

            </label>


            {/* Message character counter */}

            <p
              id="dm-inquiry-character-count"
              className="dm-inquiry-character-count"
            >

              {message.length}/{MAX_MESSAGE_LENGTH}

            </p>


            {/* ===========================================
                PRIVACY AND VISITOR CONSENT
                =========================================== */}

            <div className="dm-inquiry-privacy">

              <strong>

                Your information stays purposeful.

              </strong>

              <p>

                Your submission is processed through
                Netlify Forms and may be delivered by
                email to Drashti for professional
                communication.

              </p>

              <p>

                Please do not include confidential,
                medical, financial or sensitive
                personal information.

              </p>

              <p>

                If you arrived here from the Portfolio
                Assistant, review the prepared message
                before submitting. Your full conversation
                is not automatically transmitted.

              </p>

              <label className="dm-inquiry-consent">

                <input
                  type="checkbox"
                  name="consent"
                  value="yes"
                  checked={consent}
                  required
                  onChange={(event) =>
                    setConsent(event.target.checked)
                  }
                />

                <span>

                  I agree to have the information
                  I provide used to respond to
                  this inquiry.

                </span>

              </label>

            </div>

          </fieldset>


          {/* =============================================
              VALIDATION AND SUBMISSION ERRORS
              ============================================= */}

          {status === "error" && error && (

            <div
              className="dm-inquiry-error"
              role="alert"
            >

              <p>{error}</p>

            </div>

          )}


          {/* =============================================
              SUBMISSION ACTIONS
              ============================================= */}

          <div className="dm-inquiry-actions">

            <button
              type="submit"
              className="dm-button dm-button-primary"
              disabled={submitting || !consent}
            >

              {submitting

                ? "Sending your message..."

                : "Send message"}

              <SendIcon />

            </button>


            {/* Direct email fallback */}

            {!submitting && (

              <a
                href={createEmailLink()}
                className="dm-button dm-button-secondary"
              >

                Send via email instead

              </a>

            )}

          </div>


          {/* =============================================
              LIVE SUBMISSION STATUS
              ============================================= */}

          {submitting && (

            <p
              className="dm-inquiry-submission-status"
              role="status"
            >

              Submitting your professional inquiry...

            </p>

          )}

        </form>

      )}

    </section>

  );

}


/* =========================================================
   END — PROFESSIONAL INQUIRY V2.0

   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Understand. Analyze. Activate.

   Intelligence without boundaries.
   ========================================================= */