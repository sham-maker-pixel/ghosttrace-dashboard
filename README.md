# 👻 GhostTrace — Agent Execution & Memory Debugger

> **A visual flight recorder and X-ray debugger that detects indirect prompt injections, confidence drops, and silent hallucinations inside autonomous AI agents.**

🌐 **Live Demo:** [ghosttracer.vercel.app](https://vercel.app)

---

## 🎯 Overview

Autonomous AI agents execute multi-step workflows behind the scenes—reading long-term memory, querying databases, and calling external tools. When an agent gets hijacked by a hidden prompt injection, gets stuck in a token-burning loop, or produces a silent hallucination, developers are left digging through massive walls of raw JSON logs to find out why.

**GhostTrace** turns raw agent execution logs into an interactive visual graph, time-travel replay scrubber, and live AI root-cause analyzer—helping developers spot and fix silent AI failures in seconds.

---

## ✨ Key Features

- **Interactive Execution Graph (`@xyflow/react`):** Visualizes every hidden step (`User Prompt` → `Memory Read` → `Tool Call` → `Final Synthesis`) as connected nodes color-coded by execution state (cyan for normal steps, violet for memory reads, crimson red for anomalies).
- **Time-Travel Replay Scrubber:** Step through an agent's decision chain in slow motion with **Play/Pause** controls and a **0.5× / 1× / 2×** playback speed toggle to pinpoint the exact moment things went wrong.
- **Step Inspector & Telemetry:** Click any node to inspect its exact input prompt, raw JSON output payload, memory context, token count, latency (ms), and confidence score.
- **Custom Trace JSON Uploader:** Upload `.json` trace files or paste raw agent execution logs directly in the browser to immediately visualize new runs.
- **Live Gemini AI Diagnostics (BYOK):** Enter your own free Google AI Studio API key in **Settings** (stored strictly in browser `localStorage`) and click **Analyze with Gemini** on any step to generate a live plain-English root-cause diagnosis and copy-pasteable guardrail fix.

---

## 🛠️ Tech Stack

- **Design:** Figma
- **Frontend:** React, TypeScript, Tailwind CSS, Vite
- **Graph Visualization:** React Flow (`@xyflow/react`)
- **Live AI Analysis:** Google Gemini REST API (`gemini-3.5-flash-lite`) with structured JSON outputs
- **Testing & Hosting:** Vitest, GitHub, Vercel

---

## 🚀 Getting Started Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd ghosttrace-dashboard
