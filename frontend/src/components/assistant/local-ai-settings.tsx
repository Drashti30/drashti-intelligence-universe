"use client";

import {
  useRef,
  useState,
} from "react";

import type {
  LocalModel,
} from "@/lib/ai/local-language-model";


/* =========================================================
   LOCAL AI SETTINGS
   ========================================================= */

type LocalAISettingsProps = {

  enabled: boolean;

  disabled?: boolean;

  onEnabledChange: (enabled: boolean) => void;

};


export default function LocalAISettings({

  enabled,

  disabled = false,

  onEnabledChange,

}: LocalAISettingsProps) {

  const [expanded, setExpanded] =
    useState(false);

  const [consent, setConsent] =
    useState(false);

  const [models, setModels] =
    useState<LocalModel[]>([]);

  const [selectedModel, setSelectedModel] =
    useState("");

  const [busy, setBusy] =
    useState(false);

  const [status, setStatus] =
    useState("");

  const [error, setError] =
    useState("");

  const [progress, setProgress] =
    useState<number | null>(null);

  const operation = useRef(false);


  async function discoverModels() {

    if (
      !consent ||
      disabled ||
      operation.current
    ) {
      return;
    }

    operation.current = true;

    setBusy(true);

    setError("");

    setStatus("Checking available local models...");

    try {

      const assistant = await import(
        "@/lib/assistant/local-assistant"
      );

      const available =
        await assistant.discoverAssistantModels();

      if (!available.length) {

        throw new Error(
          "No compatible lightweight models were found."
        );

      }

      setModels(available);

      setSelectedModel(available[0].id);

      setStatus("Select a model to continue.");

    } catch (value) {

      setError(

        value instanceof Error

          ? value.message

          : "Local AI is unavailable."

      );

      setStatus("");

    } finally {

      operation.current = false;

      setBusy(false);

    }

  }


  async function enableLocalAI() {

    if (

      !consent ||

      !selectedModel ||

      disabled ||

      operation.current

    ) {

      return;

    }

    operation.current = true;

    setBusy(true);

    setError("");

    setProgress(null);

    try {

      const assistant = await import(
        "@/lib/assistant/local-assistant"
      );

      await assistant.prepareLocalAssistant(

        selectedModel,

        (event) => {

          setStatus(event.message);

          setProgress(event.progress ?? null);

        }

      );

      onEnabledChange(true);

      setStatus("Local AI is ready.");

    } catch (value) {

      onEnabledChange(false);

      setError(

        value instanceof Error

          ? value.message

          : "Unable to initialize the language model."

      );

      setStatus("");

    } finally {

      operation.current = false;

      setBusy(false);

      setProgress(null);

    }

  }


  async function disableLocalAI() {

    if (disabled || operation.current) {
      return;
    }

    onEnabledChange(false);

    setStatus("Instant portfolio search enabled.");

  }


  return (

    <div className="dm-assistant-ai-settings">

      <button

        type="button"

        className="dm-assistant-ai-toggle"

        aria-expanded={expanded}

        aria-controls="dm-assistant-ai-options"

        onClick={() =>
          setExpanded((previous) => !previous)
        }

      >

        <span>

          {enabled
            ? "Local AI enabled"
            : "Instant portfolio assistant"}

        </span>

        <span>

          {expanded ? "−" : "+"}

        </span>

      </button>


      {expanded && (

        <div

          id="dm-assistant-ai-options"

          className="dm-assistant-ai-options"

        >

          <strong>

            Free on-device intelligence

          </strong>

          <p>

            Enable a local language model for more
            conversational answers. Models execute on
            your device without paid AI API requests.

          </p>

          <p>

            Initial downloads may be hundreds of
            megabytes or larger. Performance depends
            on your browser, memory and GPU.

          </p>

          <label className="dm-assistant-ai-consent">

            <input

              type="checkbox"

              checked={consent}

              disabled={
                busy ||
                enabled ||
                disabled
              }

              onChange={(event) =>
                setConsent(event.target.checked)
              }

            />

            Allow local model downloads.

          </label>


          {!models.length && !enabled && (

            <button

              type="button"

              disabled={
                !consent ||
                busy ||
                disabled
              }

              onClick={() =>
                void discoverModels()
              }

            >

              Discover available models

            </button>

          )}


          {models.length > 0 && !enabled && (

            <>

              <label>

                Language model

                <select

                  value={selectedModel}

                  disabled={busy || disabled}

                  onChange={(event) =>
                    setSelectedModel(event.target.value)
                  }

                >

                  {models.map((model) => (

                    <option

                      key={model.id}

                      value={model.id}

                    >

                      {model.name}

                      {model.memoryMB
                        ? ` (~${Math.round(
                            model.memoryMB
                          )} MB VRAM)`
                        : ""}

                    </option>

                  ))}

                </select>

              </label>

              <button

                type="button"

                disabled={

                  !consent ||

                  !selectedModel ||

                  busy ||

                  disabled

                }

                onClick={() =>
                  void enableLocalAI()
                }

              >

                {busy
                  ? "Preparing model..."
                  : "Download and enable local AI"}

              </button>

            </>

          )}


          {enabled && (

            <button

              type="button"

              disabled={busy || disabled}

              onClick={() =>
                void disableLocalAI()
              }

            >

              Switch to instant search

            </button>

          )}


          {status && (

            <p role="status">

              {status}

            </p>

          )}


          {progress !== null && (

            <progress

              aria-label="Local model loading progress"

              value={
                Math.min(
                  100,
                  Math.max(0, progress)
                )
              }

              max={100}

            />

          )}


          {error && (

            <p role="alert">

              {error}

            </p>

          )}

        </div>

      )}

    </div>

  );

}