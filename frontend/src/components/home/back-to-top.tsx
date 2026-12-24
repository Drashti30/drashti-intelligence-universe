"use client";

import {
  useEffect,
  useState,
} from "react";


/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Back-to-Top Navigation
   Version: 1.1

   Features:
   - Scroll-aware visibility
   - Keyboard accessibility
   - Reduced-motion support
   - Animation-frame scheduling
   - Browser event cleanup
   ========================================================= */


/* =========================================================
   01 — BACK-TO-TOP COMPONENT
   ========================================================= */

export default function BackToTop() {

  const [visible, setVisible] =
    useState(false);


  /* =======================================================
     SCROLL VISIBILITY CONTROLLER
     ======================================================= */

  useEffect(() => {

    let frameId: number | null = null;

    function updateVisibility() {

      frameId = null;

      const threshold =
        window.innerHeight * 0.8;

      setVisible(
        window.scrollY > threshold
      );

    }


    /* Schedule at most one update per animation frame */

    function scheduleVisibilityUpdate() {

      if (frameId !== null) {

        return;

      }

      frameId = requestAnimationFrame(
        updateVisibility
      );

    }


    /* Initial visibility */

    scheduleVisibilityUpdate();


    /* Browser event subscriptions */

    window.addEventListener(
      "scroll",
      scheduleVisibilityUpdate,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      scheduleVisibilityUpdate
    );


    /* Component cleanup */

    return () => {

      if (frameId !== null) {

        cancelAnimationFrame(frameId);

      }

      window.removeEventListener(
        "scroll",
        scheduleVisibilityUpdate
      );

      window.removeEventListener(
        "resize",
        scheduleVisibilityUpdate
      );

    };

  }, []);


  /* =======================================================
     RETURN TO TOP
     ======================================================= */

  function returnToTop() {

    const main =
      document.getElementById("main-content");


    /* Restore keyboard focus to the main content */

    main?.focus({

      preventScroll: true,

    });


    /* Respect operating-system motion preferences */

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;


    /* Navigate to the beginning of the page */

    window.scrollTo({

      top: 0,

      left: 0,

      behavior: reducedMotion
        ? "instant"
        : "smooth",

    });

  }


  /* =======================================================
     ACCESSIBLE NAVIGATION CONTROL
     ======================================================= */

  return (

    <button
      type="button"
      className="dm-back-to-top"
      data-visible={visible}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      aria-label="Back to top"
      title="Back to top"
      onClick={returnToTop}
    >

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

        <path d="M12 20V4" />

        <path d="M5 11L12 4L19 11" />

      </svg>

    </button>

  );

}


/* =========================================================
   END — BACK-TO-TOP NAVIGATION V1.1

   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE
   ========================================================= */