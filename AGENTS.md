# Kissan Sekho — Project Context for Agents

> Read this file at the start of every session. It contains non-negotiable project context.
> Always keep this file updated as the project evolves.

## 1. Platform & Tooling

- **App name:** `kissan-sekho`
- **Framework:** Expo SDK 54 (React Native 0.81, React 19) — Expo Router (file-based routing)
- **Package manager:** `pnpm`
- **Language:** TypeScript
- **Status:** Working **prototype** for research/learning (not production release)
- **Expo docs:** Read the exact versioned docs at https://docs.expo.dev/versions/v54.0.0/ **before writing any code**. Expo APIs change between SDK versions — never assume an API from memory.

### Commands
- `pnpm start` — start Expo dev server
- `pnpm run android` / `pnpm run ios` / `pnpm run web`
- `pnpm run lint` — ESLint (expo-lint). Run before finishing any task.
- Typecheck: use `tsc --noEmit` if no script exists.

## 2. Research Context (drives every design decision)

**Research title:** *An Exploratory Research of an AI Enabled Learning Framework Using Human Centered Design for Farm Education*

- The app is both (a) a learning/training tool for young farmers (**Generation Z**) and (b) a research instrument to collect data.
- Treat every screen as part of a study — demographic capture, scenario framing, and decision-support must be visible.
- Human-Centered Design principles: the non-literate farmer must be able to use the app by **listening**, not reading.

## 3. Core Requirements (non-negotiable)

### 3.1 Bilingual with language toggle
- Two languages: **Roman Urdu** + **English**.
- A **language toggle button** on every screen (consistent placement).
- All UI strings + content + voice must respect the current language.

### 3.2 Voice / Mic for non-literate users
- A **mic / "listen to this screen"** button on every screen.
- It narrates: *what this screen is about* + *what the user can do / should do next*.
- The spoken language **follows the toggle** (Roman Urdu when Urdu selected, English when English selected).
- Keep instructions action-oriented and short.

### 3.3 Target crops
Training content is scoped to these crops (critical agronomic conditions of **Pakistan** must be reflected):

1. **Wheat**      — Rabi; sowing Nov–Dec; rust/yellowing, irrigation at crown root initiation, smut
2. **Basmati Rice** — Kharif; nursery May–Jun, transplanting Jun–Jul; paddy water mgmt, blast, sheath blight
3. **Cotton**     — Kharif; sowing Apr–May; whitefly/ pink bollworm, leaf curl virus, heat stress
4. **Sugarcane**  — year-round; ratoon mgmt, red rot, borers, water at tillering & grand growth
5. **Mango**      — perennial; flowering Feb–Mar; hopper, mango malformation, alternate bearing, post-harvest

### 3.4 Farmer categorization & demographics
- Capture **demographic information** on onboarding (age, education, landholding size, tenancy, district, experience, primary crop, access to irrigation, phone literacy).
- Categorize farmers (e.g., smallholder <12.5 acres / medium / large; tenant vs owner; literate vs non-literate) — category influences recommended content & quiz difficulty.
- Demographics feed the **research data layer** and personalize guidance ("how the app helps *this* farmer decide").
- Always frame a **scenario** before presenting content (why this matters to *this* farmer category).

### 3.5 Learning content format (Gen-Z friendly)
- Each crop lesson must use **diagrams, images, and short videos** — no walls of text.
- **Videos:** 3–5 minute real field video per **stage** of each crop showing *how it should be done*.
- Each crop lesson ends with a **technical quiz** covering domain knowledge + the lesson just taught.
- Visuals are mandatory, not optional.

### 3.6 AI Chatbot (RAG-backed, grounded)
Flow: **Farmer question → embed query → search ChromaDB/FAISS → retrieve top 3 relevant chunks from that crop's knowledge base → feed to LLM with strict system prompt → return grounded answer.**

- Must use RAG so advice comes from **verified content** (an evaluator will ask "how do you know the AI is correct?").
- Stack: **ChromaDB + LangChain + existing crop content**.
- Farmer can **type or speak** the question (e.g., "My wheat crop is turning yellow, what should I do?").
- **Structured answer format** (enforced by system prompt):
  1. **Answer**
  2. **Why it matters**
  3. **What to do next**
- **Farmer memory:** store conversation history in a simple **JSON/SQLite** profile per farmer session. Log topics each farmer asked about so the chatbot behaves like a learning system across sessions.

### 3.7 Decision-support framing
Every feature should answer: *how does this help a farmer make a decision?* Surface the decision explicitly (e.g., "Based on your landholding and stage, the recommended action is…").

## 4. Architecture Notes

- Frontend: Expo Router file-based routes under `app/`. Shared UI in `components/`.
- i18n: keep all strings in a single locale source (`constants/` or `i18n/`) keyed by `en` / `ur` so the toggle and TTS share one source of truth.
- TTS: respect current language; avoid screen-reader-only patterns — provide an explicit mic button.
- RAG backend is separate from the RN app (Python service). The app talks to it over HTTP. Keep the contract documented (e.g., `/api/chat` with `{ farmerId, crop, question, language }`).
- Data collection: every meaningful interaction should be logged to the farmer session store for research analysis.

## 5. Conventions for this repo

- TypeScript strict; no `any` without justification.
- Follow existing file/folder patterns in `app/` and `components/`.
- No comments unless asked.
- Run `pnpm run lint` before considering a task done.
- When adding a new screen: include (1) language toggle, (2) mic/listen button, (3) locale strings, (4) accessibility-safe layout.
- Never commit secrets or API keys. Keep any LLM/vector-store credentials in `app.config` env, not in code.

## 6. Open / deferred (flag, don't silently implement)
- Exact LLM provider + model for chatbot (TBD by research lead).
- Whether memory store is JSON or SQLite (pick SQLite once offline sync is confirmed).
- Quiz scoring & certificate logic (build after content exists).
