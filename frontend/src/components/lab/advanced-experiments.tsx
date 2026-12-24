"use client";

import {
  useId,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  roundNumber,
  formatNumber,
  generateClassificationDataset,
  splitClassificationDataset,
  trainLogisticRegression,
  predictLogistic,
  predictKNN,
  evaluateClassifier,
  analyzeText,
  activate,
  forwardNeuralNetwork,
  generateTimeSeries,
  forecastTimeSeries,
  evaluateForecast,
  evaluateABTest,
  exampleRecords,
  inspectDataQuality,
  cleanDataset,
  evaluateTextOverlap,
  weightedRubricScore,
  type ClassificationDataset,
  type ClassificationAlgorithm,
  type ActivationFunction,
  type ForecastMethod,
  type DataRecord,
} from "@/lib/math/intelligence";


/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Advanced Computational Experiments
   Version: 1.0
   ========================================================= */


/* =========================================================
   01 — SHARED EXPERIMENT COMPONENTS
   ========================================================= */

function ExperimentFrame({
  id,
  index,
  title,
  subtitle,
  description,
  children,
  limitation,
}: {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  children: ReactNode;
  limitation: string;
}) {

  return (

    <section
      id={id}
      className="dm-lab-playground dm-advanced-experiment"
      aria-labelledby={`${id}-heading`}
    >

      <div className="dm-lab-playground-header">

        <div>

          <p className="dm-eyebrow">
            {`EXPERIMENT / ${index}`}
          </p>

          <h3 id={`${id}-heading`}>

            {title}

            <span>{subtitle}</span>

          </h3>

          <p>{description}</p>

        </div>

        <span className="dm-lab-live-status">

          <span aria-hidden="true" />

          Local computation

        </span>

      </div>

      <div className="dm-advanced-body">

        {children}

      </div>

      <div className="dm-lab-integrity">

        <p className="dm-eyebrow">
          Scientific transparency
        </p>

        <p>{limitation}</p>

      </div>

    </section>

  );

}

function Range({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
}) {

  const id = useId();

  return (

    <div className="dm-lab-range-control">

      <div className="dm-lab-range-label">

        <label htmlFor={id}>{label}</label>

        <output htmlFor={id}>
          {formatNumber(value, step < 1 ? 2 : 0)}
        </output>

      </div>

      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) =>
          onChange(Number(event.currentTarget.value))
        }
      />

      <div
        className="dm-lab-range-limits"
        aria-hidden="true"
      >

        <span>{min}</span>

        <span>{max}</span>

      </div>

    </div>

  );

}

function Choice<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly {
    value: T;
    label: string;
  }[];
  onChange: (value: T) => void;
}) {

  const id = useId();

  return (

    <div className="dm-advanced-choice">

      <label id={id}>{label}</label>

      <div
        role="group"
        aria-labelledby={id}
        className="dm-advanced-choice-buttons"
      >

        {options.map((option) => (

          <button
            key={option.value}
            type="button"
            className="dm-lab-distribution-button"
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
          >

            {option.label}

          </button>

        ))}

      </div>

    </div>

  );

}

function Metrics({
  values,
}: {
  values: {
    label: string;
    value: string | number;
  }[];
}) {

  return (

    <dl className="dm-lab-statistics-grid">

      {values.map((metric) => (

        <div
          className="dm-lab-statistic"
          key={metric.label}
        >

          <dt>{metric.label}</dt>

          <dd>{metric.value}</dd>

        </div>

      ))}

    </dl>

  );

}

function Workspace({
  visual,
  controls,
}: {
  visual: ReactNode;
  controls: ReactNode;
}) {

  return (

    <div className="dm-lab-workspace">

      <div className="dm-lab-visualization">
        {visual}
      </div>

      <div className="dm-lab-controls">

        <p className="dm-eyebrow">
          Experiment parameters
        </p>

        {controls}

      </div>

    </div>

  );

}

function ResetButton({
  onClick,
}: {
  onClick: () => void;
}) {

  return (

    <button
      type="button"
      className="dm-lab-secondary-button dm-advanced-reset"
      onClick={onClick}
    >

      Reset experiment

    </button>

  );

}

function TextInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {

  const id = useId();

  return (

    <div className="dm-advanced-text-field">

      <label htmlFor={id}>{label}</label>

      <textarea
        id={id}
        value={value}
        maxLength={4000}
        rows={5}
        onChange={(event) =>
          onChange(event.currentTarget.value)
        }
      />

      <small>
        {`${value.length} / 4000 characters`}
      </small>

    </div>

  );

}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {

  return (

    <label className="dm-advanced-toggle">

      <input
        type="checkbox"
        checked={checked}
        onChange={(event) =>
          onChange(event.currentTarget.checked)
        }
      />

      <span>{label}</span>

    </label>

  );

}


/* =========================================================
   02 — MACHINE LEARNING PLAYGROUND
   ========================================================= */

export function MachineLearningPlayground() {

  const [dataset, setDataset] =
    useState<ClassificationDataset>("linear");

  const [algorithm, setAlgorithm] =
    useState<ClassificationAlgorithm>("logistic");

  const [size, setSize] = useState(120);

  const [noise, setNoise] = useState(0.1);

  const [neighbors, setNeighbors] = useState(5);

  const [epochs, setEpochs] = useState(150);

  const [learningRate, setLearningRate] =
    useState(0.15);

  const [seed, setSeed] = useState(42);

  const points = useMemo(
    () => generateClassificationDataset(
      size,
      noise,
      seed,
      dataset
    ),
    [size, noise, seed, dataset]
  );

  const { training, testing } = useMemo(
    () => splitClassificationDataset(points),
    [points]
  );

  const model = useMemo(
    () => trainLogisticRegression(
      training,
      epochs,
      learningRate
    ),
    [training, epochs, learningRate]
  );

  const logisticMetrics = useMemo(
    () => evaluateClassifier(
      testing,
      (x, y) => predictLogistic(model, x, y)
    ),
    [testing, model]
  );

  const knnMetrics = useMemo(
    () => evaluateClassifier(
      testing,
      (x, y) =>
        predictKNN(training, x, y, neighbors)
    ),
    [testing, training, neighbors]
  );

  const metrics = algorithm === "logistic"
    ? logisticMetrics
    : knnMetrics;

  const cells = useMemo(() => {

    const resolution = 24;

    return Array.from(
      { length: resolution * resolution },
      (_, index) => {

        const column = index % resolution;

        const row = Math.floor(index / resolution);

        const x =
          -1 + (column + 0.5) * 2 / resolution;

        const y =
          1 - (row + 0.5) * 2 / resolution;

        const probability =
          algorithm === "logistic"
            ? predictLogistic(model, x, y)
            : predictKNN(
                training,
                x,
                y,
                neighbors
              );

        return {

          index,
          column,
          row,

          label: probability >= 0.5 ? 1 : 0,

        };

      }
    );

  }, [algorithm, model, training, neighbors]);

  function reset() {

    setDataset("linear");
    setAlgorithm("logistic");
    setSize(120);
    setNoise(0.1);
    setNeighbors(5);
    setEpochs(150);
    setLearningRate(0.15);
    setSeed(42);

  }

  const percent = (value: number) =>
    `${formatNumber(value * 100, 1)}%`;

  return (

    <ExperimentFrame
      id="machine-learning-playground"
      index="02"
      title="Learning"
      subtitle="from patterns."
      description="Train classification algorithms and investigate how their decision regions respond to dataset structure, noise and model parameters."
      limitation="Models are trained on synthetic observations in the browser. The first 75% of the seeded sample is used for training and the remaining 25% for testing. This small educational experiment does not establish real-world model performance. Repeated tuning against the test set can make its accuracy optimistic. Precision and recall with zero denominators are reported as zero."
    >

      <Workspace

        visual={

          <>

            <h4 className="dm-advanced-chart-heading">
              Classification decision regions
            </h4>

            <svg
              viewBox="0 0 440 440"
              className="dm-advanced-chart"
              role="img"
              aria-label="Classification decision regions with training and test observations"
            >

              {cells.map((cell) => (

                <rect
                  key={cell.index}
                  x={cell.column * 16 + 28}
                  y={cell.row * 16 + 12}
                  width="16"
                  height="16"
                  className={
                    cell.label === 1
                      ? "dm-ml-region-positive"
                      : "dm-ml-region-negative"
                  }
                />

              ))}

              {training.map((point) => (

                <circle
                  key={`training-${point.id}`}
                  cx={roundNumber(
                    28 + (point.x + 1) * 192
                  )}
                  cy={roundNumber(
                    12 + (1 - point.y) * 192
                  )}
                  r="3.5"
                  className={
                    point.label === 1
                      ? "dm-ml-point-positive"
                      : "dm-ml-point-negative"
                  }
                />

              ))}

              {testing.map((point) => (

                <rect
                  key={`testing-${point.id}`}
                  x={roundNumber(
                    24 + (point.x + 1) * 192
                  )}
                  y={roundNumber(
                    8 + (1 - point.y) * 192
                  )}
                  width="8"
                  height="8"
                  className={
                    point.label === 1
                      ? "dm-ml-point-positive"
                      : "dm-ml-point-negative"
                  }
                  stroke="var(--foreground)"
                  strokeWidth="1"
                />

              ))}

              <rect
                x="28"
                y="12"
                width="384"
                height="384"
                fill="none"
                stroke="var(--border)"
              />

              <text
                x="220"
                y="425"
                textAnchor="middle"
                className="dm-lab-chart-label"
              >
                Feature X
              </text>

              <text
                x="12"
                y="204"
                transform="rotate(-90 12 204)"
                textAnchor="middle"
                className="dm-lab-chart-label"
              >
                Feature Y
              </text>

            </svg>

            <p className="dm-advanced-note">

              Blue = class 0 · Jade = class 1

              <br />

              Circles = training · Squares = testing

            </p>

            <Metrics values={[

              {
                label: "Test accuracy",
                value: percent(metrics.accuracy),
              },

              {
                label: "Precision",
                value: percent(metrics.precision),
              },

              {
                label: "Recall",
                value: percent(metrics.recall),
              },

              {
                label: "F1 score",
                value: percent(metrics.f1),
              },

              {
                label: "Training records",
                value: training.length,
              },

              {
                label: "Test records",
                value: testing.length,
              },

            ]} />

          </>

        }

        controls={

          <>

            <Choice<ClassificationAlgorithm>
              label="Learning algorithm"
              value={algorithm}
              options={[
                {
                  value: "logistic",
                  label: "Logistic regression",
                },
                {
                  value: "knn",
                  label: "KNN",
                },
              ]}
              onChange={setAlgorithm}
            />

            <Choice<ClassificationDataset>
              label="Dataset structure"
              value={dataset}
              options={[
                { value: "linear", label: "Linear" },
                { value: "xor", label: "XOR" },
                { value: "circles", label: "Circles" },
              ]}
              onChange={setDataset}
            />

            <Range
              label="Dataset size"
              value={size}
              min={40}
              max={240}
              step={20}
              onChange={setSize}
            />

            <Range
              label="Label noise"
              value={noise}
              min={0}
              max={0.5}
              step={0.05}
              onChange={setNoise}
            />

            {algorithm === "logistic" ? (

              <>

                <Range
                  label="Training epochs"
                  value={epochs}
                  min={20}
                  max={300}
                  step={10}
                  onChange={setEpochs}
                />

                <Range
                  label="Learning rate"
                  value={learningRate}
                  min={0.01}
                  max={0.5}
                  step={0.01}
                  onChange={setLearningRate}
                />

              </>

            ) : (

              <Range
                label="Nearest neighbors"
                value={neighbors}
                min={1}
                max={15}
                step={2}
                onChange={setNeighbors}
              />

            )}

            <p className="dm-advanced-note">
              {`Random seed: ${seed}`}
            </p>

            <button
              type="button"
              className="dm-lab-primary-button"
              onClick={() =>
                setSeed((previous) =>
                  (previous + 1) >>> 0
                )
              }
            >

              Generate new dataset

              <span aria-hidden="true">↻</span>

            </button>

            <ResetButton onClick={reset} />

          </>

        }

      />

      <div className="dm-advanced-results-grid">

        <div className="dm-advanced-panel">

          <h4>Confusion matrix</h4>

          <table className="dm-advanced-table">

            <caption>
              Held-out test observations
            </caption>

            <thead>

              <tr>
                <th scope="col">Actual</th>
                <th scope="col">Predicted 0</th>
                <th scope="col">Predicted 1</th>
              </tr>

            </thead>

            <tbody>

              <tr>

                <th scope="row">Class 0</th>

                <td>{metrics.trueNegative}</td>

                <td>{metrics.falsePositive}</td>

              </tr>

              <tr>

                <th scope="row">Class 1</th>

                <td>{metrics.falseNegative}</td>

                <td>{metrics.truePositive}</td>

              </tr>

            </tbody>

          </table>

        </div>

        <div className="dm-advanced-panel">

          <h4>Model comparison</h4>

          <table className="dm-advanced-table">

            <thead>

              <tr>

                <th scope="col">Model</th>

                <th scope="col">Accuracy</th>

                <th scope="col">F1</th>

              </tr>

            </thead>

            <tbody>

              <tr>

                <th scope="row">Logistic</th>

                <td>
                  {percent(logisticMetrics.accuracy)}
                </td>

                <td>
                  {percent(logisticMetrics.f1)}
                </td>

              </tr>

              <tr>

                <th scope="row">KNN</th>

                <td>{percent(knnMetrics.accuracy)}</td>

                <td>{percent(knnMetrics.f1)}</td>

              </tr>

            </tbody>

          </table>

          <p className="dm-advanced-note">

            {`Final logistic training loss: ${
              formatNumber(
                model.loss[model.loss.length - 1],
                4
              )
            }`}

          </p>

        </div>

      </div>

    </ExperimentFrame>

  );

}


/* =========================================================
   03 — NATURAL LANGUAGE PROCESSING
   ========================================================= */

const defaultText =

  "Artificial intelligence creates useful opportunities " +
  "for scientific research. A reliable model can improve " +
  "decision making, but poor data and confusing results " +
  "can create difficult problems. Good evaluation is essential.";

export function LanguagePlayground() {

  const [text, setText] = useState(defaultText);

  const [removeStopWords, setRemoveStopWords] =
    useState(true);

  const result = useMemo(
    () => analyzeText(text, removeStopWords),
    [text, removeStopWords]
  );

  const maximum = Math.max(
    1,
    ...result.keywords.map((word) => word.count)
  );

  return (

    <ExperimentFrame
      id="language-playground"
      index="03"
      title="The language"
      subtitle="laboratory."
      description="Transform written language into structured numerical features and explore word frequencies, lexical diversity and simple sentiment indicators."
      limitation="This is a deterministic English lexicon demonstration, not a trained sentiment model or a large language model. It cannot reliably understand negation, sarcasm, context or multilingual sentiment. A neutral result may simply mean that no lexicon words matched."
    >

      <Workspace

        visual={

          <>

            <h4 className="dm-advanced-chart-heading">
              Linguistic features
            </h4>

            <Metrics values={[

              {
                label: "Words",
                value: result.wordCount,
              },

              {
                label: "Unique words",
                value: result.uniqueWords,
              },

              {
                label: "Lexical diversity",
                value: `${
                  formatNumber(
                    result.lexicalDiversity * 100,
                    1
                  )
                }%`,
              },

            ]} />

            <h4 className="dm-advanced-chart-heading">
              Keyword frequencies
            </h4>

            <div className="dm-advanced-bars">

              {result.keywords.map((word) => (

                <div
                  key={word.word}
                  className="dm-advanced-bar-row"
                >

                  <span>{word.word}</span>

                  <div className="dm-advanced-bar-track">

                    <div
                      className="dm-advanced-bar-fill"
                      style={{
                        width: `${
                          roundNumber(
                            word.count / maximum * 100
                          )
                        }%`,
                      }}
                    />

                  </div>

                  <strong>{word.count}</strong>

                </div>

              ))}

              {result.keywords.length === 0 && (

                <p className="dm-advanced-note">
                  Enter text to generate word frequencies.
                </p>

              )}

            </div>

            <div className="dm-advanced-sentiment">

              <p className="dm-eyebrow">
                Lexicon-based sentiment
              </p>

              <h4>{result.sentiment}</h4>

              <Metrics values={[

                {
                  label: "Positive matches",
                  value: result.positive,
                },

                {
                  label: "Negative matches",
                  value: result.negative,
                },

                {
                  label: "Sentiment index",
                  value: formatNumber(
                    result.sentimentScore
                  ),
                },

              ]} />

            </div>

          </>

        }

        controls={

          <>

            <TextInput
              label="Text to analyze"
              value={text}
              onChange={setText}
            />

            <Toggle
              label="Remove common English stop words from keyword frequencies"
              checked={removeStopWords}
              onChange={setRemoveStopWords}
            />

            <ResetButton onClick={() => {

              setText(defaultText);

              setRemoveStopWords(true);

            }} />

          </>

        }

      />

      <div className="dm-advanced-panel">

        <h4>Tokenized representation</h4>

        <div className="dm-advanced-token-list">

          {result.processed.slice(0, 100).map(
            (token, index) => (

              <span key={`${index}-${token}`}>
                {token}
              </span>

            )
          )}

        </div>

        <p className="dm-advanced-note">

          {`Displaying ${
            Math.min(100, result.processed.length)
          } of ${
            result.processed.length
          } processed tokens.`}

        </p>

      </div>

    </ExperimentFrame>

  );

}


/* =========================================================
   04 — NEURAL INTELLIGENCE
   ========================================================= */

export function NeuralPlayground() {

  const [inputX, setInputX] = useState(0.8);

  const [inputY, setInputY] = useState(0.4);

  const [weight, setWeight] = useState(1);

  const [bias, setBias] = useState(0);

  const [activation, setActivation] =
    useState<ActivationFunction>("relu");

  const network = forwardNeuralNetwork(
    inputX,
    inputY,
    weight,
    bias,
    activation
  );

  const inputs = [
    { x: 70, y: 105, value: inputX },
    { x: 70, y: 235, value: inputY },
  ];

  const hidden = network.hidden.map(
    (value, index) => ({
      x: 250,
      y: 60 + index * 110,
      value,
    })
  );

  const output = {
    x: 430,
    y: 170,
    value: network.output,
  };

  const activationPath = Array.from(
    { length: 101 },
    (_, index) => {

      const x = -4 + index * 0.08;

      const value = activate(x, activation);

      return `${
        index === 0 ? "M" : "L"
      }${roundNumber(30 + index * 4, 3)} ${
        roundNumber(125 - value * 22, 3)
      }`;

    }
  ).join(" ");

  return (

    <ExperimentFrame
      id="neural-playground"
      index="04"
      title="Inside the"
      subtitle="learning network."
      description="Explore a small feedforward neural network and observe the effect of input values, connection weights, biases and nonlinear activation functions."
      limitation="This educational network performs actual forward propagation through two input nodes, three hidden neurons and one sigmoid output. Weights are manually controlled rather than learned through backpropagation. Its output is an activation value, not a calibrated real-world prediction."
    >

      <Workspace

        visual={

          <>

            <h4 className="dm-advanced-chart-heading">
              Forward propagation
            </h4>

            <svg
              viewBox="0 0 500 330"
              className="dm-advanced-chart"
              role="img"
              aria-label="Neural network with two inputs, three hidden neurons and one output"
            >

              {inputs.flatMap((input, i) =>

                hidden.map((node, j) => (

                  <line
                    key={`input-${i}-${j}`}
                    x1={input.x}
                    y1={input.y}
                    x2={node.x}
                    y2={node.y}
                    className="dm-neural-connection"
                  />

                ))

              )}

              {hidden.map((node, index) => (

                <line
                  key={`hidden-${index}`}
                  x1={node.x}
                  y1={node.y}
                  x2={output.x}
                  y2={output.y}
                  className="dm-neural-connection"
                  strokeWidth={
                    roundNumber(
                      1 + Math.min(
                        4,
                        Math.abs(node.value)
                      )
                    )
                  }
                />

              ))}

              {[...inputs, ...hidden, output].map(
                (node, index) => (

                  <g key={index}>

                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="33"
                      className="dm-neural-node"
                    />

                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={roundNumber(
                        8 + Math.min(
                          1,
                          Math.abs(node.value)
                        ) * 20
                      )}
                      className="dm-neural-activation"
                    />

                    <text
                      x={node.x}
                      y={node.y + 4}
                      textAnchor="middle"
                      className="dm-neural-value"
                    >

                      {formatNumber(node.value)}

                    </text>

                  </g>

                )
              )}

              <text
                x="70"
                y="315"
                textAnchor="middle"
                className="dm-lab-chart-label"
              >
                Input
              </text>

              <text
                x="250"
                y="315"
                textAnchor="middle"
                className="dm-lab-chart-label"
              >
                Hidden
              </text>

              <text
                x="430"
                y="315"
                textAnchor="middle"
                className="dm-lab-chart-label"
              >
                Output
              </text>

            </svg>

            <Metrics values={[

              {
                label: "Hidden neuron 1",
                value: formatNumber(network.hidden[0]),
              },

              {
                label: "Hidden neuron 2",
                value: formatNumber(network.hidden[1]),
              },

              {
                label: "Hidden neuron 3",
                value: formatNumber(network.hidden[2]),
              },

              {
                label: "Output activation",
                value: formatNumber(network.output, 4),
              },

            ]} />

          </>

        }

        controls={

          <>

            <Choice<ActivationFunction>
              label="Hidden activation"
              value={activation}
              options={[
                { value: "relu", label: "ReLU" },
                { value: "sigmoid", label: "Sigmoid" },
                { value: "tanh", label: "Tanh" },
              ]}
              onChange={setActivation}
            />

            <Range
              label="Input X"
              value={inputX}
              min={-2}
              max={2}
              step={0.1}
              onChange={setInputX}
            />

            <Range
              label="Input Y"
              value={inputY}
              min={-2}
              max={2}
              step={0.1}
              onChange={setInputY}
            />

            <Range
              label="Adjustable weight"
              value={weight}
              min={-3}
              max={3}
              step={0.1}
              onChange={setWeight}
            />

            <Range
              label="Bias"
              value={bias}
              min={-2}
              max={2}
              step={0.1}
              onChange={setBias}
            />

            <ResetButton onClick={() => {

              setInputX(0.8);

              setInputY(0.4);

              setWeight(1);

              setBias(0);

              setActivation("relu");

            }} />

          </>

        }

      />

      <div className="dm-advanced-panel">

        <h4>Activation function</h4>

        <svg
          viewBox="0 0 460 190"
          className="dm-advanced-chart dm-activation-chart"
          role="img"
          aria-label={`Graph of the ${activation} activation function`}
        >

          <path
            d="M30 125H430 M230 15V170"
            fill="none"
            stroke="var(--border)"
          />

          <path
            d={activationPath}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.5"
          />

          <text
            x="30"
            y="185"
            className="dm-lab-chart-label"
          >
            -4
          </text>

          <text
            x="230"
            y="185"
            textAnchor="middle"
            className="dm-lab-chart-label"
          >
            0
          </text>

          <text
            x="430"
            y="185"
            textAnchor="end"
            className="dm-lab-chart-label"
          >
            4
          </text>

        </svg>

        <p className="dm-advanced-note">

          Activation functions introduce nonlinear behavior
          into neural networks. Without nonlinear activation,
          stacked linear transformations remain linear.

        </p>

      </div>

    </ExperimentFrame>

  );

}


/* =========================================================
   05 — FORECASTING PLAYGROUND
   ========================================================= */

export function ForecastingPlayground() {

  const [trend, setTrend] = useState(0.5);

  const [seasonality, setSeasonality] = useState(8);

  const [noise, setNoise] = useState(2);

  const [seed, setSeed] = useState(42);

  const [windowSize, setWindowSize] = useState(5);

  const [alpha, setAlpha] = useState(0.3);

  const [method, setMethod] =
    useState<ForecastMethod>("moving-average");

  const observations = useMemo(
    () => generateTimeSeries(
      72,
      trend,
      seasonality,
      noise,
      seed
    ),
    [trend, seasonality, noise, seed]
  );

  const training = observations.slice(0, 60);

  const testing = observations.slice(60);

  const prediction = forecastTimeSeries(
    training,
    12,
    method,
    windowSize,
    alpha
  );

  const metrics = evaluateForecast(
    testing,
    prediction
  );

  const future = forecastTimeSeries(
    observations,
    12,
    method,
    windowSize,
    alpha
  );

  const allValues = [
    ...observations,
    ...prediction,
    ...future,
  ];

  const minimum = Math.min(...allValues) - 2;

  const maximum = Math.max(...allValues) + 2;

  const xScale = (index: number) =>
    roundNumber(40 + index / 83 * 550, 4);

  const yScale = (value: number) =>
    roundNumber(
      240 -
      (value - minimum) /
      (maximum - minimum) * 210,
      4
    );

  const line = (
    values: number[],
    offset: number
  ) => values.map((value, index) =>

    `${index === 0 ? "M" : "L"}${
      xScale(index + offset)
    } ${yScale(value)}`

  ).join(" ");

  return (

    <ExperimentFrame
      id="forecasting-playground"
      index="05"
      title="The mathematics"
      subtitle="of tomorrow."
      description="Generate a time series and investigate how simple forecasting algorithms respond to changes in trends, seasonal patterns and random noise."
      limitation="All observations are synthetic. The first 60 observations train the selected forecasting method, while the following 12 evaluate a fixed-origin forecast. The final 12 projected periods use all 72 observations. Moving averages and simple exponential smoothing do not explicitly model seasonality or extrapolate trends. Forecasts shown here are not financial predictions."
    >

      <Workspace

        visual={

          <>

            <h4 className="dm-advanced-chart-heading">
              Observations and forecast
            </h4>

            <svg
              viewBox="0 0 630 280"
              className="dm-advanced-chart"
              role="img"
              aria-label="Time series with training observations, holdout observations and forecast"
            >

              {[0, 1, 2, 3, 4].map((index) => {

                const value =
                  minimum +
                  (maximum - minimum) * index / 4;

                const y = yScale(value);

                return (

                  <g key={index}>

                    <line
                      x1="40"
                      x2="590"
                      y1={y}
                      y2={y}
                      className="dm-lab-chart-gridline"
                    />

                    <text
                      x="33"
                      y={roundNumber(y + 4)}
                      textAnchor="end"
                      className="dm-lab-chart-tick"
                    >
                      {formatNumber(value, 0)}
                    </text>

                  </g>

                );

              })}

              <rect
                x={xScale(59)}
                y="25"
                width={roundNumber(
                  xScale(71) - xScale(59)
                )}
                height="215"
                fill="var(--accent)"
                opacity="0.07"
              />

              <path
                d={line(training, 0)}
                className="dm-forecast-observed"
              />

              <path
                d={line(
                  [training[59], ...testing],
                  59
                )}
                className="dm-forecast-test"
              />

              <path
                d={line(
                  [training[59], ...prediction],
                  59
                )}
                className="dm-forecast-predicted"
              />

              <path
                d={line(
                  [observations[71], ...future],
                  71
                )}
                className="dm-forecast-future"
              />

              <text
                x="315"
                y="270"
                textAnchor="middle"
                className="dm-lab-chart-label"
              >
                Time periods
              </text>

            </svg>

            <div className="dm-forecast-legend">

              <span>Blue — training</span>

              <span>Jade — holdout</span>

              <span>Gold dashed — test forecast</span>

              <span>Coral dotted — future forecast</span>

            </div>

            <Metrics values={[

              {
                label: "Holdout MAE",
                value: formatNumber(metrics.mae),
              },

              {
                label: "Holdout RMSE",
                value: formatNumber(metrics.rmse),
              },

              {
                label: "Next forecast",
                value: formatNumber(future[0]),
              },

            ]} />

          </>

        }

        controls={

          <>

            <Choice<ForecastMethod>
              label="Forecast method"
              value={method}
              options={[
                {
                  value: "moving-average",
                  label: "Moving average",
                },
                {
                  value: "exponential-smoothing",
                  label: "Exp. smoothing",
                },
              ]}
              onChange={setMethod}
            />

            <Range
              label="Trend per period"
              value={trend}
              min={-0.5}
              max={1.5}
              step={0.1}
              onChange={setTrend}
            />

            <Range
              label="Seasonal amplitude"
              value={seasonality}
              min={0}
              max={20}
              onChange={setSeasonality}
            />

            <Range
              label="Random noise"
              value={noise}
              min={0}
              max={10}
              step={0.5}
              onChange={setNoise}
            />

            {method === "moving-average" ? (

              <Range
                label="Moving average window"
                value={windowSize}
                min={2}
                max={15}
                onChange={setWindowSize}
              />

            ) : (

              <Range
                label="Smoothing coefficient"
                value={alpha}
                min={0.05}
                max={0.95}
                step={0.05}
                onChange={setAlpha}
              />

            )}

            <button
              type="button"
              className="dm-lab-primary-button"
              onClick={() =>
                setSeed((previous) =>
                  (previous + 1) >>> 0
                )
              }
            >
              Generate new time series
            </button>

            <ResetButton onClick={() => {

              setTrend(0.5);

              setSeasonality(8);

              setNoise(2);

              setSeed(42);

              setWindowSize(5);

              setAlpha(0.3);

              setMethod("moving-average");

            }} />

          </>

        }

      />

    </ExperimentFrame>

  );

}


/* =========================================================
   06 — A/B TESTING LABORATORY
   ========================================================= */

export function ExperimentationPlayground() {

  const [visitorsA, setVisitorsA] = useState(1000);

  const [visitorsB, setVisitorsB] = useState(1000);

  const [conversionA, setConversionA] = useState(10);

  const [conversionB, setConversionB] = useState(12);

  const successesA = Math.round(
    visitorsA * conversionA / 100
  );

  const successesB = Math.round(
    visitorsB * conversionB / 100
  );

  const result = evaluateABTest(
    visitorsA,
    successesA,
    visitorsB,
    successesB
  );

  const maximumRate = Math.max(
    0.01,
    result.rateA,
    result.rateB
  );

  return (

    <ExperimentFrame
      id="experimentation-playground"
      index="06"
      title="Evidence before"
      subtitle="decisions."
      description="Compare two experimental groups and investigate how sample size, conversion rates and uncertainty influence statistical inference."
      limitation="This calculator uses a two-sided pooled two-proportion z-test and an approximate unpooled 95% confidence interval. It assumes independent observations and a fixed analysis plan. Random assignment, valid measurements, adequate expected counts and other experimental safeguards are necessary for causal interpretation. Statistical significance alone does not establish practical importance."
    >

      <Workspace

        visual={

          <>

            <h4 className="dm-advanced-chart-heading">
              Observed conversion rates
            </h4>

            <div className="dm-ab-bars">

              {[
                {
                  label: "Control A",
                  rate: result.rateA,
                  visitors: visitorsA,
                  successes: successesA,
                },
                {
                  label: "Treatment B",
                  rate: result.rateB,
                  visitors: visitorsB,
                  successes: successesB,
                },
              ].map((group, index) => (

                <div
                  key={group.label}
                  className="dm-ab-group"
                >

                  <p>{group.label}</p>

                  <strong>

                    {`${formatNumber(group.rate * 100)}%`}

                  </strong>

                  <div className="dm-ab-track">

                    <div
                      className={
                        index === 0
                          ? "dm-ab-fill-a"
                          : "dm-ab-fill-b"
                      }
                      style={{
                        width: `${
                          roundNumber(
                            group.rate /
                            maximumRate * 100
                          )
                        }%`,
                      }}
                    />

                  </div>

                  <small>

                    {`${group.successes} conversions / ${group.visitors} visitors`}

                  </small>

                </div>

              ))}

            </div>

            <Metrics values={[

              {
                label: "Absolute difference",
                value: `${
                  formatNumber(
                    result.difference * 100
                  )
                } pp`,
              },

              {
                label: "Relative lift",
                value: result.relativeLift === null
                  ? "Undefined"
                  : `${
                      formatNumber(
                        result.relativeLift * 100
                      )
                    }%`,
              },

              {
                label: "Z statistic",
                value: result.approximationValid
                  ? formatNumber(result.z)
                  : "N/A",
              },

              {
                label: "P-value",
                value: result.approximationValid
                  ? result.pValue < 0.0001
                    ? "<0.0001"
                    : formatNumber(result.pValue, 4)
                  : "N/A",
              },

            ]} />

            <div className="dm-advanced-panel">

              <p className="dm-eyebrow">
                Statistical interpretation
              </p>

              <h4>

                {!result.approximationValid

                  ? "Insufficient expected counts"

                  : result.significant

                    ? "Statistically significant"

                    : "Insufficient evidence of a difference"}

              </h4>

              <p className="dm-advanced-note">

                {result.approximationValid

                  ? `Approximate 95% confidence interval: ${
                      formatNumber(result.lower * 100)
                    } to ${
                      formatNumber(result.upper * 100)
                    } percentage points.`

                  : "Increase the sample size or use an exact statistical method."}

              </p>

            </div>

          </>

        }

        controls={

          <>

            <Range
              label="Control visitors"
              value={visitorsA}
              min={100}
              max={10000}
              step={100}
              onChange={setVisitorsA}
            />

            <Range
              label="Treatment visitors"
              value={visitorsB}
              min={100}
              max={10000}
              step={100}
              onChange={setVisitorsB}
            />

            <Range
              label="Target control conversion (%)"
              value={conversionA}
              min={1}
              max={50}
              step={0.5}
              onChange={setConversionA}
            />

            <Range
              label="Target treatment conversion (%)"
              value={conversionB}
              min={1}
              max={50}
              step={0.5}
              onChange={setConversionB}
            />

            <p className="dm-advanced-note">

              Significance threshold: 0.05.
              Conversion counts are rounded to whole
              observations before analysis.

            </p>

            <ResetButton onClick={() => {

              setVisitorsA(1000);

              setVisitorsB(1000);

              setConversionA(10);

              setConversionB(12);

            }} />

          </>

        }

      />

    </ExperimentFrame>

  );

}


/* =========================================================
   07 — DATA ENGINEERING & QUALITY
   ========================================================= */

function DatasetTable({
  records,
  caption,
}: {
  records: DataRecord[];
  caption: string;
}) {

  return (

    <div
      className="dm-lab-table-wrapper"
      role="region"
      aria-label={caption}
      tabIndex={0}
    >

      <table className="dm-advanced-table">

        <caption>{caption}</caption>

        <thead>

          <tr>

            <th scope="col">Record</th>

            <th scope="col">Category</th>

            <th scope="col">Value</th>

            <th scope="col">Validation</th>

          </tr>

        </thead>

        <tbody>

          {records.map((record, index) => (

            <tr key={`${record.id}-${index}`}>

              <th scope="row">{record.id}</th>

              <td>{record.category}</td>

              <td>

                {record.value === null
                  ? "Missing"
                  : formatNumber(record.value, 1)}

              </td>

              <td>

                {record.value === null

                  ? "Incomplete"

                  : record.value < 0 ||
                    record.value > 100

                    ? "Outside range"

                    : records
                        .slice(0, index)
                        .some(
                          (previous) =>
                            previous.id === record.id
                        )

                      ? "Duplicate ID"

                      : "Valid"}

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export function DataQualityPlayground() {

  const [removeDuplicates, setRemoveDuplicates] =
    useState(false);

  const [fillMissing, setFillMissing] =
    useState(false);

  const [removeOutliers, setRemoveOutliers] =
    useState(false);

  const cleaned = useMemo(
    () => cleanDataset(
      exampleRecords,
      removeDuplicates,
      fillMissing,
      removeOutliers
    ),
    [removeDuplicates, fillMissing, removeOutliers]
  );

  const before = inspectDataQuality(exampleRecords);

  const after = inspectDataQuality(cleaned);

  return (

    <ExperimentFrame
      id="data-quality-playground"
      index="07"
      title="From raw data"
      subtitle="to intelligence."
      description="Investigate a dataset containing duplicate identifiers, missing values and invalid observations. Apply transformations and observe their effect on data quality."
      limitation="This demonstration uses fabricated educational records and a predefined valid range of 0–100. Duplicate IDs are resolved by keeping the first occurrence. Missing values are replaced with the median of the retained finite observations. Real data requires domain-specific validation, provenance, appropriate missingness analysis and careful review before records are removed."
    >

      <Workspace

        visual={

          <>

            <h4 className="dm-advanced-chart-heading">
              Data quality assessment
            </h4>

            <table className="dm-advanced-table">

              <thead>

                <tr>

                  <th scope="col">Metric</th>

                  <th scope="col">Original</th>

                  <th scope="col">Processed</th>

                </tr>

              </thead>

              <tbody>

                {[
                  {
                    label: "Records",
                    before: before.records,
                    after: after.records,
                  },
                  {
                    label: "Missing values",
                    before: before.missing,
                    after: after.missing,
                  },
                  {
                    label: "Duplicate IDs",
                    before: before.duplicates,
                    after: after.duplicates,
                  },
                  {
                    label: "Invalid values",
                    before: before.outliers,
                    after: after.outliers,
                  },
                  {
                    label: "Completeness",
                    before: `${
                      formatNumber(
                        before.completeness * 100,
                        1
                      )
                    }%`,
                    after: `${
                      formatNumber(
                        after.completeness * 100,
                        1
                      )
                    }%`,
                  },
                ].map((metric) => (

                  <tr key={metric.label}>

                    <th scope="row">{metric.label}</th>

                    <td>{metric.before}</td>

                    <td>{metric.after}</td>

                  </tr>

                ))}

              </tbody>

            </table>

            <Metrics values={[

              {
                label: "Retained records",
                value: after.records,
              },

              {
                label: "Removed records",
                value: before.records - after.records,
              },

              {
                label: "Completeness",
                value: `${
                  formatNumber(
                    after.completeness * 100,
                    1
                  )
                }%`,
              },

            ]} />

          </>

        }

        controls={

          <>

            <h4>Transformation pipeline</h4>

            <Toggle
              label="Remove duplicate record IDs"
              checked={removeDuplicates}
              onChange={setRemoveDuplicates}
            />

            <Toggle
              label="Remove values outside the valid range"
              checked={removeOutliers}
              onChange={setRemoveOutliers}
            />

            <Toggle
              label="Impute missing values using the median"
              checked={fillMissing}
              onChange={setFillMissing}
            />

            <button
              type="button"
              className="dm-lab-primary-button"
              onClick={() => {

                setRemoveDuplicates(true);

                setRemoveOutliers(true);

                setFillMissing(true);

              }}
            >

              Apply all transformations

            </button>

            <ResetButton onClick={() => {

              setRemoveDuplicates(false);

              setRemoveOutliers(false);

              setFillMissing(false);

            }} />

          </>

        }

      />

      <div className="dm-advanced-results-grid">

        <div className="dm-advanced-panel">

          <DatasetTable
            records={exampleRecords}
            caption="Original dataset"
          />

        </div>

        <div className="dm-advanced-panel">

          <DatasetTable
            records={cleaned}
            caption="Processed dataset"
          />

        </div>

      </div>

    </ExperimentFrame>

  );

}


/* =========================================================
   08 — LLM EVALUATION ARENA
   ========================================================= */

const defaultReference =

  "Random sampling helps researchers estimate population " +
  "characteristics. Larger samples generally reduce " +
  "sampling variability, but biased sampling can produce " +
  "unreliable conclusions.";

const defaultCandidateA =

  "Random sampling estimates population characteristics. " +
  "Larger samples reduce sampling variability, although " +
  "biased sampling may produce unreliable conclusions.";

const defaultCandidateB =

  "Larger samples always eliminate bias and guarantee " +
  "accurate conclusions about a population.";

const dimensions = [

  "Factual accuracy",

  "Completeness",

  "Readability",

  "Actionability",

];

export function LLMEvaluationPlayground() {

  const [reference, setReference] =
    useState(defaultReference);

  const [candidateA, setCandidateA] =
    useState(defaultCandidateA);

  const [candidateB, setCandidateB] =
    useState(defaultCandidateB);

  const [scoresA, setScoresA] =
    useState([0, 0, 0, 0]);

  const [scoresB, setScoresB] =
    useState([0, 0, 0, 0]);

  const [reviewedA, setReviewedA] =
    useState(false);

  const [reviewedB, setReviewedB] =
    useState(false);

  const [weights, setWeights] =
    useState([40, 30, 20, 10]);

  const overlapA = useMemo(
    () => evaluateTextOverlap(
      reference,
      candidateA
    ),
    [reference, candidateA]
  );

  const overlapB = useMemo(
    () => evaluateTextOverlap(
      reference,
      candidateB
    ),
    [reference, candidateB]
  );

  const rubricA = weightedRubricScore(
    scoresA,
    weights
  );

  const rubricB = weightedRubricScore(
    scoresB,
    weights
  );

  const totalWeight = weights.reduce(
    (sum, value) => sum + value,
    0
  );

  return (

    <ExperimentFrame
      id="llm-evaluation-playground"
      index="08"
      title="Beyond the"
      subtitle="generated answer."
      description="Compare two candidate responses using calculated reference-token overlap and a configurable human evaluation rubric inspired by scientific language model evaluation."
      limitation="This arena does not call or impersonate external language models. Example responses are illustrative text, not measured model outputs. Token overlap is a lexical metric and does not establish factual correctness. Rubric scores are entered manually by the visitor and are not automated model judgments or results from the MedEval study."
    >

      <TextInput
        label="Reference answer"
        value={reference}
        onChange={(value) => {

          setReference(value);

          setReviewedA(false);

          setReviewedB(false);

        }}
      />

      <div className="dm-advanced-results-grid">

        <div className="dm-advanced-panel">

          <TextInput
            label="Candidate response A"
            value={candidateA}
            onChange={(value) => {

              setCandidateA(value);

              setReviewedA(false);

            }}
          />

          <Metrics values={[

            {
              label: "Overlap precision",
              value: `${
                formatNumber(
                  overlapA.precision * 100,
                  1
                )
              }%`,
            },

            {
              label: "Overlap recall",
              value: `${
                formatNumber(
                  overlapA.recall * 100,
                  1
                )
              }%`,
            },

            {
              label: "Token F1",
              value: `${
                formatNumber(overlapA.f1 * 100, 1)
              }%`,
            },

          ]} />

          {dimensions.map((dimension, index) => (

            <Range
              key={dimension}
              label={`A — ${dimension}`}
              value={scoresA[index]}
              min={0}
              max={10}
              onChange={(value) => {

                setScoresA((previous) =>
                  previous.map((score, i) =>
                    i === index ? value : score
                  )
                );

                setReviewedA(false);

              }}
            />

          ))}

          <Toggle
            label="I have completed the manual review of response A"
            checked={reviewedA}
            onChange={setReviewedA}
          />

        </div>

        <div className="dm-advanced-panel">

          <TextInput
            label="Candidate response B"
            value={candidateB}
            onChange={(value) => {

              setCandidateB(value);

              setReviewedB(false);

            }}
          />

          <Metrics values={[

            {
              label: "Overlap precision",
              value: `${
                formatNumber(
                  overlapB.precision * 100,
                  1
                )
              }%`,
            },

            {
              label: "Overlap recall",
              value: `${
                formatNumber(
                  overlapB.recall * 100,
                  1
                )
              }%`,
            },

            {
              label: "Token F1",
              value: `${
                formatNumber(overlapB.f1 * 100, 1)
              }%`,
            },

          ]} />

          {dimensions.map((dimension, index) => (

            <Range
              key={dimension}
              label={`B — ${dimension}`}
              value={scoresB[index]}
              min={0}
              max={10}
              onChange={(value) => {

                setScoresB((previous) =>
                  previous.map((score, i) =>
                    i === index ? value : score
                  )
                );

                setReviewedB(false);

              }}
            />

          ))}

          <Toggle
            label="I have completed the manual review of response B"
            checked={reviewedB}
            onChange={setReviewedB}
          />

        </div>

      </div>

      <div className="dm-advanced-results-grid">

        <div className="dm-advanced-panel">

          <h4>Rubric importance weights</h4>

          {dimensions.map((dimension, index) => (

            <Range
              key={dimension}
              label={dimension}
              value={weights[index]}
              min={0}
              max={100}
              step={5}
              onChange={(value) =>

                setWeights((previous) =>
                  previous.map((weight, i) =>
                    i === index ? value : weight
                  )
                )

              }
            />

          ))}

          <p className="dm-advanced-note">

            Relative weights are normalized by their sum.
            At least one weight must be greater than zero.

          </p>

        </div>

        <div className="dm-advanced-panel">

          <h4>Human evaluation results</h4>

          <Metrics values={[

            {
              label: "Response A",
              value: reviewedA && totalWeight > 0
                ? `${formatNumber(rubricA)} / 10`
                : "Not scored",
            },

            {
              label: "Response B",
              value: reviewedB && totalWeight > 0
                ? `${formatNumber(rubricB)} / 10`
                : "Not scored",
            },

          ]} />

          <p className="dm-advanced-note">

            These results represent your manual evaluation.
            Changing a response invalidates its completed
            review until you confirm the revised scores.

          </p>

          <ResetButton onClick={() => {

            setReference(defaultReference);

            setCandidateA(defaultCandidateA);

            setCandidateB(defaultCandidateB);

            setScoresA([0, 0, 0, 0]);

            setScoresB([0, 0, 0, 0]);

            setReviewedA(false);

            setReviewedB(false);

            setWeights([40, 30, 20, 10]);

          }} />

        </div>

      </div>

    </ExperimentFrame>

  );

}


/* =========================================================
   END — ADVANCED COMPUTATIONAL EXPERIMENTS
   ========================================================= */