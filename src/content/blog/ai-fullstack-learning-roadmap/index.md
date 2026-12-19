---
title: "From Full-Stack Engineer to AI Full-Stack Engineer: My Learning Roadmap"
description: "A practical path from React, Node, and Postgres to shipping RAG chatbots, embeddings, and streaming AI features."
date: "Sep 29 2026"
draft: false
---

I’ve been building with React, Node.js, and PostgreSQL for a while. Shipping APIs, wiring UIs, fighting with SQL — that part feels familiar.

What’s new for me is AI features. Not “train a model from scratch.” I mean the stuff companies actually ship: chatbots that know *our* product data, search that understands meaning, streaming answers in the UI.

I put together this roadmap for myself (and anyone in the same boat). It’s practical. No PhD track. Just the path from “I can build a normal web app” to “I can build a RAG chatbot that answers from proprietary docs.”

## What “AI Full-Stack” actually means (for people like us)

If you already know how to ship a product, you’re not starting from zero. You’re adding a new layer on top of skills you already have.

| I already know | I’m learning |
| --- | --- |
| REST APIs, auth, validation | Calling LLMs, tokens, cost, latency |
| SQL and Postgres | Vectors and similarity search (`pgvector`) |
| React state and forms | Streaming chat UX (`useChat`) |
| CRUD data models | Chunking, embeddings, retrieval quality |
| Deploying a Node app | Prompt design, evals, and failure modes |

You’re not becoming a research scientist. You’re becoming the engineer who can plug models into real products — safely, usefully, and without hand-waving.

## The stack I’m targeting

I’m keeping the first serious build simple and modern:

- **Frontend:** React + Vercel AI SDK (`useChat` for streaming)
- **Backend:** Node.js
- **Database:** PostgreSQL + `pgvector`
- **AI provider:** OpenAI (chat completions + embeddings)

One stack. Learn it deeply. Frameworks like LangChain can wait until the basics make sense.

## The roadmap

```text
You now (React + Node + Postgres)
        ↓
L0  Foundations (tokens, context, prompts)
        ↓
L1  LLM APIs from Node
        ↓
L2  Embeddings + pgvector
        ↓
L3  RAG (retrieve → generate)
        ↓
L4  Streaming chat UI
        ↓
L5  Production mindset
        ↓
Ship a real POC
```

### Level 0 — Foundations (2–3 days)

**Why this matters:** Without these words, every tutorial feels like magic.

What I’m covering:

- Tokens, context window, temperature
- System vs user vs assistant messages
- Prediction (LLM) vs retrieval (your docs) vs tools (function calling)
- Why cost and latency matter when you pick a model

**Small exercise:** Write five system prompts for a fake product FAQ bot. Run them. Compare the answers. Feel how much the prompt changes the output.

**Done when:** I can explain why dumping the entire company wiki into one prompt doesn’t work.

### Level 1 — Talk to an LLM from Node (3–4 days)

**Why this matters:** An LLM is just another HTTP dependency — except it’s slow, non-deterministic, and bills you per token.

What I’m covering:

- OpenAI Node SDK and chat completions
- Streaming tokens vs waiting for the full response
- Real errors: rate limits, context length exceeded, weird empty answers
- Basic structured output (JSON + validation with Zod)

**Small exercise:** An Express route `POST /ask` that hits OpenAI and returns an answer. Then make it stream.

**Done when:** I can stream a reply from Node with no RAG involved.

### Level 2 — Embeddings + Postgres with pgvector (4–5 days)

**Why this matters:** This is how proprietary data becomes searchable by *meaning*, not just keywords.

What I’m covering:

- An embedding is a vector that represents meaning
- Cosine similarity / distance
- Why we chunk documents instead of embedding giant files whole
- Enabling `pgvector`, storing vectors, querying nearest neighbors

**Small exercise:** Embed ~10 short FAQ paragraphs, store them in Postgres, and pull the top 3 chunks for a question — without calling the chat model.

**Done when:** Given a question, I can retrieve relevant text using only vectors.

### Level 3 — Put it together: RAG (4–5 days)

**Why this matters:** RAG is the pattern most internal AI features actually use.

The loop:

1. Ingest docs
2. Chunk them
3. Embed and store
4. On each question, retrieve the best chunks
5. Send those chunks + the question to the model
6. Generate an answer grounded in your data

What I’m covering:

- Context window budgeting (how many chunks actually fit)
- Hallucinations vs honest “I don’t know” when retrieval is weak
- Prompting the model to answer only from provided context

**Small exercise:** One ingest script + one endpoint: question → top-k chunks → completion with context.

**Done when:** The bot answers from *my* docs and refuses when the docs don’t cover the question.

### Level 4 — Streaming chat UI with React (3–4 days)

**Why this matters:** Users expect ChatGPT-like UX. The Vercel AI SDK’s `useChat` handles message state and streaming so I’m not reinventing that wheel.

What I’m covering:

- Wiring `useChat` to my backend
- Loading, streaming, abort/stop, error states
- Showing sources (which chunks were used) in the UI

**Small exercise:** A Vite + React chat page talking to my RAG endpoint.

**Done when:** End-to-end chat streams answers grounded in sample docs.

### Level 5 — Production mindset (light for a POC, deeper later)

**Why this matters:** Demos lie. Products need guardrails and a way to measure quality.

What I’m skimming for the first POC (and going deeper later):

- A small eval set: ~20 questions with expected answers
- Prompt injection basics (“ignore previous instructions…”)
- PII and secrets accidentally sitting in retrieved docs
- Re-ingesting when docs change
- Watching latency, token usage, and empty-retrieval rate

**Done when:** If something breaks, I can tell whether retrieval failed or the model made something up.

## Rough timeline

Going part-time (evenings / weekends), this is about **4–6 weeks**:

| Week | Focus | Outcome |
| --- | --- | --- |
| 1 | L0 + L1 | Streaming chat API, no RAG |
| 2 | L2 | pgvector search working |
| 3 | L3 | Full RAG backend |
| 4 | L4 | React + `useChat` UI |
| 5–6 | L5 + polish | Demo-ready POC + notes |

Full-time focus? You can compress this to roughly two weeks. I’m not racing — I’m trying to actually understand each layer.

## Two must-do projects

Tutorials are fine. Shipping two small projects is better. These are the ones I’m treating as non-negotiable.

### Project 1: Streaming FAQ Bot (no RAG)

**Goal:** Get comfortable with the LLM as a normal backend dependency and with streaming UX.

**What to build:**

- Node API: `POST /chat` that streams OpenAI responses
- React UI using Vercel AI SDK `useChat`
- A solid system prompt (tone, “don’t invent company policy,” etc.)
- Basic error handling for rate limits and timeouts

**What you’ll learn:** tokens, prompts, streaming, AI SDK, and how chat state works in React.

**Stretch:** Add a “stop generating” button and a simple token/cost estimate in the UI.

This is Level 0–1–4 without the database complexity. Finish this before you touch vectors.

### Project 2: Internal Docs Q&A with RAG

**Goal:** Build the real pattern — answers grounded in proprietary (or sample) product docs.

**What to build:**

- A folder of markdown docs (product FAQ, release notes, onboarding guides)
- Ingest script: chunk → embed → store in Postgres/`pgvector`
- Node endpoint: retrieve top-k chunks → generate answer with citations
- React chat UI that streams the answer and shows which sources were used
- A tiny eval sheet: 10–20 questions you re-run when you change prompts or chunking

**Stack:** React, Node, PostgreSQL + `pgvector`, OpenAI, Vercel AI SDK.

**What you’ll learn:** embeddings, chunking, retrieval quality, context windows, hallucination control, and the full RAG loop.

**Stretch:** Re-ingest only changed files, or add a confidence rule: if similarity is too low, return “I don’t know” instead of guessing.

This is the project that turns “I called OpenAI once” into “I can ship an AI feature on top of our data.”

## What I’m deliberately *not* doing first

A short list, so I don’t get distracted:

- Training or fine-tuning models on day one
- Jumping into LangChain / LlamaIndex before I understand the primitives
- Multi-agent systems and fancy orchestration
- Perfect MLOps pipelines for a learning POC

Those can come later. First I want the boring, useful core: **prompt → retrieve → generate → stream to the UI**.

## Resources I’m sticking to (short list)

1. OpenAI docs — Chat Completions and Embeddings
2. `pgvector` README — the SQL examples are enough to start
3. Vercel AI SDK docs — especially `useChat`
4. One clear “What is RAG?” article (any solid vendor or engineering blog)

That’s it. If I’m reading more than I’m building, I’ve lost the plot.

## Closing

If you’re a full-stack engineer staring at AI features and feeling behind — you’re not. You already know APIs, databases, and UIs. The missing piece is a handful of new primitives and one or two projects that force you to use them together.

My plan is simple: finish the streaming FAQ bot, then build the RAG docs Q&A. After that, I’ll know enough to take the same ideas into real product work.

If you’re on the same path, steal this roadmap. Adjust the timeline. Just don’t skip the projects.

---

*Written as a personal learning plan for going from full-stack (React, Node, Postgres) to AI full-stack (RAG, embeddings, streaming chat).*
