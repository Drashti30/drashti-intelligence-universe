"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";

import LocalAISettings from "./local-ai-settings";

import type {
  AssistantResponse,
  AssistantSource,
} from "@/lib/assistant/knowledge-base";


/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Conversational Portfolio Assistant
   Version: 3.0

   Features:
   - Natural conversational intelligence
   - Instant portfolio knowledge retrieval
   - Semantic knowledge retrieval
   - Free on-device generative AI
   - Conversation history
   - Portfolio source references
   - Accessible native dialog
   - Model progress indicators
   - Response cancellation
   - Professional messaging
   - AI-to-human question handoff
   - Next.js internal navigation

   Understand. Analyze. Activate.
   ========================================================= */


/* =========================================================
   01 — MESSAGE TYPES
   ========================================================= */

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
  sources?: AssistantSource[];
  mode?: AssistantResponse["mode"];
};


/* =========================================================
   02 — SUGGESTED QUESTIONS
   ========================================================= */

const suggestedQuestions = [

  "Tell me about Drashti.",

  "What are her technical capabilities?",

  "Explain the MedEval research project.",

  "What machine learning experience does she have?",

  "What are her academic qualifications?",

  "Show me her technical projects.",

  "What are her research interests?",

  "How can I collaborate with her?",

] as const;


/* =========================================================
   03 — INITIAL CONVERSATION
   ========================================================= */

const welcomeMessage: Message = {

  id: 0,

  role: "assistant",

  content:
    "Hello! Welcome to The Intelligence Universe.\n\n" +
    "I'm Drashti's portfolio assistant. I can help you " +
    "explore her professional experience, research, " +
    "technical projects, academic journey and " +
    "collaboration opportunities.\n\n" +
    "What would you like to discover today?",

};


/* =========================================================
   04 — ASSISTANT BRAND ICON
   ========================================================= */

function AssistantIcon() {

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

      <circle
        cx="12"
        cy="12"
        r="3"
      />

      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="5"
        transform="rotate(-45 12 12)"
      />

      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="5"
        transform="rotate(45 12 12)"
      />

    </svg>

  );

}


/* =========================================================
   05 — CLOSE ICON
   ========================================================= */

function CloseIcon() {

  return (

    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >

      <path d="M6 6L18 18M18 6L6 18" />

    </svg>

  );

}


/* =========================================================
   06 — SEND ICON
   ========================================================= */

function SendIcon() {

  return (

    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >

      <path d="M12 19V5M5 12L12 5L19 12" />

    </svg>

  );

}


/* =========================================================
   07 — CONTACT ICON
   ========================================================= */

function ContactIcon() {

  return (

    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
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
   08 — RESPONSE MODE LABELS
   ========================================================= */

function getResponseModeLabel(
  mode: AssistantResponse["mode"]
): string {

  switch (mode) {

    case "ai":

      return "AI-generated response";

    case "conversation":

      return "Portfolio conversation";

    case "knowledge":

      return "Portfolio knowledge search";

    default:

      return "Portfolio assistant";

  }

}


/* =========================================================
   09 — MAIN PORTFOLIO ASSISTANT
   ========================================================= */

export default function PortfolioAssistant() {

    const router = useRouter();


  /* =======================================================
     COMPONENT REFERENCES
     ======================================================= */

  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const triggerRef =
    useRef<HTMLButtonElement>(null);

  const inputRef =
    useRef<HTMLTextAreaElement>(null);

  const transcriptRef =
    useRef<HTMLDivElement>(null);

  const requestRef =
    useRef<AbortController | null>(null);

  const messageId =
    useRef(1);

  const handoffFocusRef =
    useRef(false);


  /* =======================================================
     CONVERSATION STATE
     ======================================================= */

  const [messages, setMessages] =
    useState<Message[]>([welcomeMessage]);

  const [question, setQuestion] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");


  /* =======================================================
     FREE LOCAL AI STATE
     ======================================================= */

  const [localAIEnabled, setLocalAIEnabled] =
    useState(false);

  const [assistantStatus, setAssistantStatus] =
    useState("");

  const [assistantProgress, setAssistantProgress] =
    useState<number | null>(null);


  /* =======================================================
     AUTOMATIC CONVERSATION SCROLLING
     ======================================================= */

  useEffect(() => {

    const transcript =
      transcriptRef.current;

    if (transcript) {

      transcript.scrollTop =
        transcript.scrollHeight;

    }

  }, [messages, loading, assistantStatus]);


  /* =======================================================
     COMPONENT CLEANUP
     ======================================================= */

  useEffect(() => {

    return () => {

      requestRef.current?.abort();

    };

  }, []);


  /* =======================================================
     OPEN ASSISTANT
     ======================================================= */

  function openAssistant() {

    const dialog =
      dialogRef.current;

    handoffFocusRef.current = false;

    if (dialog && !dialog.open) {

      dialog.showModal();

      inputRef.current?.focus();

    }

  }


  /* =======================================================
     CLOSE ASSISTANT
     ======================================================= */

  function closeAssistant() {

    dialogRef.current?.close();

  }


  /* =======================================================
     RESTORE KEYBOARD FOCUS

     During an inquiry handoff, focus is transferred
     to the contact form instead of the launcher.
     ======================================================= */

  function restoreFocus() {

    if (handoffFocusRef.current) {

      handoffFocusRef.current = false;

      return;

    }

    triggerRef.current?.focus({

      preventScroll: true,

    });

  }


  /* =======================================================
     RESET CONVERSATION
     ======================================================= */

  function clearConversation() {

    requestRef.current?.abort();

    requestRef.current = null;

    setMessages([welcomeMessage]);

    setQuestion("");

    setLoading(false);

    setError("");

    setAssistantStatus("");

    setAssistantProgress(null);

    inputRef.current?.focus();

  }


  /* =======================================================
     CANCEL CURRENT RESPONSE
     ======================================================= */

  function cancelResponse() {

    requestRef.current?.abort();

    requestRef.current = null;

    setLoading(false);

    setAssistantStatus("");

    setAssistantProgress(null);

    setError(
      "Response canceled. You can ask another question."
    );

    inputRef.current?.focus();

  }


  /* =======================================================
     AI-TO-HUMAN PROFESSIONAL HANDOFF

     Transfers the latest visitor question into the
     professional inquiry form.

     No automatic email submission.
     No automatic conversation sharing.
     Visitor review and consent are required.
     ======================================================= */

  function forwardQuestionToDrashti() {

    const latestQuestion = [...messages]

      .reverse()

      .find(
        (message) => message.role === "user"
      )?.content ?? "";


    /* Find the existing contact form */

    const inquirySection =
      document.getElementById(
        "professional-inquiry"
      );


    /* Prevent focus from returning to the launcher */

    handoffFocusRef.current = true;


    /* Close the assistant dialog */

    closeAssistant();


    /* Navigate to the homepage if required */

    if (!inquirySection) {

        try {
            sessionStorage.setItem(
            "dm-inquiry-handoff",

            JSON.stringify({
                subject: latestQuestion
                ? "Question from the Portfolio Assistant"
                : "Professional inquiry",

                message: latestQuestion,

                source: "assistant",

                expiresAt: Date.now() + 5 * 60 * 1000,
            })
            );
        } catch {
            // Navigation remains available if storage is blocked.
        }

        router.push("/connect#professional-inquiry");

        return;
        }


    /* Prepare the visitor's latest question */

    window.dispatchEvent(

      new CustomEvent(

        "dm-professional-inquiry",

        {

          detail: {

            subject: latestQuestion
              ? "Question from the Portfolio Assistant"
              : "Professional inquiry",

            message: latestQuestion,

            source: "assistant",

          },

        }

      )

    );


    /* Preserve Next.js browser history state */

    window.history.replaceState(

      window.history.state,

      "",

      "#professional-inquiry",

    );


    /* Respect reduced-motion preferences */

    const reducedMotion = window.matchMedia(

      "(prefers-reduced-motion: reduce)"

    ).matches;


    /* Scroll to the inquiry form */

    inquirySection.scrollIntoView({

      behavior:
        reducedMotion ? "instant" : "smooth",

      block: "start",

    });


    /* Transfer keyboard focus */

    requestAnimationFrame(() => {

      document

        .getElementById("dm-inquiry-heading")

        ?.focus({

          preventScroll: true,

        });

    });

  }


  /* =======================================================
     SEND VISITOR QUESTION
     ======================================================= */

  async function sendQuestion(value: string) {

    const text =
      value.trim();


    /* Validate input and prevent duplicate requests */

    if (

      !text ||

      text.length > 1000 ||

      requestRef.current

    ) {

      return;

    }


    /* Initialize request controller */

    const controller =
      new AbortController();

    requestRef.current = controller;


    /* Prepare bounded conversation history */

    const history = messages

      .filter(
        (message) => message.id !== 0
      )

      .slice(-6)

      .map(
        (message) => ({

          role: message.role,

          content:
            message.content.slice(0, 1500),

        })
      );


    /* Add visitor message */

    const userMessage: Message = {

      id: messageId.current++,

      role: "user",

      content: text,

    };

    setMessages(
      (previous) => [

        ...previous,

        userMessage,

      ]
    );


    /* Reset interaction state */

    setQuestion("");

    setError("");

    setLoading(true);

    setAssistantStatus("");

    setAssistantProgress(null);


    /* =====================================================
       RESPONSE GENERATION
       ===================================================== */

    try {

      let result: AssistantResponse;


      /* ===================================================
         OPTION A — FREE ON-DEVICE AI
         =================================================== */

      if (localAIEnabled) {

        setAssistantStatus(
          "Preparing local intelligence..."
        );


        /* Dynamically load the local assistant engine */

        const assistant = await import(
          "@/lib/assistant/local-assistant"
        );


        if (controller.signal.aborted) {

          return;

        }


        /* Retrieve previous visitor question */

        const previousQuestion = history

          .filter(
            (item) => item.role === "user"
          )

          .at(-1)?.content;


        /* Hybrid retrieval and local generation */

        result =
          await assistant.answerPortfolioQuestion(

            text,

            {

              semantic: true,

              generative: true,

              previousQuestion,

              onProgress: (event) => {

                if (!controller.signal.aborted) {

                  setAssistantStatus(
                    event.message
                  );

                  setAssistantProgress(
                    event.progress ?? null
                  );

                }

              },

            }

          );

      }


      /* ===================================================
         OPTION B — INSTANT PORTFOLIO SEARCH

         No model downloads required.
         Paid inference remains disabled in .env.local.
         =================================================== */

      else {

        setAssistantStatus(
          "Searching portfolio knowledge..."
        );


        const response = await fetch(

          "/api/assistant",

          {

            method: "POST",

            headers: {

              "Content-Type": "application/json",

            },

            body: JSON.stringify({

              message: text,

              history,

            }),

            signal: controller.signal,

          }

        );


        if (!response.ok) {

          throw new Error(
            "Assistant request failed."
          );

        }


        result =
          await response.json() as AssistantResponse;

      }


      /* ===================================================
         RESPONSE VALIDATION
         =================================================== */

      if (

        !result ||

        typeof result.answer !== "string" ||

        !result.answer.trim() ||

        !Array.isArray(result.sources) ||

        ![
          "ai",
          "knowledge",
          "conversation",
        ].includes(result.mode)

      ) {

        throw new Error(
          "Invalid assistant response."
        );

      }


      /* Ignore canceled responses */

      if (controller.signal.aborted) {

        return;

      }


      /* ===================================================
         ADD ASSISTANT RESPONSE
         =================================================== */

      const assistantMessage: Message = {

        id: messageId.current++,

        role: "assistant",

        content: result.answer,

        sources: result.sources,

        mode: result.mode,

      };


      setMessages(
        (previous) => [

          ...previous,

          assistantMessage,

        ]
      );


    } catch {

      if (!controller.signal.aborted) {

        setError(

          "The assistant could not complete this response. " +
          "Please try again, switch to instant portfolio search, " +
          "or contact Drashti directly."

        );

      }

    } finally {

      if (requestRef.current === controller) {

        requestRef.current = null;

        setLoading(false);

        setAssistantStatus("");

        setAssistantProgress(null);

      }

    }

  }


  /* =======================================================
     FORM SUBMISSION
     ======================================================= */

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {

    event.preventDefault();

    void sendQuestion(question);

  }


  /* =======================================================
     MAIN COMPONENT RENDER
     ======================================================= */

  return (

    <>

      {/* =================================================
          10 — FLOATING ASSISTANT LAUNCHER
          ================================================= */}

      <button
        ref={triggerRef}
        type="button"
        className="dm-assistant-launcher"
        aria-haspopup="dialog"
        aria-controls="dm-assistant-dialog"
        onClick={openAssistant}
      >

        <AssistantIcon />

        <span>

          Ask about Drashti

        </span>

      </button>


      {/* =================================================
          11 — ACCESSIBLE ASSISTANT DIALOG
          ================================================= */}

      <dialog
        ref={dialogRef}
        id="dm-assistant-dialog"
        className="dm-assistant-dialog"
        aria-labelledby="dm-assistant-title"
        onClose={restoreFocus}
      >

        <div className="dm-assistant-panel">


          {/* =============================================
              12 — ASSISTANT HEADER
              ============================================= */}

          <header className="dm-assistant-header">

            <div className="dm-assistant-brand">

              <span className="dm-assistant-avatar">

                <AssistantIcon />

              </span>

              <div>

                <p className="dm-assistant-eyebrow">

                  THE INTELLIGENCE UNIVERSE

                </p>

                <h2 id="dm-assistant-title">

                  Portfolio Assistant

                </h2>

                <p>

                  Explore. Understand. Connect.

                </p>

              </div>

            </div>


            {/* Close assistant */}

            <button
              type="button"
              className="dm-assistant-close"
              aria-label="Close assistant"
              title="Close assistant"
              onClick={closeAssistant}
            >

              <CloseIcon />

            </button>

          </header>


          {/* =============================================
              13 — TRANSPARENT AI DISCLOSURE
              ============================================= */}

          <p className="dm-assistant-disclosure">

            Explore Drashti&apos;s professional universe
            using instant portfolio search or optional
            on-device AI. Generated answers may contain
            inaccuracies. Please avoid sharing confidential
            information.

          </p>


          {/* =============================================
              14 — FREE LOCAL AI SETTINGS
              ============================================= */}

          <LocalAISettings
            enabled={localAIEnabled}
            disabled={loading}
            onEnabledChange={setLocalAIEnabled}
          />


          {/* =============================================
              15 — CONVERSATION TOOLBAR
              ============================================= */}

          <div className="dm-assistant-toolbar">

            <span>

              Conversation

            </span>

            <button
              type="button"
              onClick={clearConversation}
            >

              New conversation

            </button>

          </div>


          {/* =============================================
              16 — CONVERSATION TRANSCRIPT
              ============================================= */}

          <div
            ref={transcriptRef}
            className="dm-assistant-transcript"
            role="log"
            aria-label="Assistant conversation"
            aria-live="polite"
            aria-relevant="additions text"
          >

            {messages.map(

              (message) => (

                <article
                  key={message.id}
                  className={
                    `dm-assistant-message ` +
                    `dm-assistant-message-${message.role}`
                  }
                >


                  {/* Message author */}

                  <div className="dm-assistant-message-label">

                    {message.role === "user"
                      ? "You"
                      : "Portfolio Assistant"}

                  </div>


                  {/* Message text */}

                  <p className="dm-assistant-message-content">

                    {message.content}

                  </p>


                  {/* =====================================
                      RESPONSE MODE
                      ===================================== */}

                  {message.mode && (

                    <p className="dm-assistant-response-mode">

                      {getResponseModeLabel(
                        message.mode
                      )}

                    </p>

                  )}


                  {/* =====================================
                      PORTFOLIO SOURCE REFERENCES

                      Uses Next.js Link for internal
                      navigation.
                      ===================================== */}

                  {Boolean(message.sources?.length) && (

                    <div className="dm-assistant-sources">

                      <strong>

                        Related portfolio sources

                      </strong>

                      {message.sources?.map(

                        (source) => {

                          const isContactSource =

                            source.category === "contact" ||

                            source.href === "/#connect" ||

                            source.href ===
                              "/#professional-inquiry";


                          /* Human-contact source */

                          if (isContactSource) {

                            return (

                              <button
                                key={source.id}
                                type="button"
                                className="dm-assistant-source-action"
                                onClick={
                                  forwardQuestionToDrashti
                                }
                              >

                                <span>

                                  {source.title}

                                </span>

                                <span aria-hidden="true">

                                  ↗

                                </span>

                              </button>

                            );

                          }


                          /* Internal portfolio source */

                          return (

                            <Link
                              key={source.id}
                              href={source.href}
                              onClick={closeAssistant}
                            >

                              <span>

                                {source.title}

                              </span>

                              <span aria-hidden="true">

                                ↗

                              </span>

                            </Link>

                          );

                        }

                      )}

                    </div>

                  )}

                </article>

              )

            )}


            {/* ===========================================
                17 — INITIAL SUGGESTED QUESTIONS
                =========================================== */}

            {messages.length === 1 && (

              <div className="dm-assistant-suggestions">

                <p>

                  Start exploring

                </p>

                {suggestedQuestions.map(

                  (suggestion) => (

                    <button
                      type="button"
                      key={suggestion}
                      disabled={loading}
                      onClick={() =>
                        void sendQuestion(suggestion)
                      }
                    >

                      <span>

                        {suggestion}

                      </span>

                      <span aria-hidden="true">

                        ↗

                      </span>

                    </button>

                  )

                )}

              </div>

            )}


            {/* ===========================================
                18 — LIVE PROCESSING STATE
                =========================================== */}

            {loading && (

              <div className="dm-assistant-processing">

                <div
                  className="dm-assistant-thinking"
                  role="status"
                >

                  <span aria-hidden="true" />

                  <p>

                    {assistantStatus ||

                      "Searching portfolio knowledge..."}

                  </p>

                </div>


                {/* Semantic indexing or model progress */}

                {assistantProgress !== null && (

                  <progress
                    aria-label="Assistant processing progress"
                    value={

                      Math.min(

                        100,

                        Math.max(
                          0,
                          assistantProgress
                        )

                      )

                    }
                    max={100}
                  />

                )}


                {/* Cancel response */}

                <button
                  type="button"
                  className="dm-assistant-cancel"
                  onClick={cancelResponse}
                >

                  Cancel response

                </button>

              </div>

            )}


            {/* ===========================================
                19 — ERROR RECOVERY

                Allows visitors to forward their latest
                question directly to the inquiry form.
                =========================================== */}

            {error && (

              <div
                className="dm-assistant-error"
                role="alert"
              >

                <p>

                  {error}

                </p>

                <button
                  type="button"
                  className="dm-assistant-forward-question"
                  onClick={forwardQuestionToDrashti}
                >

                  <ContactIcon />

                  Message Drashti directly

                  <span aria-hidden="true">

                    ↗

                  </span>

                </button>

              </div>

            )}

          </div>


          {/* =============================================
              20 — DIRECT HUMAN CONNECTION

              Transfers the latest visitor question to
              the professional inquiry form.

              No message is sent without visitor
              review and explicit submission.
              ============================================= */}

          <div className="dm-assistant-human-contact">

            <span>

              Prefer a personal conversation?

            </span>

            <button
              type="button"
              className="dm-assistant-forward-question"
              onClick={forwardQuestionToDrashti}
            >

              <ContactIcon />

              Message Drashti directly

              <span aria-hidden="true">

                ↗

              </span>

            </button>

          </div>


          {/* =============================================
              21 — QUESTION COMPOSER
              ============================================= */}

          <form
            className="dm-assistant-form"
            onSubmit={handleSubmit}
          >

            <label htmlFor="dm-assistant-question">

              Ask a question

            </label>


            <div className="dm-assistant-input-row">

              <textarea
                ref={inputRef}
                id="dm-assistant-question"
                rows={2}
                maxLength={1000}
                value={question}
                placeholder={
                  "Ask about experience, projects or research..."
                }
                onChange={(event) =>
                  setQuestion(event.target.value)
                }
                onKeyDown={(event) => {

                  if (

                    event.key === "Enter" &&

                    !event.shiftKey &&

                    !event.nativeEvent.isComposing

                  ) {

                    event.preventDefault();

                    void sendQuestion(question);

                  }

                }}
              />


              {/* Send question */}

              <button
                type="submit"
                className="dm-assistant-send"
                disabled={
                  loading ||
                  !question.trim()
                }
                aria-label="Send question"
                title="Send question"
              >

                <SendIcon />

              </button>

            </div>


            {/* Composer metadata */}

            <div className="dm-assistant-form-footer">

              <span>

                {localAIEnabled

                  ? "Local AI enabled"

                  : "Instant portfolio search"}

              </span>

              <span>

                {question.length}/1000

              </span>

            </div>

          </form>

        </div>

      </dialog>

    </>

  );

}


/* =========================================================
   END — CONVERSATIONAL PORTFOLIO ASSISTANT V3.0

   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Understand. Analyze. Activate.

   Intelligence without boundaries.
   ========================================================= */