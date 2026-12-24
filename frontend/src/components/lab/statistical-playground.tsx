"use client";

import {
  useId,
  useMemo,
  useState,
} from "react";

import {
  generateSample,
  calculateStatistics,
  createHistogram,
  formatStatistic,
  type DistributionType,
  type HistogramBin,
  type DescriptiveStatistics,
} from "@/lib/math/statistics";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Statistical Intelligence Laboratory
   Version: 1.0
   ========================================================= */

const DEFAULT_SETTINGS = {

  distribution: "normal" as DistributionType,

  sampleSize: 500,

  mean: 50,

  standardDeviation: 10,

  seed: 42,

  bins: 20,

};

const distributionOptions = [

  {
    id: "normal" as const,

    label: "Normal",

    description:
      "A symmetric bell-shaped probability distribution, concentrated around its mean.",
  },

  {
    id: "uniform" as const,

    label: "Uniform",

    description:
      "A bounded probability distribution with constant density throughout its interval.",
  },

  {
    id: "exponential" as const,

    label: "Right-skewed",

    description:
      "A shifted and scaled exponential distribution with a long right-hand tail.",
  },

];


/* =========================================================
   01 — RANGE CONTROL
   ========================================================= */

function RangeControl({
  label,
  value,
  minimum,
  maximum,
  step = 1,
  onChange,
}: {
  label: string;
  value: number;
  minimum: number;
  maximum: number;
  step?: number;
  onChange: (value: number) => void;
}) {

  const id = useId();

  return (

    <div className="dm-lab-range-control">

      <div className="dm-lab-range-label">

        <label htmlFor={id}>
          {label}
        </label>

        <output htmlFor={id}>
          {value.toLocaleString("en-US")}
        </output>

      </div>

      <input
        id={id}
        type="range"
        min={minimum}
        max={maximum}
        step={step}
        value={value}
        onChange={(event) =>
          onChange(
            Number(event.currentTarget.value)
          )
        }
      />

      <div
        className="dm-lab-range-limits"
        aria-hidden="true"
      >

        <span>{minimum}</span>

        <span>{maximum}</span>

      </div>

    </div>

  );

}


/* =========================================================
   02 — RESPONSIVE HISTOGRAM
   ========================================================= */

function DistributionHistogram({
  bins,
  statistics,
  populationMean,
}: {
  bins: HistogramBin[];
  statistics: DescriptiveStatistics;
  populationMean: number;
}) {

  const width = 640;

  const height = 340;

  const padding = {

    top: 32,

    right: 24,

    bottom: 54,

    left: 48,

  };

  const plotWidth =
    width - padding.left - padding.right;

  const plotHeight =
    height - padding.top - padding.bottom;

  const minimum = bins[0].lower;

  const maximum = bins[bins.length - 1].upper;

  const maximumCount = Math.max(
    1,
    ...bins.map((bin) => bin.count)
  );

  const tickStep = Math.max(
    1,
    Math.ceil(maximumCount / 4)
  );

  const yMaximum = tickStep * 4;

  const barWidth =
    plotWidth / bins.length;

  const xScale = (value: number) =>

    padding.left +
    (
      (value - minimum) /
      (maximum - minimum)
    ) * plotWidth;

  const yScale = (count: number) =>

    padding.top +
    plotHeight -
    (count / yMaximum) * plotHeight;

  const chartBottom =
    padding.top + plotHeight;

  const sampleMeanX =
    xScale(statistics.mean);

  const populationMeanX =
    xScale(populationMean);

  const chartTitleId = useId();

  const chartDescriptionId = useId();

  return (

    <figure className="dm-lab-histogram">

      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-labelledby={
          `${chartTitleId} ${chartDescriptionId}`
        }
        className="dm-lab-histogram-svg"
      >

        <title id={chartTitleId}>
          Histogram of generated observations
        </title>

        <desc id={chartDescriptionId}>
            {`${statistics.count} observations. Sample mean ${formatStatistic(statistics.mean)}. Sample standard deviation ${formatStatistic(statistics.standardDeviation)}. The histogram contains ${bins.length} bins. A detailed frequency table is available below the chart.`}
        </desc>


        {/* Frequency grid */}

        {Array.from(
          { length: 5 },
          (_, index) => {

            const count = tickStep * index;

            const y = yScale(count);

            return (

              <g key={index}>

                <line
                  x1={padding.left}
                  x2={width - padding.right}
                  y1={y}
                  y2={y}
                  className="dm-lab-chart-gridline"
                />

                <text
                  x={padding.left - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="dm-lab-chart-tick"
                >
                  {count}
                </text>

              </g>

            );

          }
        )}


        {/* Histogram bars */}

        {bins.map((bin) => {

          const x =
            padding.left +
            bin.index * barWidth;

          const y =
            yScale(bin.count);

          return (

            <rect
              key={bin.index}
              x={x + 1}
              y={y}
              width={Math.max(0, barWidth - 2)}
              height={chartBottom - y}
              rx="2"
              className="dm-lab-histogram-bar"
            >

              <title>
                {`${formatStatistic(bin.lower)} to ${formatStatistic(bin.upper)}: ${bin.count} observations`}
            </title>

            </rect>

          );

        })}


        {/* Chart baseline */}

        <line
          x1={padding.left}
          y1={chartBottom}
          x2={width - padding.right}
          y2={chartBottom}
          className="dm-lab-chart-axis"
        />


        {/* Horizontal axis */}

        {Array.from(
          { length: 5 },
          (_, index) => {

            const value =
              minimum +
              (maximum - minimum) *
              index / 4;

            return (

              <text
                key={index}
                x={xScale(value)}
                y={chartBottom + 22}
                textAnchor="middle"
                className="dm-lab-chart-tick"
              >

                {formatStatistic(value, 1)}

              </text>

            );

          }
        )}


        {/* Population mean */}

        {populationMean >= minimum &&
         populationMean <= maximum && (

          <line
            x1={populationMeanX}
            x2={populationMeanX}
            y1={padding.top}
            y2={chartBottom}
            className="dm-lab-population-mean"
          />

        )}


        {/* Observed sample mean */}

        <line
          x1={sampleMeanX}
          x2={sampleMeanX}
          y1={padding.top}
          y2={chartBottom}
          className="dm-lab-sample-mean"
        />


        {/* Axis labels */}

        <text
          x={padding.left}
          y="16"
          className="dm-lab-chart-label"
        >
          Frequency
        </text>

        <text
          x={padding.left + plotWidth / 2}
          y={height - 7}
          textAnchor="middle"
          className="dm-lab-chart-label"
        >
          Generated observations
        </text>

      </svg>


      <figcaption className="dm-lab-chart-legend">

        <span>

          <i className="dm-lab-legend-frequency" />

          Frequency

        </span>

        <span>

          <i className="dm-lab-legend-sample" />

          Sample mean

        </span>

        <span>

          <i className="dm-lab-legend-population" />

          Population mean

        </span>

      </figcaption>

    </figure>

  );

}


/* =========================================================
   03 — STATISTICS GRID
   ========================================================= */

function StatisticsGrid({
  statistics,
}: {
  statistics: DescriptiveStatistics;
}) {

  const metrics = [

    {
      label: "Sample mean",
      value: statistics.mean,
    },

    {
      label: "Median",
      value: statistics.median,
    },

    {
      label: "Standard deviation",
      value: statistics.standardDeviation,
    },

    {
      label: "Sample variance",
      value: statistics.variance,
    },

    {
      label: "Standard error",
      value: statistics.standardError,
    },

    {
      label: "Interquartile range",
      value: statistics.interquartileRange,
    },

  ];

  return (

    <dl className="dm-lab-statistics-grid">

      {metrics.map((metric) => (

        <div
          key={metric.label}
          className="dm-lab-statistic"
        >

          <dt>
            {metric.label}
          </dt>

          <dd>
            {formatStatistic(metric.value)}
          </dd>

        </div>

      ))}

    </dl>

  );

}


/* =========================================================
   04 — OBSERVED FREQUENCY TABLE
   ========================================================= */

function FrequencyTable({
  bins,
}: {
  bins: HistogramBin[];
}) {

  return (

    <details className="dm-lab-frequency-details">

      <summary>
        Explore the underlying frequency data
      </summary>

      <div
        className="dm-lab-table-wrapper"
        role="region"
        aria-label="Histogram frequency data"
        tabIndex={0}
      >

        <table className="dm-lab-frequency-table">

          <caption>
            Observed frequencies by histogram interval
          </caption>

          <thead>

            <tr>

              <th scope="col">Interval</th>

              <th scope="col">Count</th>

              <th scope="col">Proportion</th>

            </tr>

          </thead>

          <tbody>

            {bins.map((bin) => (

              <tr key={bin.index}>

                <th scope="row">

                  {formatStatistic(bin.lower)}
                  {" – "}
                  {formatStatistic(bin.upper)}

                </th>

                <td>
                  {bin.count}
                </td>

                <td>

                  {formatStatistic(
                    bin.proportion * 100,
                    1
                  )}%

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      <p className="dm-lab-small-note">

        Intervals include their lower boundary
        and exclude their upper boundary,
        except for the final interval,
        which also includes its upper boundary.

      </p>

    </details>

  );

}


/* =========================================================
   05 — EXPERIMENT INTERPRETATION
   ========================================================= */

function ExperimentInterpretation({
  statistics,
  populationMean,
  populationDeviation,
}: {
  statistics: DescriptiveStatistics;
  populationMean: number;
  populationDeviation: number;
}) {

  const meanDifference =
    statistics.mean - populationMean;

  const deviationDifference =
    statistics.standardDeviation -
    populationDeviation;

  return (

    <section
      className="dm-lab-interpretation"
      aria-label="Experiment interpretation"
    >

      <p className="dm-eyebrow">
        Understanding the evidence
      </p>

      <h4>What does this sample tell us?</h4>

      <div className="dm-lab-interpretation-grid">

        <div>

          <span>Observed mean deviation</span>

          <strong>
            {meanDifference >= 0 ? "+" : ""}
            {formatStatistic(meanDifference)}
          </strong>

          <p>

            Difference between the observed
            sample mean and the theoretical
            population mean.

          </p>

        </div>

        <div>

          <span>Observed spread deviation</span>

          <strong>
            {deviationDifference >= 0 ? "+" : ""}
            {formatStatistic(deviationDifference)}
          </strong>

          <p>

            Difference between the observed
            sample standard deviation and the
            theoretical population standard deviation.

          </p>

        </div>

      </div>

      <p className="dm-lab-explanation">

        Random samples naturally differ from
        their theoretical population parameters.
        Increasing the sample size generally
        improves the precision of the sample mean,
        although individual samples do not
        necessarily converge monotonically.

      </p>

    </section>

  );

}


/* =========================================================
   06 — MAIN STATISTICAL PLAYGROUND
   ========================================================= */

export default function StatisticalPlayground() {

  const [distribution, setDistribution] =
    useState<DistributionType>(
      DEFAULT_SETTINGS.distribution
    );

  const [sampleSize, setSampleSize] =
    useState(DEFAULT_SETTINGS.sampleSize);

  const [mean, setMean] =
    useState(DEFAULT_SETTINGS.mean);

  const [deviation, setDeviation] =
    useState(DEFAULT_SETTINGS.standardDeviation);

  const [seed, setSeed] =
    useState(DEFAULT_SETTINGS.seed);

  const [numberOfBins, setNumberOfBins] =
    useState(DEFAULT_SETTINGS.bins);


  /* Actual numerical simulation */

  const sample = useMemo(

    () => generateSample({

      distribution,

      sampleSize,

      mean,

      standardDeviation: deviation,

      seed,

    }),

    [
      distribution,
      sampleSize,
      mean,
      deviation,
      seed,
    ]

  );


  /* Descriptive statistics */

  const statistics = useMemo(
    () => calculateStatistics(sample),
    [sample]
  );


  /* Histogram frequencies */

  const histogram = useMemo(

    () => createHistogram(
      sample,
      numberOfBins
    ),

    [sample, numberOfBins]

  );


  const selectedDistribution =
    distributionOptions.find(
      (option) => option.id === distribution
    );


  /* Reset experiment */

  function resetExperiment() {

    setDistribution(
      DEFAULT_SETTINGS.distribution
    );

    setSampleSize(
      DEFAULT_SETTINGS.sampleSize
    );

    setMean(
      DEFAULT_SETTINGS.mean
    );

    setDeviation(
      DEFAULT_SETTINGS.standardDeviation
    );

    setSeed(
      DEFAULT_SETTINGS.seed
    );

    setNumberOfBins(
      DEFAULT_SETTINGS.bins
    );

  }


  return (

    <section
      id="distribution-playground"
      className="dm-lab-playground"
      aria-labelledby="distribution-heading"
    >

      {/* Experiment introduction */}

      <div className="dm-lab-playground-header">

        <div>

          <p className="dm-eyebrow">

            EXPERIMENT / 01

          </p>

          <h3 id="distribution-heading">

            The Distribution

            <span>Playground.</span>

          </h3>

          <p>

            Investigate the relationship between
            theoretical probability distributions
            and observed statistical behavior.

          </p>

        </div>

        <span className="dm-lab-live-status">

          <span aria-hidden="true" />

          Browser-based simulation

        </span>

      </div>


      {/* Distribution selection */}

      <div
        className="dm-lab-distribution-selector"
        role="group"
        aria-label="Probability distribution"
      >

        {distributionOptions.map((option) => (

          <button
            key={option.id}
            type="button"
            className="dm-lab-distribution-button"
            aria-pressed={
              distribution === option.id
            }
            onClick={() =>
              setDistribution(option.id)
            }
          >

            {option.label}

          </button>

        ))}

      </div>

      <p className="dm-lab-distribution-description">

        {selectedDistribution?.description}

      </p>


      {/* Main experimental workspace */}

      <div className="dm-lab-workspace">

        <div className="dm-lab-visualization">

          <div className="dm-lab-visualization-heading">

            <div>

              <p className="dm-eyebrow">
                Observed distribution
              </p>

              <h4>Sample frequency</h4>

            </div>

            <span>

              n = {sampleSize.toLocaleString("en-US")}

            </span>

          </div>

          <DistributionHistogram
            bins={histogram}
            statistics={statistics}
            populationMean={mean}
          />

          <StatisticsGrid
            statistics={statistics}
          />

        </div>


        {/* Experiment controls */}

        <div className="dm-lab-controls">

          <p className="dm-eyebrow">
            Experiment parameters
          </p>

          <h4>Configure the simulation.</h4>

          <RangeControl
            label="Sample size"
            value={sampleSize}
            minimum={50}
            maximum={2000}
            step={50}
            onChange={setSampleSize}
          />

          <RangeControl
            label="Population mean"
            value={mean}
            minimum={0}
            maximum={100}
            onChange={setMean}
          />

          <RangeControl
            label="Population standard deviation"
            value={deviation}
            minimum={1}
            maximum={30}
            onChange={setDeviation}
          />

          <RangeControl
            label="Histogram bins"
            value={numberOfBins}
            minimum={10}
            maximum={40}
            step={5}
            onChange={setNumberOfBins}
          />


          {/* Reproducibility */}

          <div className="dm-lab-seed">

            <span>Random seed</span>

            <strong>{seed}</strong>

          </div>

          <div className="dm-lab-control-actions">

            <button
              type="button"
              className="dm-lab-primary-button"
              onClick={() =>
                setSeed(
                  (previous) =>
                    (previous + 1) >>> 0
                )
              }
            >

              Regenerate sample

              <span aria-hidden="true">
                ↻
              </span>

            </button>

            <button
              type="button"
              className="dm-lab-secondary-button"
              onClick={resetExperiment}
            >

              Reset experiment

            </button>

          </div>

        </div>

      </div>


      {/* Scientific interpretation */}

      <ExperimentInterpretation
        statistics={statistics}
        populationMean={mean}
        populationDeviation={deviation}
      />


      {/* Actual calculated frequencies */}

      <FrequencyTable bins={histogram} />


      {/* Scientific transparency */}

      <div className="dm-lab-integrity">

        <p className="dm-eyebrow">
          Scientific transparency
        </p>

        <p>

          This experiment uses synthetic observations
          generated from mathematical probability
          distributions. All displayed statistics
          are calculated from the generated sample.

          The same seed and parameters reproduce
          the same simulation. No external datasets,
          proprietary information or machine learning
          services are used.

        </p>

      </div>

    </section>

  );

}


/* =========================================================
   END — STATISTICAL INTELLIGENCE LABORATORY
   ========================================================= */