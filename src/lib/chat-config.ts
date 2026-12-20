// Single place for the assistant's address. The web app talks to this n8n webhook directly.
export const CHAT_URL =
  "https://mqutab03.app.n8n.cloud/webhook/de9dbb74-c481-49df-a2c7-a7b2917ebc1a/chat";

export const SESSION_KEY = "qau_session_id";
export const MESSAGES_KEY = "qau_chat_messages";
export const REQUEST_TIMEOUT_MS = 60_000;

export const GREETING = "Welcome to QAU! How can I help you today?";
export const ERROR_TEXT = "Sorry, I couldn't reach the assistant. Please try again.";
