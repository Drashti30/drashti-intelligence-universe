import type {
  AssistantResponse,
} from "./knowledge-base";

/* =========================================================
   DRASHTI MEHTA
   THE INTELLIGENCE UNIVERSE

   Conversational Intent Engine
   Version: 1.0

   Natural conversation without paid AI inference.
   ========================================================= */

export type ConversationIntent =
  | "greeting"
  | "wellbeing"
  | "identity"
  | "capabilities"
  | "gratitude"
  | "farewell"
  | "human-contact"
  | "knowledge";


/* =========================================================
   01 — MESSAGE NORMALIZATION
   ========================================================= */

function normalizeMessage(message: string): string {
  return message
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[^\p{L}\p{N}\s']/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}


/* =========================================================
   02 — CONVERSATIONAL INTENT DETECTION
   ========================================================= */

export function detectConversationIntent(
  message: string
): ConversationIntent {

  const text = normalizeMessage(message);

  const matches = (patterns: string[]) =>
    patterns.includes(text);


  /* Greetings */

  if (
    matches([
      "hi",
      "hello",
      "hey",
      "heyy",
      "hii",
      "hello there",
      "hey there",
      "hi there",
      "good morning",
      "good afternoon",
      "good evening",
      "namaste",
    ])
  ) {
    return "greeting";
  }


  /* Natural conversation */

  if (
    matches([
      "how are you",
      "how are you doing",
      "how's it going",
      "how is it going",
      "what's up",
      "whats up",
      "how are things",
    ])
  ) {
    return "wellbeing";
  }


  /* Assistant identity */

  if (
    matches([
      "who are you",
      "what are you",
      "what is your name",
      "what's your name",
      "are you drashti",
      "are you human",
      "are you ai",
      "are you a chatbot",
    ])
  ) {
    return "identity";
  }


  /* Assistant capabilities */

  if (
    matches([
      "help",
      "help me",
      "what can you do",
      "what do you do",
      "how can you help me",
      "what can i ask",
      "what should i ask",
      "how does this work",
    ])
  ) {
    return "capabilities";
  }


  /* Gratitude */

  if (
    matches([
      "thanks",
      "thank you",
      "thank you so much",
      "many thanks",
      "thanks a lot",
      "great thanks",
      "awesome thanks",
      "perfect thank you",
    ])
  ) {
    return "gratitude";
  }


  /* Farewell */

  if (
    matches([
      "bye",
      "goodbye",
      "see you",
      "see you later",
      "take care",
      "good night",
      "talk to you later",
    ])
  ) {
    return "farewell";
  }


  /* Direct human contact */

  if (
    matches([
      "can i speak to drashti",
      "can i talk to drashti",
      "i want to talk to drashti",
      "i want to speak to drashti",
      "can i contact drashti",
      "send drashti a message",
      "send a message",
      "contact drashti",
      "talk to a human",
      "speak to a human",
      "contact her",
      "talk to her",
      "can i talk to her",
      "how can i contact her",
      "how can i reach her",
      "i want to message her",
    ])
  ) {
    return "human-contact";
  }

  return "knowledge";
}


/* =========================================================
   03 — NATURAL CONVERSATIONAL RESPONSES
   ========================================================= */

export function createConversationResponse(
  message: string
): AssistantResponse | null {

  const intent = detectConversationIntent(message);

  let answer: string;

  switch (intent) {

    case "greeting":

      answer =
        "Hello! Welcome to Drashti's Intelligence Universe. " +
        "It's lovely to have you here.\n\n" +
        "I'm her portfolio assistant. Whether you're exploring " +
        "her professional experience, technical projects, scientific " +
        "research or potential collaboration, I'm here to help.\n\n" +
        "What would you like to discover today?";

      break;


    case "wellbeing":

      answer =
        "I'm ready to help you explore The Intelligence Universe! " +
        "Thank you for asking.\n\n" +
        "Would you like to learn about Drashti's work, research, " +
        "technical expertise or professional journey?";

      break;


    case "identity":

      answer =
        "I'm the virtual portfolio assistant for Drashti Mehta, " +
        "a Data Scientist working across artificial intelligence, " +
        "analytics, engineering and scientific research.\n\n" +
        "I'm not Drashti herself. I help visitors explore information " +
        "published in her professional portfolio and connect with her.";

      break;


    case "capabilities":

      answer =
        "I can help you explore several areas of Drashti's portfolio:\n\n" +
        "• Professional experience and achievements\n" +
        "• Technical skills and expertise\n" +
        "• Machine learning and data science projects\n" +
        "• Scientific research and academic qualifications\n" +
        "• Certifications and credentials\n" +
        "• Consulting and collaboration opportunities\n" +
        "• Interactive intelligence laboratories\n\n" +
        "You can also ask how to contact Drashti directly.";

      break;


    case "gratitude":

      answer =
        "You're very welcome! I'm glad I could help.\n\n" +
        "Feel free to continue exploring Drashti's portfolio " +
        "or ask me another question.";

      break;


    case "farewell":

      answer =
        "Thank you for visiting The Intelligence Universe. " +
        "I hope you enjoyed exploring Drashti's work.\n\n" +
        "Have a wonderful day!";

      break;


    case "human-contact":

      return {
        answer:
          "Of course! You can connect with Drashti directly " +
          "through the professional contact section.\n\n" +
          "There you can find her email, professional networking " +
          "channels and meeting scheduling options.",

        sources: [
          {
            id: "professional-contact",
            title: "Contact Drashti directly",
            href: "/#connect",
            category: "contact",
          },
        ],

        mode: "conversation",
      };


    default:
      return null;

  }

  return {
    answer,
    sources: [],
    mode: "conversation",
  };
}