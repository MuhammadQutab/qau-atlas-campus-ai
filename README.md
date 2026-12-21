# QAU Atlas: AI campus guide for Quaid-i-Azam University

QAU Atlas is a website where students and visitors chat with **Atlas**, an AI assistant that answers questions about Quaid-i-Azam University, Islamabad: hostels, fee structure, departments, scholarships, directions to campus and the weather in Islamabad.

**Live site:** https://screen-scene-recreator-06.lovable.app

## How it works

```text
Visitor  ->  QAU Atlas website (this repository)  ->  n8n chat webhook  ->  AI agent and its tools  ->  reply
```

- The website is the front end: four pages (Home, Chat, Tools, About) with light and dark themes.
- The chat page sends each question straight to an n8n webhook with `fetch`. No API keys are stored in the website.
- The n8n workflow holds the AI agent, its memory and its tools, and sends the answer back.
- Each visitor gets a session id, so the agent remembers the conversation.

## Repository layout

| Path | What it holds |
| --- | --- |
| `src/routes/` | The pages: `index.tsx` (Home), `chat.tsx`, `tools.tsx`, `about.tsx` |
| `src/hooks/use-chat.tsx` | Chat logic: sending, retry, new chat, saved conversation |
| `src/lib/chat-config.ts` | The n8n webhook address and chat texts |
| `src/components/site/` | Navbar, footer, logo, theme toggle |
| `src/styles.css` | Colors, fonts and design tokens |
| `n8n/` | The exported n8n workflow (see `n8n/README.md`) |

## Connecting your own n8n workflow

1. In n8n, open the workflow's **Chat Trigger** node and make the chat publicly available.
2. Under **Allowed Origins (CORS)**, enter the address of the website that may call it.
3. Activate the workflow and copy the production chat URL.
4. Paste that URL into `CHAT_URL` in `src/lib/chat-config.ts`.

The website sends `{ "action": "sendMessage", "sessionId": "...", "chatInput": "..." }` and reads the reply from the `output` field.

## Run locally

```sh
git clone <this-repository-url>
cd <repository-name>
npm install
npm run dev
```

To chat from a local copy, add its address (for example `http://localhost:8080`) to the workflow's allowed origins.

## Built with

- React, TypeScript and TanStack Start
- Tailwind CSS and Motion for the design and animations
- n8n for the AI agent workflow
- Built with [Lovable](https://lovable.dev)

## Note

Atlas is an AI assistant. Verify official details on the [QAU website](https://qau.edu.pk).
