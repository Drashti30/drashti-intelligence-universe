"use client";

import dynamic from "next/dynamic";

import {
  useState,
  useCallback,
  useSyncExternalStore,
} from "react";

import {
  identity,
  type DisciplineId,
} from "@/config/identity";

import IntelligenceConstellation
  from "@/components/visualizations/intelligence-constellation";

import type {
  UniverseAction,
  UniverseCommand,
} from "./universe-scene";


/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Immersive Universe Experience
   Version: 1.0

   Progressive enhancement.
   Lazy-loaded Three.js.
   Accessible two-dimensional alternative.
   ========================================================= */


/* =========================================================
   01 — DYNAMIC RENDERING ENGINE
   ========================================================= */

const UniverseScene = dynamic(

  () => import("./universe-scene"),

  {

    ssr: false,

    loading: () => (

      <div className="dm-universe-loading">

        <span
          className="dm-universe-loading-orbit"
          aria-hidden="true"
        />

        <p role="status">

          Preparing the 3D universe...

        </p>

      </div>

    ),

  }

);


/* =========================================================
   02 — MOTION PREFERENCE
   ========================================================= */

function subscribeToMotion(

  callback: () => void

) {

  const media = window.matchMedia(

    "(prefers-reduced-motion: reduce)"

  );

  media.addEventListener(

    "change",

    callback,

  );

  return () => {

    media.removeEventListener(

      "change",

      callback,

    );

  };

}


function getMotionPreference() {

  return !window.matchMedia(

    "(prefers-reduced-motion: reduce)"

  ).matches;

}


function getServerMotionPreference() {

  return false;

}


/* =========================================================
   03 — CONTROL ICONS
   ========================================================= */

type ControlIconName =
  | "rotate"
  | "left"
  | "right"
  | "plus"
  | "minus"
  | "reset"
  | "play"
  | "pause";


function ControlIcon({

  name,

}: {

  name: ControlIconName;

}) {

  const paths = {

    rotate: (

      <>

        <circle
          cx="12"
          cy="12"
          r="8"
        />

        <ellipse
          cx="12"
          cy="12"
          rx="4"
          ry="8"
        />

        <path d="M4 12H20" />

      </>

    ),

    left: (

      <path d="M14 6L8 12L14 18" />

    ),

    right: (

      <path d="M10 6L16 12L10 18" />

    ),

    plus: (

      <path d="M12 5V19M5 12H19" />

    ),

    minus: (

      <path d="M5 12H19" />

    ),

    reset: (

      <>

        <path d="M3 12A9 9 0 1 1 6 19" />

        <path d="M3 5V12H10" />

      </>

    ),

    play: (

      <path d="M8 5L19 12L8 19Z" />

    ),

    pause: (

      <path d="M9 5V19M15 5V19" />

    ),

  };

  return (

    <svg

      width="19"

      height="19"

      viewBox="0 0 24 24"

      fill="none"

      stroke="currentColor"

      strokeWidth="1.6"

      strokeLinecap="round"

      strokeLinejoin="round"

      aria-hidden="true"

      focusable="false"

    >

      {paths[name]}

    </svg>

  );

}


/* =========================================================
   04 — MAIN EXPERIENCE
   ========================================================= */

export default function UniverseExperience() {

  const [mode, setMode] =
    useState<"2d" | "3d">("2d");

  const [ready, setReady] =
    useState(false);

  const [failed, setFailed] =
    useState(false);

  const [rotating, setRotating] =
    useState(false);

  const [selectedId, setSelectedId] =
    useState<DisciplineId | null>(null);

  const [command, setCommand] =
    useState<UniverseCommand>({

      action: "reset",

      sequence: 0,

    });

  const motionAllowed =
    useSyncExternalStore(

      subscribeToMotion,

      getMotionPreference,

      getServerMotionPreference,

    );


  /* =======================================================
     SELECTED DISCIPLINE
     ======================================================= */

  const selectedDiscipline =
    identity.disciplines.find(

      (discipline) =>

        discipline.id === selectedId

    );


  /* =======================================================
     MODE MANAGEMENT
     ======================================================= */

  function activate3D() {

    setFailed(false);

    setReady(false);

    setRotating(false);

    setCommand({

      action: "reset",

      sequence: 0,

    });

    setMode("3d");

  }

  function activate2D() {

    setMode("2d");

    setReady(false);

    setRotating(false);

  }


  /* =======================================================
     STABLE SCENE CALLBACKS
     ======================================================= */

  const handleReady =
    useCallback(() => {

      setReady(true);

    }, []);

  const handleError =
    useCallback(() => {

      setFailed(true);

      setMode("2d");

      setReady(false);

      setRotating(false);

    }, []);

  const handleSelect =
    useCallback(

      (id: DisciplineId) => {

        setSelectedId(id);

      },

      []

    );


  /* =======================================================
     CAMERA COMMANDS
     ======================================================= */

  function execute(

    action: UniverseAction

  ) {

    setCommand((previous) => ({

      action,

      sequence:
        previous.sequence + 1,

    }));

  }


  /* =======================================================
     MAIN RENDER
     ======================================================= */

  return (

    <div className="dm-universe-experience">

      {/* =================================================
          EXPERIENCE MODE SELECTOR
          ================================================= */}

      <div className="dm-universe-toolbar">

        <span className="dm-universe-label">

          Intelligence visualization

        </span>

        <div

          className="dm-universe-mode-switch"

          role="group"

          aria-label="Visualization mode"

        >

          <button

            type="button"

            aria-pressed={mode === "2d"}

            onClick={activate2D}

          >

            2D

          </button>

          <button

            type="button"

            aria-pressed={mode === "3d"}

            onClick={activate3D}

          >

            <ControlIcon name="rotate" />

            Explore 3D

          </button>

        </div>

      </div>


      {/* =================================================
          BROWSER COMPATIBILITY NOTICE
          ================================================= */}

      {failed && (

        <p

          className="dm-universe-notice"

          role="status"

        >

          The 3D experience is unavailable on this
          device. You can continue exploring the
          complete intelligence constellation in 2D.

        </p>

      )}


      {/* =================================================
          TWO-DIMENSIONAL EXPERIENCE
          ================================================= */}

      {mode === "2d" && (

        <IntelligenceConstellation />

      )}


      {/* =================================================
          THREE-DIMENSIONAL EXPERIENCE
          ================================================= */}

      {mode === "3d" && (

        <div className="dm-universe-3d">

          <div className="dm-universe-stage">

            <div

              className="dm-universe-stage-label"

              aria-hidden="true"

            >

              <span>

                FIG. 02

              </span>

              <span>

                Spatial intelligence network

              </span>

            </div>

            <UniverseScene

              selectedId={selectedId}

              rotating={
                rotating &&
                motionAllowed
              }

              command={command}

              onSelect={handleSelect}

              onReady={handleReady}

              onError={handleError}

            />

            <div

              className="dm-universe-core-label"

              aria-hidden="true"

            >

              <strong>dm.</strong>

              <span>DATA SCIENTIST</span>

            </div>

          </div>


          {/* =============================================
              ACCESSIBLE CAMERA CONTROLS
              ============================================= */}

          <div

            className="dm-universe-controls"

            role="group"

            aria-label="3D universe controls"

          >

            <button

              type="button"

              disabled={!ready}

              aria-label="Rotate left"

              title="Rotate left"

              onClick={() =>
                execute("rotate-left")
              }

            >

              <ControlIcon name="left" />

            </button>

            <button

              type="button"

              disabled={!ready}

              aria-label="Rotate right"

              title="Rotate right"

              onClick={() =>
                execute("rotate-right")
              }

            >

              <ControlIcon name="right" />

            </button>

            <button

              type="button"

              disabled={!ready}

              aria-label="Zoom in"

              title="Zoom in"

              onClick={() =>
                execute("zoom-in")
              }

            >

              <ControlIcon name="plus" />

            </button>

            <button

              type="button"

              disabled={!ready}

              aria-label="Zoom out"

              title="Zoom out"

              onClick={() =>
                execute("zoom-out")
              }

            >

              <ControlIcon name="minus" />

            </button>

            <button

              type="button"

              disabled={!ready}

              onClick={() => {

                setRotating(false);

                execute("reset");

              }}

            >

              <ControlIcon name="reset" />

              Reset

            </button>

            <button

              type="button"

              disabled={
                !ready ||
                !motionAllowed
              }

              aria-pressed={
                rotating &&
                motionAllowed
              }

              onClick={() =>

                setRotating(
                  (previous) => !previous
                )

              }

            >

              <ControlIcon

                name={
                  rotating
                    ? "pause"
                    : "play"
                }

              />

              {rotating
                ? "Pause"
                : "Auto rotate"}

            </button>

          </div>

          <p className="dm-universe-instructions">

            Drag to orbit. Scroll or pinch to zoom.
            Select a colored node or choose a discipline
            below.

          </p>


          {/* =============================================
              DISCIPLINE SELECTION
              ============================================= */}

          <div

            className="dm-universe-disciplines"

            role="group"

            aria-label="Explore professional disciplines"

          >

            {identity.disciplines.map(

              (discipline) => (

                <button

                  type="button"

                  key={discipline.id}

                  aria-pressed={

                    selectedId ===
                    discipline.id

                  }

                  onClick={() =>

                    setSelectedId(

                      discipline.id

                    )

                  }

                >

                  <span

                    className="dm-universe-discipline-dot"

                    style={{

                      backgroundColor:
                        discipline.color,

                    }}

                    aria-hidden="true"

                  />

                  {discipline.label}

                </button>

              )

            )}

          </div>


          {/* =============================================
              SELECTED DISCIPLINE DETAILS
              ============================================= */}

          <div

            className="dm-universe-detail"

            aria-live="polite"

          >

            {selectedDiscipline ? (

              <>

                <p className="dm-eyebrow">

                  Selected discipline

                </p>

                <h3>

                  {selectedDiscipline.label}

                </h3>

                <p>

                  {selectedDiscipline.description}

                </p>

                <a href="#expertise">

                  Explore professional expertise

                  <span aria-hidden="true">

                    {" ↗"}

                  </span>

                </a>

              </>

            ) : (

              <>

                <p className="dm-eyebrow">

                  Interdisciplinary intelligence

                </p>

                <h3>

                  Eight connected perspectives.

                </h3>

                <p>

                  Select a discipline to discover its
                  role in the intelligence universe.

                </p>

              </>

            )}

          </div>

        </div>

      )}

    </div>

  );

}


/* =========================================================
   END — IMMERSIVE UNIVERSE EXPERIENCE V1.0
   ========================================================= */