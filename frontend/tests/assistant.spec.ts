import {
  test,
  expect,
} from "@playwright/test";


/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Assistant API Quality Assurance
   Version: 1.0
   ========================================================= */


test.describe("Portfolio Assistant API", () => {

  test("Assistant responds to greetings", async ({ request }) => {

    const response = await request.post(
      "/api/assistant",
      {
        data: {
          message: "Hello",
          history: [],
        },
      }
    );

    expect(response.status()).toBe(200);

    const result = await response.json();

    expect(
      typeof result.answer
    ).toBe("string");

    expect(
      result.answer.length
    ).toBeGreaterThan(0);

    expect(result.mode).toBe("conversation");

    expect(
      Array.isArray(result.sources)
    ).toBe(true);

  });


  test("Assistant explains professional identity", async ({ request }) => {

    const response = await request.post(
      "/api/assistant",
      {
        data: {
          message: "Who is Drashti Mehta?",
          history: [],
        },
      }
    );

    expect(response.status()).toBe(200);

    const result = await response.json();

    expect(result.answer).toMatch(
      /Drashti|Data Scientist/i
    );

  });


  test("Assistant retrieves scientific project information", async ({ request }) => {

    const response = await request.post(
      "/api/assistant",
      {
        data: {
          message: "Tell me about the MedEval project",
          history: [],
        },
      }
    );

    expect(response.status()).toBe(200);

    const result = await response.json();

    expect(result.answer).toMatch(
      /MedEval|clinical|language model/i
    );

    expect(
      result.sources.length
    ).toBeGreaterThan(0);

  });


  test("Assistant rejects an empty question", async ({ request }) => {

    const response = await request.post(
      "/api/assistant",
      {
        data: {
          message: "",
          history: [],
        },
      }
    );

    expect(response.status()).toBe(400);

  });


  test("Assistant rejects malformed input", async ({ request }) => {

    const response = await request.post(
      "/api/assistant",
      {
        data: {
          message: {
            invalid: true,
          },
        },
      }
    );

    expect(response.status()).toBe(400);

  });


  test("Assistant rejects excessively long questions", async ({ request }) => {

    const response = await request.post(
      "/api/assistant",
      {
        data: {
          message: "a".repeat(15000),
          history: [],
        },
      }
    );

    expect(
      [400, 413]
    ).toContain(response.status());

  });

});


/* =========================================================
   END — ASSISTANT API QUALITY ASSURANCE
   ========================================================= */