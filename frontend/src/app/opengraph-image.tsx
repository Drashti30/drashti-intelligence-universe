import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/seo";


/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Professional Social Sharing Artwork
   Version: 1.0

   Dimensions: 1200 × 630
   Format: PNG
   Rendering: Next.js ImageResponse

   Understand. Analyze. Activate.
   ========================================================= */


/* =========================================================
   01 — IMAGE METADATA
   ========================================================= */

export const alt =
  "Drashti Mehta — Data Scientist, AI, Analytics and Research";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";


/* =========================================================
   02 — PROFESSIONAL COLOR SYSTEM
   ========================================================= */

const colors = {
  background: "#101827",

  surface: "#172236",

  foreground: "#F8F4EA",

  gold: "#D1AE73",

  blue: "#729CE2",

  jade: "#79C8B0",

  muted: "#A9B9CE",

  border: "#34445C",
};


/* =========================================================
   03 — SOCIAL SHARING IMAGE
   ========================================================= */

export default function OpenGraphImage() {

  return new ImageResponse(

    (

      <div
        style={{
          display: "flex",
          position: "relative",
          width: "100%",
          height: "100%",
          backgroundColor: colors.background,
          color: colors.foreground,
          padding: 64,
          overflow: "hidden",
        }}
      >


        {/* ===============================================
            04 — ORBITAL INTELLIGENCE ARTWORK
            =============================================== */}

        <div
          style={{
            display: "flex",
            position: "absolute",
            width: 700,
            height: 700,
            right: -120,
            top: -35,
            alignItems: "center",
            justifyContent: "center",
          }}
        >

          {/* Concentric orbital structures */}

          {[610, 500, 390, 280, 160].map(
            (diameter, index) => (

              <div
                key={diameter}
                style={{
                  display: "flex",
                  position: "absolute",
                  width: diameter,
                  height: diameter,
                  borderRadius: "50%",
                  border: `1px solid ${
                    index % 2 === 0
                      ? colors.gold
                      : colors.blue
                  }`,
                  opacity: 0.3,
                }}
              />

            )
          )}


          {/* Computational core */}

          <div
            style={{
              display: "flex",
              width: 90,
              height: 90,
              borderRadius: "50%",
              backgroundColor: colors.gold,
              opacity: 0.85,
            }}
          />


          {/* Interconnected discipline nodes */}

          {Array.from(
            { length: 12 },
            (_, index) => {

              const angle =
                (index / 12) * Math.PI * 2;

              const radius = 250;

              return (

                <div
                  key={index}
                  style={{
                    display: "flex",
                    position: "absolute",
                    left:
                      350 +
                      Math.cos(angle) * radius -
                      5,
                    top:
                      350 +
                      Math.sin(angle) * radius -
                      5,
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    backgroundColor:
                      index % 3 === 0
                        ? colors.jade
                        : colors.gold,
                  }}
                />

              );

            }
          )}

        </div>


        {/* ===============================================
            05 — MAIN EDITORIAL COMPOSITION
            =============================================== */}

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
          }}
        >


          {/* =============================================
              06 — PROFESSIONAL BRAND SIGNATURE
              ============================================= */}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
            }}
          >

            {/* DM monogram */}

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 66,
                height: 66,
                borderRadius: "50%",
                border: `1px solid ${colors.gold}`,
                color: colors.gold,
                fontSize: 24,
              }}
            >

              DM

            </div>


            {/* Brand name */}

            <div
              style={{
                display: "flex",
                color: colors.gold,
                fontSize: 18,
                letterSpacing: 4,
              }}
            >

              THE INTELLIGENCE UNIVERSE

            </div>

          </div>


          {/* =============================================
              07 — PERSONAL PROFESSIONAL IDENTITY
              ============================================= */}

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              maxWidth: 820,
            }}
          >

            {/* Name */}

            <div
              style={{
                display: "flex",
                color: colors.foreground,
                fontSize: 76,
                fontWeight: 600,
                letterSpacing: -3,
                lineHeight: 1.1,
              }}
            >

              {siteConfig.author}

            </div>


            {/* Primary professional positioning */}

            <div
              style={{
                display: "flex",
                color: colors.gold,
                fontSize: 32,
                marginTop: 18,
              }}
            >

              Data Scientist | AI & Research

            </div>


            {/* Brand philosophy */}

            <div
              style={{
                display: "flex",
                color: colors.muted,
                fontSize: 27,
                lineHeight: 1.5,
                marginTop: 28,
                maxWidth: 680,
              }}
            >

              Intelligence without boundaries.

            </div>


            {/* Interdisciplinary capabilities */}

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 12,
                marginTop: 30,
                maxWidth: 720,
              }}
            >

              {[
                "Data Science",
                "Artificial Intelligence",
                "Analytics",
                "Research",
                "Engineering",
                "Strategy",
              ].map((discipline) => (

                <div
                  key={discipline}
                  style={{
                    display: "flex",
                    padding: "9px 16px",
                    borderRadius: 24,
                    border: `1px solid ${colors.border}`,
                    backgroundColor: colors.surface,
                    color: colors.foreground,
                    fontSize: 15,
                  }}
                >

                  {discipline}

                </div>

              ))}

            </div>

          </div>


          {/* =============================================
              08 — PROFESSIONAL CLOSING SIGNATURE
              ============================================= */}

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              borderTop: `1px solid ${colors.border}`,
              paddingTop: 24,
              gap: 12,
            }}
          >

            <div
              style={{
                display: "flex",
                color: colors.gold,
                fontSize: 19,
                letterSpacing: 2,
              }}
            >

              UNDERSTAND · ANALYZE · ACTIVATE

            </div>


            <div
              style={{
                display: "flex",
                color: colors.muted,
                fontSize: 17,
              }}
            >

              {siteConfig.url.replace("https://", "")}

            </div>

          </div>

        </div>

      </div>

    ),

    {
      ...size,
    }

  );

}


/* =========================================================
   END — PROFESSIONAL SOCIAL SHARING ARTWORK V1.0

   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE
   ========================================================= */