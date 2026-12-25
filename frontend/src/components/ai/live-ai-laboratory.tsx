"use client";

import {
  useState,
  useRef,
} from "react";

import type {
  SentimentResult,
  SimilarityResult,
  QuestionAnswerResult,
} from "@/lib/ai/browser-inference";

import type {
  LocalModel,
  LocalGenerationResult,
} from "@/lib/ai/local-language-model";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Live Artificial Intelligence Laboratory
   Version: 1.0

   Real pretrained model inference.
   On-demand browser execution.
   No paid AI API.
   ========================================================= */

type Experiment =
  | "sentiment"
  | "similarity"
  | "question-answering"
  | "generation";

type ExperimentResult =
  | {
      type: "sentiment";
      data: SentimentResult;
    }
  | {
      type: "similarity";
      data: SimilarityResult;
    }
  | {
      type: "question-answering";
      data: QuestionAnswerResult;
    }
  | {
      type: "generation";
      data: LocalGenerationResult;
    };

const experiments: {
  id: Experiment;
  title: string;
  description: string;
}[] = [
  {
    id: "sentiment",
    title: "Neural Sentiment",
    description:
      "Classify English text using a pretrained transformer.",
  },
  {
    id: "similarity",
    title: "Semantic Similarity",
    description:
      "Compare the semantic representations of two sentences.",
  },
  {
    id: "question-answering",
    title: "Extractive Question Answering",
    description:
      "Identify an answer within a supplied reference passage.",
  },
  {
    id: "generation",
    title: "Local Language Generation",
    description:
      "Generate language using an on-device WebGPU model.",
  },
];

export default function LiveAILaboratory() {
  const [active, setActive] =
    useState<Experiment>("sentiment");

  const [consent, setConsent] = useState(false);

  const [busy, setBusy] = useState(false);

  const [status, setStatus] = useState("");

  const [error, setError] = useState("");

  const [progress, setProgress] =
    useState<number | null>(null);

  const [result, setResult] =
    useState<ExperimentResult | null>(null);

  const operationRef = useRef(false);

  const [text, setText] = useState(
    "Artificial intelligence can help us discover meaningful patterns in complex datasets."
  );

  const [secondText, setSecondText] = useState(
    "Machine learning helps identify useful relationships in large collections of data."
  );

  const [context, setContext] = useState(
    "Drashti Mehta holds a Master of Science in Data Science from the University of North Texas. Her professional work spans data science, machine learning, analytics and scientific research."
  );

  const [question, setQuestion] = useState(
    "Where did Drashti complete her master's degree?"
  );

  const [prompt, setPrompt] = useState(
    "Explain overfitting in machine learning in three sentences."
  );

  const [models, setModels] =
    useState<LocalModel[]>([]);

  const [modelId, setModelId] = useState("");

  const [loaded, setLoaded] = useState("");

  function beginOperation() {
    if (operationRef.current) {
      return false;
    }

    operationRef.current = true;
    setBusy(true);
    setError("");
    setProgress(null);

    return true;
  }

  function finishOperation() {
    operationRef.current = false;
    setBusy(false);
    setProgress(null);
  }

  function handleError(value: unknown) {
    setError(
      value instanceof Error
        ? value.message
        : "The model could not complete this operation."
    );

    setStatus("");
  }

  function changeExperiment(id: Experiment) {
    if (busy) return;

    setActive(id);
    setResult(null);
    setError("");
    setStatus("");
  }

  async function discoverModels() {
    if (!consent || !beginOperation()) return;

    try {
      const library = await import(
        "@/lib/ai/local-language-model"
      );

      if (!library.supportsWebGPU()) {
        throw new Error(
          "This device does not expose WebGPU. Try the other AI experiments."
        );
      }

      const available =
        await library.getAvailableLocalModels();

      setModels(available);

      if (!available.length) {
        throw new Error(
          "No matching lightweight models were found in the installed catalog."
        );
      }

      setModelId(available[0].id);

      setStatus(
        `${available.length} candidate models discovered. Hardware compatibility will be checked during loading.`
      );
    } catch (value) {
      handleError(value);
    } finally {
      finishOperation();
    }
  }

  async function prepareLanguageModel() {
    if (!consent || !modelId || !beginOperation()) {
      return;
    }

    try {
      const library = await import(
        "@/lib/ai/local-language-model"
      );

      setStatus("Preparing language model...");
      setLoaded("");

      await library.loadLocalModel(
        modelId,
        (report) => {
          setProgress(report.progress * 100);
          setStatus(report.message);
        }
      );

      setLoaded(modelId);

      setStatus("Language model ready.");
    } catch (value) {
      handleError(value);
    } finally {
      finishOperation();
    }
  }

  async function runExperiment() {
    if (!consent || !beginOperation()) return;

    setResult(null);

    setStatus("Preparing inference engine...");

    try {
      if (active === "generation") {
        const library = await import(
          "@/lib/ai/local-language-model"
        );

        setStatus("Generating response locally...");

        const output =
          await library.generateLocalResponse(prompt);

        setResult({
          type: "generation",
          data: output,
        });
      } else {
        const library = await import(
          "@/lib/ai/browser-inference"
        );

        const report = (event: {
          message: string;
          progress?: number;
        }) => {
          setStatus(event.message);

          setProgress(
            event.progress ?? null
          );
        };

        if (active === "sentiment") {
          const output =
            await library.analyzeSentiment(
              text,
              report
            );

          setResult({
            type: "sentiment",
            data: output,
          });
        }

        if (active === "similarity") {
          const output =
            await library.compareSemanticMeaning(
              text,
              secondText,
              report
            );

          setResult({
            type: "similarity",
            data: output,
          });
        }

        if (active === "question-answering") {
          const output =
            await library.answerFromContext(
              question,
              context,
              report
            );

          setResult({
            type: "question-answering",
            data: output,
          });
        }
      }

      setStatus("Inference completed successfully.");
    } catch (value) {
      handleError(value);
    } finally {
      finishOperation();
    }
  }

  async function releaseModels() {
    if (!beginOperation()) return;

    try {
      const browser = await import(
        "@/lib/ai/browser-inference"
      );

      const language = await import(
        "@/lib/ai/local-language-model"
      );

      await browser.releaseBrowserModels();

      await language.unloadLocalModel();

      setLoaded("");

      setResult(null);

      setStatus(
        "Model sessions released. Downloaded files may remain in your browser cache."
      );
    } catch (value) {
      handleError(value);
    } finally {
      finishOperation();
    }
  }

  return (
    <section
      id="live-ai"
      className="dm-live-ai"
      aria-labelledby="live-ai-heading"
    >
      <header className="dm-live-ai-header">
        <div>
          <p className="dm-eyebrow">
            Intelligence Laboratory / Live inference
          </p>

          <h2 id="live-ai-heading">
            Beyond simulation.
          </h2>

          <p>
            Explore pretrained artificial intelligence models
            executing directly within your browser.
          </p>
        </div>

        <span className="dm-live-ai-runtime">
          ON-DEVICE INFERENCE
        </span>
      </header>

      <div className="dm-live-ai-disclosure">
        <strong>Real models. Local execution.</strong>

        <p>
          These experiments download pretrained model
          files and execute them on your device. Initial
          downloads may be substantial. No paid inference
          API is required. Performance depends on your
          browser, hardware and available memory.
        </p>

        <label className="dm-live-ai-consent">
          <input
            type="checkbox"
            checked={consent}
            disabled={busy}
            onChange={(event) =>
              setConsent(event.target.checked)
            }
          />

          I understand and allow the model downloads.
        </label>
      </div>

      <div
        className="dm-live-ai-experiments"
        role="group"
        aria-label="Select AI experiment"
      >
        {experiments.map((experiment) => (
          <button
            key={experiment.id}
            type="button"
            disabled={busy}
            aria-pressed={active === experiment.id}
            onClick={() =>
              changeExperiment(experiment.id)
            }
          >
            <strong>{experiment.title}</strong>

            <span>{experiment.description}</span>
          </button>
        ))}
      </div>

      <div className="dm-live-ai-workspace">

        {/* Sentiment and similarity text input */}

        {(active === "sentiment" ||
          active === "similarity") && (
          <label>
            {active === "similarity"
              ? "First sentence"
              : "Text to classify"}

            <textarea
              value={text}
              rows={4}
              maxLength={2000}
              disabled={busy}
              onChange={(event) =>
                setText(event.target.value)
              }
            />
          </label>
        )}

        {/* Semantic comparison */}

        {active === "similarity" && (
          <label>
            Second sentence

            <textarea
              value={secondText}
              rows={4}
              maxLength={2000}
              disabled={busy}
              onChange={(event) =>
                setSecondText(event.target.value)
              }
            />
          </label>
        )}

        {/* Extractive question answering */}

        {active === "question-answering" && (
          <>
            <label>
              Reference context

              <textarea
                rows={6}
                value={context}
                maxLength={6000}
                disabled={busy}
                onChange={(event) =>
                  setContext(event.target.value)
                }
              />
            </label>

            <label>
              Question

              <input
                value={question}
                maxLength={500}
                disabled={busy}
                onChange={(event) =>
                  setQuestion(event.target.value)
                }
              />
            </label>
          </>
        )}

        {/* Local generative language model */}

        {active === "generation" && (
          <>
            <button
              type="button"
              className="dm-button dm-button-secondary"
              disabled={busy || !consent}
              onClick={() => void discoverModels()}
            >
              Discover local models
            </button>

            {models.length > 0 && (
              <>
                <label>
                  Language model

                  <select
                    value={modelId}
                    disabled={busy}
                    onChange={(event) =>
                      setModelId(event.target.value)
                    }
                  >
                    {models.map((model) => (
                      <option
                        key={model.id}
                        value={model.id}
                      >
                        {model.id}
                        {model.memoryMB
                          ? ` — ~${Math.round(
                              model.memoryMB
                            )} MB VRAM`
                          : ""}
                      </option>
                    ))}
                  </select>
                </label>

                <button
                  type="button"
                  className="dm-button dm-button-secondary"
                  disabled={
                    busy ||
                    !consent ||
                    !modelId ||
                    loaded === modelId
                  }
                  onClick={() =>
                    void prepareLanguageModel()
                  }
                >
                  {loaded === modelId
                    ? "Model loaded"
                    : "Download and load model"}
                </button>
              </>
            )}

            <label>
              Generation prompt

              <textarea
                rows={5}
                value={prompt}
                maxLength={500}
                disabled={busy}
                onChange={(event) =>
                  setPrompt(event.target.value)
                }
              />
            </label>
          </>
        )}

        <div className="dm-live-ai-actions">
          <button
            type="button"
            className="dm-button dm-button-primary"
            disabled={
              busy ||
              !consent ||
              (
                active === "generation" &&
                (!loaded || loaded !== modelId)
              )
            }
            onClick={() => void runExperiment()}
          >
            {busy ? "Processing..." : "Run live inference"}
          </button>

          <button
            type="button"
            className="dm-button dm-button-secondary"
            disabled={busy}
            onClick={() => void releaseModels()}
          >
            Release model sessions
          </button>
        </div>

        {status && (
          <div className="dm-live-ai-status" role="status">
            <p>{status}</p>

            {progress !== null && (
              <progress
                aria-label="Model loading progress"
                value={Math.max(
                  0,
                  Math.min(100, progress)
                )}
                max={100}
              />
            )}
          </div>
        )}

        {error && (
          <p className="dm-live-ai-error" role="alert">
            {error}
          </p>
        )}

        {result && (
          <div
            className="dm-live-ai-result"
            aria-live="polite"
          >
            <p className="dm-eyebrow">
              Live inference result
            </p>

            {result.type === "sentiment" && (
              <>
                <h3>{result.data.label}</h3>

                <p>
                  Model confidence:{" "}
                  {(result.data.score * 100).toFixed(2)}%
                </p>

                <progress
                  aria-label="Classification confidence"
                  value={result.data.score}
                  max={1}
                />

                <p>
                  This is a binary English sentiment model.
                  It does not provide a neutral class.
                  Confidence is not a guarantee of correctness.
                </p>
              </>
            )}

            {result.type === "similarity" && (
              <>
                <h3>
                  {result.data.similarity.toFixed(4)}
                </h3>

                <p>Cosine similarity</p>

                <p>
                  Embedding dimensions:{" "}
                  {result.data.dimensions}
                </p>

                <p>
                  Higher similarity indicates more closely
                  aligned semantic representations.
                  It does not establish factual equivalence.
                </p>
              </>
            )}

            {result.type === "question-answering" && (
              <>
                <h3>{result.data.answer}</h3>

                <p>
                  Extraction score:{" "}
                  {(result.data.score * 100).toFixed(2)}%
                </p>

                <p>
                  The model extracts a candidate answer
                  from the supplied context. It may return
                  an incorrect span if no answer exists.
                </p>
              </>
            )}

            {result.type === "generation" && (
              <>
                <div className="dm-live-ai-generated-text">
                  {result.data.text}
                </div>

                {result.data.outputTokens !== undefined && (
                  <p>
                    Output tokens:{" "}
                    {result.data.outputTokens}
                  </p>
                )}

                {result.data.tokensPerSecond !== undefined && (
                  <p>
                    End-to-end output rate:{" "}
                    {result.data.tokensPerSecond.toFixed(2)}
                    {" "}tokens/sec
                  </p>
                )}

                <p>
                  Generated text is experimental and may
                  contain inaccurate information.
                </p>
              </>
            )}

            <div className="dm-live-ai-metrics">
              <span>
                Model: {result.data.model}
              </span>

              <span>
                Latency:{" "}
                {result.data.latency.toFixed(1)} ms
              </span>

              <span>
                Execution: Browser
              </span>

              <span>
                Paid API cost: $0
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}