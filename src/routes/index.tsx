import { useEffect, useRef, useState, useMemo } from "react";
import { createFileRoute, ClientOnly } from "@tanstack/react-router";
import {
  ReactFlow,
  Background,
  Controls,
  Handle,
  Position,
  MarkerType,
  type NodeProps,
  type Node,
  type Edge,
} from "@xyflow/react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  demo,
  parseTrace,
  decodeTraceShare,
  encodeTraceShare,
  nextReplayStep,
  type Step,
  type Trace,
  type Kind,
} from "@/lib/trace";
import { analyzeStepWithGemini, type GeminiStepAnalysis } from "@/lib/gemini";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GhostTrace — Agent Execution & Memory Debugger" },
      {
        name: "description",
        content:
          "Inspect agent traces, replay execution, and investigate memory, injection, and hallucination anomalies.",
      },
      { property: "og:title", content: "GhostTrace Debugger" },
      { property: "og:description", content: "Interactive agent execution and memory debugging." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: App,
});
import type { ChangeEvent, ReactNode } from "react";

const paths = {
  ghost: "M5 19V10a7 7 0 0 1 14 0v9l-3-2-4 3-4-3-3 2ZM9 10v2m6-2v2",
  layers: "m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5",
  graph:
    "M6 6h.01M18 8h.01M13 19h.01M8 7.5l7 1M7 8l5 9m5-7-3 7M8 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm12 2a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm-5 11a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
  memory:
    "M4 7c0-2 4-3 8-3s8 1 8 3-4 3-8 3-8-1-8-3Zm0 0v10c0 2 4 3 8 3s8-1 8-3V7M4 12c0 2 4 3 8 3s8-1 8-3",
  alert:
    "M10.3 4.8 3 18a1 1 0 0 0 .9 1.5h16.2A1 1 0 0 0 21 18L13.7 4.8a2 2 0 0 0-3.4 0ZM12 9v4m0 3h.01",
  settings:
    "m10 3-.7 2.5-2 .9L5 5.3 3 8.7l1.8 1.8v3L3 15.3l2 3.4 2.3-1.1 2 .9L10 21h4l.7-2.5 2-.9 2.3 1.1 2-3.4-1.8-1.8v-3L21 8.7l-2-3.4-2.3 1.1-2-.9L14 3h-4Zm5 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  chevron: "m7 10 5 5 5-5",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  activity: "M2 12h5l3-7 4 14 3-7h5",
  tokens: "M7 7h10v10H7zM9 3v4m6-4v4m-6 10v4m6-4v4M3 9h4m-4 6h4m10-6h4m-4 6h4",
  shield: "M12 3 5 6v5c0 4 3 7 7 10 4-3 7-6 7-10V6l-7-3Zm0 5v4m0 3h.01",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-5v5l3 2",
  prompt: "M4 5h16v11H9l-5 4V5Zm4 4h8m-8 3h5",
  search: "M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm-1.5 4.5L21 21",
  sparkle: "m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z",
  check: "m5 12 4 4L19 6",
  panel: "M4 5h16v14H4zM14 5v14",
  fit: "M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5",
  prev: "M6 5v14M18 5 8 12l10 7V5Z",
  next: "M18 5v14M6 5l10 7-10 7V5Z",
  play: "m8 5 11 7-11 7V5Z",
  pause: "M8 5v14m8-14v14",
  copy: "M8 8h12v12H8zM16 4H4v12",
  arrow: "M4 12h15m-5-5 5 5-5 5",
  file: "M6 3h8l4 4v14H6zM14 3v5h4M9 13h6m-6 4h6",
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
};
type IconName = keyof typeof paths;
function Icon({
  name,
  size = 18,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d={paths[name]} />
    </svg>
  );
}

const tones = {
  execution: {
    color: "#00F0FF",
    text: "text-cyan",
    border: "border-[#17616d]",
    bg: "bg-[#0e202a]",
  },
  memory: { color: "#8B5CF6", text: "text-violet", border: "border-[#6348a0]", bg: "bg-[#211934]" },
  alert: { color: "#EF4444", text: "text-danger", border: "border-[#a23b4c]", bg: "bg-[#301824]" },
};
const nav = [
  ["Agent Runs", "layers"],
  ["Execution Graph", "graph"],
  ["Memory Diff", "memory"],
  ["Ghost Alerts", "alert"],
  ["Settings", "settings"],
] as const;
type View = (typeof nav)[number][0];
const tabs = ["Prompt & Output", "Memory State", "Token Cost"] as const;
type Tab = (typeof tabs)[number];
const surface = "rounded-xl border border-line bg-card";
const iconButton =
  "inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-muted hover:bg-white/8 hover:text-white disabled:opacity-35";
const number = new Intl.NumberFormat("en-US");
const pad = (n: number) => String(n).padStart(2, "0");

function Metric({
  label,
  value,
  sub,
  icon,
  tone = "execution",
  risk,
}: {
  label: string;
  value: string;
  sub: string;
  icon: IconName;
  tone?: Kind;
  risk?: number;
}) {
  const colors = tones[tone];
  return (
    <div className={`${surface} relative min-h-[115px] min-w-0 px-[17px] py-[15px]`}>
      <div
        className={`absolute right-3.5 top-3.5 grid size-8 place-items-center rounded-lg border border-white/8 ${colors.bg} ${colors.text}`}
      >
        <Icon name={icon} size={16} />
      </div>
      <div className="pr-9 text-sm font-medium text-muted">{label}</div>
      <div
        className={`mt-1.5 font-mono text-[27px] leading-8 font-semibold tracking-[-0.06em] ${risk !== undefined && risk > 0 ? "text-danger" : "text-ink"}`}
      >
        {value}
        {risk !== undefined && risk > 0 && (
          <span className="ml-2 align-middle font-sans text-sm font-semibold tracking-normal">
            {risk >= 70 ? "High" : "Elevated"}
          </span>
        )}
      </div>
      <div className="mt-1.5 flex items-center gap-2 text-sm text-muted">
        {sub}
        {risk !== undefined && (
          <div className="ml-auto hidden gap-[3px] 2xl:flex" aria-hidden="true">
            {Array.from({ length: 8 }, (_, i) => (
              <span
                key={i}
                className={`h-2.5 w-[4px] rounded-sm ${i < Math.round(risk / 12.5) ? "bg-danger" : "bg-[#313645]"}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

type TraceNode = Node<{ step: Step; index: number; active: boolean }, "trace">;
function ExecutionNode({ data }: NodeProps<TraceNode>) {
  const tone = tones[data.step.type];
  return (
    <div
      className={`w-[220px] rounded-lg border p-3 ${tone.bg} ${tone.text} ${data.active ? "ring-2 ring-current shadow-[0_0_22px_-8px_currentColor]" : ""}`}
      style={{ borderColor: tone.color }}
    >
      <Handle type="target" position={Position.Top} style={{ background: tone.color }} />
      <div className="flex items-center gap-2">
        <Icon name={data.step.icon} size={18} />
        <span className="text-sm font-semibold text-ink">{data.step.name}</span>
      </div>
      <div className="mt-2 font-mono text-xs">
        STEP {pad(data.index + 1)} · {data.step.latency}ms
      </div>
      <Handle type="source" position={Position.Bottom} style={{ background: tone.color }} />
    </div>
  );
}
const nodeTypes = { trace: ExecutionNode };
function Graph({
  trace,
  selected,
  select,
  playing,
  setPlaying,
  speed,
  setSpeed,
  zoom,
  setZoom,
}: {
  trace: Trace;
  selected: number;
  select: (index: number) => void;
  playing: boolean;
  setPlaying: (value: boolean) => void;
  speed: number;
  setSpeed: (value: number) => void;
  zoom: number;
  setZoom: (value: number) => void;
}) {
  const nodes = useMemo<TraceNode[]>(
    () =>
      trace.steps.map((step, index) => ({
        id: String(index),
        type: "trace",
        position: { x: (index % 2) * 300, y: Math.floor(index / 2) * 150 },
        data: { step, index, active: index === selected },
        ariaLabel: `Step ${index + 1}: ${step.name}`,
        selected: index === selected,
      })),
    [trace, selected],
  );
  const edges = useMemo<Edge[]>(
    () =>
      trace.steps.slice(1).map((step, i) => ({
        id: `edge-${i}`,
        source: String(i),
        target: String(i + 1),
        type: "smoothstep",
        animated: playing && i < selected,
        style: {
          stroke: i < selected ? tones[step.type].color : "#394155",
          strokeWidth: i === selected - 1 ? 3 : 1.5,
        },
        markerEnd: { type: MarkerType.ArrowClosed, color: tones[step.type].color },
      })),
    [trace, selected, playing],
  );
  const elapsed = trace.steps.slice(0, selected + 1).reduce((sum, item) => sum + item.latency, 0);
  return (
    <section
      className={`${surface} flex min-w-0 flex-col overflow-hidden`}
      aria-label="Execution graph"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-line px-4 py-3.5 sm:px-[19px]">
        <div className="flex items-center gap-2.5">
          <Icon name="graph" className="text-cyan" />
          <h2 className="text-base font-semibold text-ink">Execution Graph</h2>
        </div>
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted">
          {(["Execution", "Memory", "Anomaly"] as const).map((label, i) => (
            <span key={label} className="flex items-center gap-1.5">
              <span
                className="size-1.5 rounded-full"
                style={{ background: Object.values(tones)[i]?.color }}
              />
              {label}
            </span>
          ))}
        </div>
      </div>
      <div className="relative h-[365px] overflow-hidden bg-[#0c0f17] bg-[radial-gradient(circle,#262c3b_1px,transparent_1px)] [background-size:18px_18px] sm:h-[390px]">
        <ClientOnly
          fallback={
            <div className="grid h-full place-items-center text-muted">
              Loading execution canvas…
            </div>
          }
        >
          <ReactFlow
            key={`${trace.id}-${trace.steps.length}`}
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            onNodeClick={(_, node) => select(Number(node.id))}
            onNodeDragStart={(_, node) => select(Number(node.id))}
            fitView
            fitViewOptions={{ padding: 0.2 }}
            minZoom={0.25}
            maxZoom={2}
            zoomOnScroll
            zoomOnPinch
            panOnDrag
            nodesConnectable={false}
            onMoveEnd={(_, viewport) => setZoom(Math.round(viewport.zoom * 100))}
            proOptions={{ hideAttribution: true }}
          >
            <Background color="#262c3b" gap={18} />
            <Controls showInteractive={false} />
          </ReactFlow>
        </ClientOnly>
        <span className="pointer-events-none absolute right-3 bottom-3 rounded-md border border-line bg-card px-2 py-1 font-mono text-xs text-muted">
          {trace.steps.length} steps · {zoom}%
        </span>
      </div>
      <div className="mt-auto border-t border-line px-4 py-2 sm:px-[19px]">
        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="flex items-center gap-2 text-sm font-medium">
            <Icon name="clock" size={15} className="text-muted" />
            Trace Replay
          </span>
          <span className="font-mono text-xs text-muted">
            <span className="text-cyan">STEP {pad(selected + 1)}</span> / {pad(trace.steps.length)}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="flex shrink-0 items-center">
            <button
              className={`${iconButton} hidden sm:inline-flex`}
              aria-label="Previous step"
              disabled={selected === 0}
              onClick={() => select(selected - 1)}
            >
              <Icon name="prev" size={15} />
            </button>
            <button
              className={`${iconButton} text-cyan`}
              aria-label={playing ? "Pause replay" : "Play replay"}
              onClick={() => {
                if (!playing && selected === trace.steps.length - 1) select(0);
                setPlaying(!playing);
              }}
            >
              <Icon name={playing ? "pause" : "play"} size={18} />
            </button>
            <button
              className={`${iconButton} hidden sm:inline-flex`}
              aria-label="Next step"
              disabled={selected === trace.steps.length - 1}
              onClick={() => select(selected + 1)}
            >
              <Icon name="next" size={15} />
            </button>
          </div>
          <div className="relative flex min-w-0 flex-1 items-center">
            <div
              className="pointer-events-none absolute inset-x-1 grid h-1 grid-flow-col auto-cols-fr gap-0.5"
              aria-hidden="true"
            >
              {trace.steps.map((step, i) => (
                <span
                  key={i}
                  className={`rounded-sm ${step.type === "alert" ? "bg-danger" : i <= selected ? "bg-[#178891]" : "bg-[#343b50]"}`}
                />
              ))}
            </div>
            <input
              className="relative h-11 w-full cursor-pointer appearance-none bg-transparent [&::-webkit-slider-thumb]:size-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-cyan [&::-webkit-slider-thumb]:shadow-[0_0_8px_#00f0ff] [&::-moz-range-thumb]:size-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-cyan"
              type="range"
              min={0}
              max={Math.max(0, trace.steps.length - 1)}
              value={selected}
              onChange={(e) => select(Number(e.target.value))}
              aria-label="Replay step"
              aria-valuetext={`Step ${selected + 1} of ${trace.steps.length}`}
            />
          </div>
          <span className="hidden min-w-[54px] shrink-0 text-center font-mono text-xs text-muted sm:inline">
            {(elapsed / 1000).toFixed(2)}s
          </span>
          <button
            className={`${iconButton} font-mono text-sm`}
            aria-label={`Replay speed: ${speed} times. Click to change.`}
            onClick={() => setSpeed(speed === 1 ? 2 : speed === 2 ? 0.5 : 1)}
          >
            {speed}×
          </button>
        </div>
      </div>
    </section>
  );
}

function JsonViewer({ data, label }: { data: Record<string, unknown>; label: string }) {
  const [copy, setCopy] = useState("Copy JSON");
  const json = JSON.stringify(data, null, 2);
  useEffect(() => {
    setCopy("Copy JSON");
  }, [json]);
  const lines = json.split("\n");
  return (
    <div className="min-w-0 overflow-hidden rounded-lg border border-line bg-[#0d1018]">
      <div className="flex items-center justify-between border-b border-line pl-3">
        <span className="flex items-center gap-2 font-mono text-xs text-muted">
          <Icon name="file" size={14} />
          {label}
        </span>
        <button
          className={iconButton}
          aria-label={copy}
          title={copy}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(json);
              setCopy("Copied");
            } catch {
              setCopy("Copy unavailable");
            }
          }}
        >
          <Icon name={copy === "Copied" ? "check" : "copy"} size={15} />
        </button>
      </div>
      <pre
        tabIndex={0}
        aria-label="JSON payload"
        className="max-h-[192px] overflow-auto py-2.5 font-mono text-sm leading-[21px] text-[#c5cede]"
      >
        {lines.map((line, i) => (
          <span key={i} className="flex">
            <span
              aria-hidden="true"
              className="w-8 shrink-0 pr-2 text-right text-[#8490a6] select-none"
            >
              {i + 1}
            </span>
            <code>
              {line.split(/("(?:\\.|[^"\\])*")/g).map((part, j, parts) => (
                <span
                  key={j}
                  className={
                    j % 2
                      ? parts[j + 1]?.trimStart().startsWith(":")
                        ? "text-[#bea9ff]"
                        : "text-[#82e6d5]"
                      : ""
                  }
                >
                  {part}
                </span>
              ))}
            </code>
          </span>
        ))}
      </pre>
    </div>
  );
}

function Inspector({
  trace,
  selected,
  tab,
  setTab,
  analysis,
  analyzing,
  error,
  onAnalyze,
  openSettings,
}: {
  trace: Trace;
  selected: number;
  tab: Tab;
  setTab: (tab: Tab) => void;
  analysis: GeminiStepAnalysis | undefined;
  analyzing: boolean;
  error: string;
  onAnalyze: () => void;
  openSettings: () => void;
}) {
  const step = trace.steps[selected] ?? trace.steps[0]!;
  const memory = trace.steps
    .slice(0, selected + 1)
    .flatMap((item, i) => (item.type === "memory" ? [{ step: i + 1, action: item.name }] : []));
  return (
    <section className={`${surface} min-w-0 overflow-hidden`} aria-label="Step Inspector">
      <div className="flex min-h-[53px] items-center justify-between gap-2 border-b border-line px-[17px]">
        <div className="flex items-center gap-2.5">
          <Icon name="panel" className="text-violet" />
          <h2 className="text-base font-semibold text-ink">Step Inspector</h2>
        </div>
        <span className="rounded-md border border-line bg-[#0d1018] px-2 py-1 font-mono text-xs text-muted">
          STEP {pad(selected + 1)}
        </span>
      </div>
      <div
        role="tablist"
        aria-label="Inspector data"
        className="flex flex-wrap gap-x-3 border-b border-line px-3.5 sm:gap-x-4"
      >
        {tabs.map((item, i) => (
          <button
            key={item}
            id={`inspector-tab-${i}`}
            role="tab"
            aria-selected={tab === item}
            aria-controls="inspector-content"
            tabIndex={tab === item ? 0 : -1}
            className={`min-h-11 border-b-2 px-0.5 text-sm font-medium ${tab === item ? "border-cyan text-cyan" : "border-transparent text-muted hover:text-ink"}`}
            onClick={() => setTab(item)}
            onKeyDown={(e) => {
              const next =
                e.key === "ArrowLeft"
                  ? (i + 2) % 3
                  : e.key === "ArrowRight"
                    ? (i + 1) % 3
                    : e.key === "Home"
                      ? 0
                      : e.key === "End"
                        ? 2
                        : -1;
              if (next >= 0) {
                e.preventDefault();
                setTab(tabs[next]!);
                document.getElementById(`inspector-tab-${next}`)?.focus();
              }
            }}
          >
            {item}
          </button>
        ))}
      </div>
      <div
        id="inspector-content"
        role="tabpanel"
        aria-labelledby={`inspector-tab-${tabs.indexOf(tab)}`}
        tabIndex={0}
        className="space-y-3.5 p-3.5 sm:px-4"
      >
        <div className="flex items-center justify-between gap-1.5">
          <h3 className="min-w-0 text-sm font-semibold text-ink sm:text-base">{step.name}</h3>
          <span
            className={`flex shrink-0 items-center gap-1 rounded-md border px-1.5 py-1 text-xs font-semibold ${tones[step.type].border} ${tones[step.type].bg} ${tones[step.type].text}`}
          >
            <Icon name={step.type === "alert" ? "alert" : "check"} size={13} />
            {step.severity === "critical"
              ? "Critical"
              : step.type === "alert"
                ? "Warning"
                : "Complete"}
          </span>
        </div>
        <div className="rounded-lg border border-line bg-base p-3">
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
            Input Prompt
          </h4>
          <pre
            aria-label="Input Prompt"
            className="whitespace-pre-wrap break-words font-mono text-xs leading-5 text-ink"
          >
            {step.input}
          </pre>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="rounded-lg border border-line bg-base p-2 text-muted">
            Token Count{" "}
            <span className="block pt-1 font-mono text-sm text-cyan">
              {number.format(step.tokens)}
            </span>
          </div>
          <div className="rounded-lg border border-line bg-base p-2 text-muted">
            Latency (ms){" "}
            <span className="block pt-1 font-mono text-sm text-violet">{step.latency} ms</span>
          </div>
        </div>
        <JsonViewer
          label={
            tab === "Memory State"
              ? "memory.json"
              : tab === "Token Cost"
                ? "usage.json"
                : "payload.json"
          }
          data={
            tab === "Memory State"
              ? { step: selected + 1, context_events: memory }
              : tab === "Token Cost"
                ? {
                    step_tokens: step.tokens,
                    latency_ms: step.latency,
                    cumulative_tokens: trace.steps
                      .slice(0, selected + 1)
                      .reduce((sum, item) => sum + item.tokens, 0),
                  }
                : step.payload
          }
        />
        <button
          type="button"
          onClick={onAnalyze}
          disabled={analyzing}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-violet px-3 text-sm font-semibold text-white hover:bg-violet/90 disabled:cursor-wait disabled:opacity-60"
        >
          {analyzing && (
            <span
              aria-hidden="true"
              className="size-4 animate-spin rounded-full border-2 border-white/35 border-t-white"
            />
          )}
          {analyzing ? "Analyzing with Gemini…" : "Analyze with Gemini"}
        </button>
        {error && (
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-danger/30 bg-danger/10 p-3 text-sm text-danger"
          >
            <span>{error}</span>
            {error.includes("Settings") && (
              <button
                type="button"
                onClick={openSettings}
                className="min-h-9 rounded-md border border-danger/40 px-2.5 font-semibold hover:bg-danger/10"
              >
                Open Settings
              </button>
            )}
          </div>
        )}
        <div className="rounded-lg border border-[#543878] bg-[linear-gradient(120deg,#211831,#181626)] px-3 py-2.5">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#cfb7ff]">
            <Icon name="sparkle" size={16} />
            Ghost AI Root-Cause
          </div>
          <p className="mt-1.5 text-sm leading-5 text-[#d0c6df]">
            {analysis?.root_cause ??
              step.note ??
              (step.type === "alert"
                ? "This step was flagged in the imported trace. No root-cause note was supplied."
                : "No anomaly was flagged for this step.")}
          </p>
          {typeof step.payload["confidence"] === "number" && (
            <div className="mt-2 flex items-center gap-2 border-t border-[#453354] pt-2 text-xs text-[#d0c6df]">
              <span className="size-1.5 rounded-full bg-violet" />
              Confidence{" "}
              <span className="font-mono text-[#ddcaff]">
                {Math.round(step.payload["confidence"] * 100)}%
              </span>
            </div>
          )}
        </div>
        <div className="rounded-lg border border-line bg-base px-3 py-2.5">
          <div className="flex items-center gap-2 text-sm font-semibold text-ink">
            <Icon name="check" size={16} className="text-cyan" />
            Recommended Fix
          </div>
          <p className="mt-1.5 text-sm leading-5 text-muted">
            {analysis?.recommended_fix ??
              "Analyze this step with Gemini to generate an actionable code or guardrail fix."}
          </p>
        </div>
      </div>
    </section>
  );
}

const viewCopy: Record<View, [string, string]> = {
  "Execution Graph": [
    "Execution Overview",
    "Inspect agent reasoning, replay execution, and investigate anomalies.",
  ],
  "Agent Runs": ["Agent Runs", "Select a trace to inspect its execution and flagged steps."],
  "Memory Diff": ["Memory Diff", "Review captured memory and context events for the selected run."],
  "Ghost Alerts": [
    "Ghost Alerts",
    "Investigate flagged steps and jump to their execution context.",
  ],
  Settings: ["Settings", "Manage your Gemini API key and playback preferences for this session."],
};

function App() {
  const [traces, setTraces] = useState([demo]);
  const [run, setRun] = useState(0);
  const [view, setView] = useState<View>("Execution Graph");
  const [selected, setSelected] = useState(0);
  const [tab, setTab] = useState<Tab>(tabs[0]);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [notice, setNotice] = useState("");
  const [uploadOpen, setUploadOpen] = useState(false);
  const [rawJson, setRawJson] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [fileLoading, setFileLoading] = useState(false);
  const [geminiKeyInput, setGeminiKeyInput] = useState("");
  const [geminiKeySaved, setGeminiKeySaved] = useState(false);
  const [geminiSettingsError, setGeminiSettingsError] = useState("");
  const [geminiAnalyses, setGeminiAnalyses] = useState<Record<string, GeminiStepAnalysis>>({});
  const [geminiErrors, setGeminiErrors] = useState<Record<string, string>>({});
  const [analyzingSteps, setAnalyzingSteps] = useState<Set<string>>(() => new Set());
  const file = useRef<HTMLInputElement>(null);
  const trace = traces[run] ?? demo,
    steps = trace.steps;
  const alerts = steps.flatMap((step, index) => (step.type === "alert" ? [{ step, index }] : []));
  const flagged = alerts.filter(({ step }) => step.severity === "critical").length;
  const hallucinations = alerts.filter(({ step }) => step.hallucination).length;
  const risk = Math.round(
    Math.max(
      0,
      ...alerts.map(({ step }) =>
        typeof step.payload["confidence"] === "number"
          ? Math.min(1, step.payload["confidence"]) * 100
          : 0,
      ),
    ),
  );
  const tokens = steps.reduce((sum, step) => sum + step.tokens, 0);
  const analysisKey = `${run}:${trace.id}:${selected}`;
  const select = (index: number) => {
    setPlaying(false);
    setSelected(index);
  };
  const navigate = (next: View) => {
    setPlaying(false);
    setView(next);
  };
  const openStep = (index: number, nextTab: Tab = tabs[0]) => {
    select(index);
    setTab(nextTab);
    setView("Execution Graph");
  };
  const openRun = (index: number, nextTrace = traces[index] ?? demo) => {
    setRun(index);
    openStep(0);
    setZoom(100);
  };
  useEffect(() => {
    const encoded = new URLSearchParams(window.location.hash.slice(1)).get("trace");
    if (!encoded) return;
    try {
      const shared = decodeTraceShare(encoded);
      setTraces([demo, shared.trace]);
      setRun(1);
      setSelected(shared.selected);
      setNotice("Shared report loaded. The trace data is embedded in this link.");
    } catch (error) {
      setNotice(
        `Unable to open shared report: ${error instanceof Error ? error.message : "Invalid link."}`,
      );
    }
  }, []);
  useEffect(() => {
    try {
      const savedKey = window.localStorage.getItem("ghosttrace_gemini_key");
      setGeminiKeyInput(savedKey ?? "");
      setGeminiKeySaved(Boolean(savedKey));
    } catch {
      setGeminiSettingsError(
        "Browser storage is unavailable. Enable local storage to save your Gemini key.",
      );
    }
  }, []);
  useEffect(() => {
    if (!playing) return;
    if (selected >= steps.length - 1) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(
      () => setSelected(nextReplayStep(selected, steps.length)),
      850 / speed,
    );
    return () => window.clearTimeout(id);
  }, [playing, selected, speed, steps.length]);
  function loadTrace(text: string, filename = "Pasted JSON") {
    try {
      if (new TextEncoder().encode(text).length > 2_000_000)
        throw new Error("Choose a JSON trace smaller than 2 MB.");
      const parsed = parseTrace(JSON.parse(text), String(Date.now()).slice(-8));
      setTraces((previous) => [...previous, parsed]);
      openRun(traces.length, parsed);
      setNotice(`${filename} loaded for this session.`);
      setUploadOpen(false);
      setUploadError("");
      setRawJson("");
    } catch (error) {
      setUploadError(
        error instanceof SyntaxError
          ? "Invalid JSON. Check commas, quotes, and the steps array."
          : error instanceof Error
            ? error.message
            : "Unable to read this trace.",
      );
    }
  }
  async function shareReport() {
    try {
      const url = new URL(window.location.href);
      url.hash = `trace=${encodeTraceShare(trace, selected)}`;
      if (url.href.length > 100_000)
        throw new Error("The generated link is too long to copy safely.");
      await navigator.clipboard.writeText(url.href);
      setNotice("Share link copied. It contains the trace data; anyone with the link can view it.");
    } catch (error) {
      setNotice(
        `Unable to copy share link: ${error instanceof Error ? error.message : "Clipboard access failed."}`,
      );
    }
  }
  function saveGeminiKey() {
    const key = geminiKeyInput.trim();
    try {
      if (key) window.localStorage.setItem("ghosttrace_gemini_key", key);
      else window.localStorage.removeItem("ghosttrace_gemini_key");
      setGeminiKeyInput(key);
      setGeminiKeySaved(Boolean(key));
      setGeminiSettingsError("");
    } catch {
      setGeminiSettingsError(
        "Unable to save the key in this browser. Check local storage permissions.",
      );
    }
  }
  async function analyzeSelectedStep() {
    if (analyzingSteps.has(analysisKey)) return;
    let apiKey: string | null;
    try {
      apiKey = window.localStorage.getItem("ghosttrace_gemini_key");
    } catch {
      setGeminiErrors((previous) => ({
        ...previous,
        [analysisKey]:
          "Browser storage is unavailable. Enable local storage in your browser and try again.",
      }));
      return;
    }
    if (!apiKey) {
      setGeminiErrors((previous) => ({
        ...previous,
        [analysisKey]:
          "Add your free Google AI Studio API key in Settings to analyze this step with Gemini.",
      }));
      return;
    }
    const step = trace.steps[selected] ?? trace.steps[0]!;
    setGeminiErrors((previous) => ({ ...previous, [analysisKey]: "" }));
    setAnalyzingSteps((previous) => new Set(previous).add(analysisKey));
    try {
      const analysis = await analyzeStepWithGemini(apiKey, {
        title: step.name,
        input: step.input,
        output: step.payload,
        tokens: step.tokens,
        confidence:
          typeof step.payload["confidence"] === "number" ? step.payload["confidence"] : null,
      });
      setGeminiAnalyses((previous) => ({ ...previous, [analysisKey]: analysis }));
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unexpected error.";
      setGeminiErrors((previous) => ({
        ...previous,
        [analysisKey]: `Gemini analysis failed: ${message.slice(0, 240)}`,
      }));
    } finally {
      setAnalyzingSteps((previous) => {
        const next = new Set(previous);
        next.delete(analysisKey);
        return next;
      });
    }
  }
  async function upload(event: ChangeEvent<HTMLInputElement>) {
    const first = event.target.files?.[0];
    event.target.value = "";
    if (!first) return;
    if (!first.name.toLowerCase().endsWith(".json")) {
      setUploadError("Choose a .json file.");
      return;
    }
    if (first.size > 2_000_000) {
      setUploadError("Choose a JSON file smaller than 2 MB.");
      return;
    }
    setFileLoading(true);
    try {
      loadTrace(await first.text(), first.name);
    } catch {
      setUploadError("The file could not be read. Try another JSON file.");
    } finally {
      setFileLoading(false);
    }
  }
  function row(
    key: string | number,
    icon: IconName,
    title: string,
    description: string,
    action: () => void,
    kind: Kind = "execution",
  ) {
    return (
      <button
        key={key}
        onClick={action}
        className="flex min-h-16 w-full items-center gap-3 border-b border-line px-4 py-2 text-left last:border-b-0 hover:bg-white/5"
      >
        <span
          className={`grid size-9 shrink-0 place-items-center rounded-lg ${tones[kind].bg} ${tones[kind].text}`}
        >
          <Icon name={icon} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold">{title}</span>
          <span className="block text-sm text-muted">{description}</span>
        </span>
        <Icon name="arrow" className="text-muted" />
      </button>
    );
  }
  let secondary: ReactNode;
  if (view === "Agent Runs")
    secondary = traces.map((item, i) =>
      row(
        i,
        "layers",
        `Run #${item.id} - ${item.agent}`,
        `${item.steps.length} steps · ${item.demo ? "Sample trace" : "Session import"}`,
        () => openRun(i),
      ),
    );
  if (view === "Memory Diff")
    secondary = steps.some((step) => step.type === "memory") ? (
      steps.flatMap((step, i) =>
        step.type === "memory"
          ? [
              row(
                i,
                step.icon,
                step.name,
                `Step ${pad(i + 1)} · ${number.format(step.tokens)} tokens`,
                () => openStep(i, "Memory State"),
                "memory",
              ),
            ]
          : [],
      )
    ) : (
      <p className="p-5 text-sm text-muted">No memory events were recorded for this trace.</p>
    );
  if (view === "Ghost Alerts")
    secondary = alerts.length ? (
      alerts.map(({ step, index }) =>
        row(
          index,
          "alert",
          step.name,
          `Step ${pad(index + 1)} · ${step.severity === "critical" ? "Critical" : "Warning"}`,
          () => openStep(index),
          "alert",
        ),
      )
    ) : (
      <p className="p-5 text-sm text-muted">No anomalies were flagged for this trace.</p>
    );
  if (view === "Settings")
    secondary = (
      <div className="grid gap-6 p-5 md:grid-cols-2">
        <section className="grid content-start gap-3" aria-labelledby="gemini-settings-title">
          <h2 id="gemini-settings-title" className="text-base font-semibold">
            Google Gemini API Key
          </h2>
          <p className="text-sm leading-5 text-muted">
            Your key is stored in this browser's local storage and is accessible to scripts running
            on this site. When you request analysis, the selected step is sent directly to Google
            Gemini.
          </p>
          <label className="grid gap-2 text-sm font-medium">
            Google Gemini API Key
            <input
              type="password"
              autoComplete="off"
              value={geminiKeyInput}
              onChange={(e) => setGeminiKeyInput(e.target.value)}
              placeholder="Enter your Google AI Studio API key"
              className="min-h-11 rounded-lg border border-line bg-base px-3 font-mono text-sm"
            />
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={saveGeminiKey}
              className="min-h-11 rounded-lg bg-cyan px-4 text-sm font-bold text-[#071419] hover:bg-[#79f8ff]"
            >
              Save Key
            </button>
            <span
              role="status"
              className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${geminiKeySaved ? "border-[#225258] bg-[#102328] text-cyan" : "border-line bg-base text-muted"}`}
            >
              {geminiKeySaved ? "Key Saved" : "Not Set"}
            </span>
          </div>
          {geminiSettingsError && (
            <p role="alert" className="text-sm text-danger">
              {geminiSettingsError}
            </p>
          )}
        </section>
        <div className="flex flex-wrap content-start gap-5 text-sm">
          <label className="grid content-start gap-2">
            Replay speed
            <select
              className="min-h-11 rounded-lg border border-line bg-base px-3"
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
            >
              {[0.5, 1, 2].map((n) => (
                <option key={n} value={n}>
                  {n}×
                </option>
              ))}
            </select>
          </label>
          <label className="grid content-start gap-2">
            Default graph zoom
            <select
              className="min-h-11 rounded-lg border border-line bg-base px-3"
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
            >
              {[70, 80, 90, 100, 110, 120, 130].map((n) => (
                <option key={n} value={n}>
                  {n}%
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
    );
  return (
    <div className="min-h-screen bg-base text-ink">
      <header className="flex min-h-[69px] flex-wrap items-center gap-x-4 gap-y-2 border-b border-line bg-[#0d0f16] px-4 py-2 sm:px-6">
        <button
          onClick={() => navigate("Execution Graph")}
          className="flex min-h-11 shrink-0 items-center gap-2.5 text-left lg:w-[171px]"
          aria-label="GhostTrace home"
        >
          <span className="grid size-[34px] place-items-center rounded-lg border border-[#18606e] bg-[#0c2330] text-cyan shadow-[0_0_18px_-6px_#00f0ff]">
            <Icon name="ghost" size={23} />
          </span>
          <span className="text-xl font-bold tracking-[-0.055em]">
            Ghost<span className="text-cyan">Trace</span>
          </span>
        </button>
        <div className="relative min-w-0 max-w-full flex-1 sm:max-w-[300px] lg:max-w-[310px]">
          <Icon
            name="layers"
            size={16}
            className="pointer-events-none absolute top-3.5 left-3 text-muted"
          />
          <select
            aria-label="Select trace"
            value={run}
            onChange={(e) => openRun(Number(e.target.value))}
            className="h-11 w-full appearance-none truncate rounded-lg border border-line bg-card pr-8 pl-9 text-sm font-medium hover:border-[#485469]"
          >
            {traces.map((item, i) => (
              <option key={i} value={i}>
                Run #{item.id} - {item.agent}
              </option>
            ))}
          </select>
          <Icon
            name="chevron"
            size={15}
            className="pointer-events-none absolute top-3.5 right-3 text-muted"
          />
        </div>
        <div className="ml-auto flex flex-wrap items-center gap-2 sm:gap-3">
          <button
            onClick={() => navigate("Ghost Alerts")}
            className={`flex min-h-11 items-center gap-2 rounded-lg border px-2.5 text-sm font-medium sm:px-3 ${hallucinations ? "border-[#582c3a] bg-[#25131e] text-[#ff9da8]" : "border-[#225258] bg-[#102328] text-cyan"}`}
          >
            <span className="size-1.5 rounded-full bg-current shadow-[0_0_8px_currentColor]" />
            {hallucinations
              ? `${hallucinations} Hallucination${hallucinations === 1 ? "" : "s"} Flagged`
              : "No Hallucinations Flagged"}
          </button>
          <button
            type="button"
            onClick={shareReport}
            className="flex min-h-11 items-center gap-2 rounded-lg border border-line bg-card px-3 text-sm font-medium hover:border-[#485469]"
            aria-label="Copy share report link"
          >
            <Icon name="copy" size={16} />
            Share Report
          </button>
          <Dialog
            open={uploadOpen}
            onOpenChange={(open) => {
              setPlaying(false);
              setUploadOpen(open);
              if (open) setUploadError("");
            }}
          >
            <DialogTrigger asChild>
              <button className="flex min-h-11 items-center gap-2 rounded-lg bg-cyan px-3 text-sm font-bold text-[#071419] shadow-[0_0_18px_-9px_#00f0ff] hover:bg-[#79f8ff] sm:px-3.5">
                <Icon name="plus" size={17} />
                Upload Trace JSON
              </button>
            </DialogTrigger>
            <DialogContent className="max-h-[90vh] w-[calc(100%-2rem)] overflow-y-auto rounded-xl border-line bg-card text-ink sm:max-w-xl">
              <DialogTitle>Upload Trace JSON</DialogTitle>
              <DialogDescription className="text-muted">
                Upload a .json file or paste trace steps below. Traces stay in this session unless
                you request Gemini analysis or copy a share link. Share links embed the trace data,
                so anyone with a link can view it.
              </DialogDescription>
              <button
                className="min-h-16 rounded-lg border border-dashed border-cyan/40 bg-cyan/5 text-sm text-cyan"
                onClick={() => file.current?.click()}
                disabled={fileLoading}
              >
                {fileLoading ? "Reading file…" : "Choose JSON file"}
              </button>
              <input
                ref={file}
                aria-label="Trace JSON file"
                type="file"
                accept=".json,application/json"
                onChange={upload}
                hidden
              />
              <label className="grid gap-2 text-sm font-medium">
                Paste trace JSON
                <textarea
                  className="min-h-[200px] rounded-lg border border-line bg-base p-3 font-mono text-xs text-ink"
                  value={rawJson}
                  onChange={(e) => setRawJson(e.target.value)}
                  placeholder={
                    '{ "id": "4100", "agent": "MyAgent", "steps": [{ "name": "User Prompt", "type": "execution", "input": "Hello", "output": { "status": "ok" }, "tokens": 120, "latency_ms": 42 }] }'
                  }
                />
              </label>
              <p className="text-xs leading-5 text-muted">
                Accepts an array or an object with steps. Step fields: name, type (execution,
                memory, anomaly, hallucination), input, output, tokens, latency_ms, note, severity.
              </p>
              {uploadError && (
                <p
                  role="alert"
                  className="rounded-lg border border-danger/30 bg-danger/10 p-3 text-sm text-danger"
                >
                  {uploadError}
                </p>
              )}
              <div className="flex justify-end gap-3">
                <button
                  className="min-h-11 rounded-lg border border-line px-4 text-sm"
                  onClick={() => setUploadOpen(false)}
                >
                  Cancel
                </button>
                <button
                  className="min-h-11 rounded-lg bg-cyan px-4 text-sm font-bold text-[#071419] disabled:opacity-40"
                  disabled={!rawJson.trim() || fileLoading}
                  onClick={() => loadTrace(rawJson)}
                >
                  Load trace
                </button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </header>
      <div className="lg:grid lg:min-h-[calc(100vh-69px)] lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="flex flex-col justify-between border-b border-line bg-[#0d0f16] p-3.5 lg:border-r lg:border-b-0 lg:p-4">
          <div>
            <p className="mb-2 hidden px-2.5 pt-3.5 font-mono text-xs font-medium tracking-[0.15em] text-muted lg:block">
              WORKSPACE
            </p>
            <nav aria-label="Workspace" className="flex flex-wrap gap-1 lg:flex-col">
              {nav.map(([item, icon]) => (
                <button
                  key={item}
                  aria-current={view === item ? "page" : undefined}
                  onClick={() => navigate(item)}
                  className={`flex min-h-11 items-center gap-2.5 rounded-lg border px-2.5 text-left text-sm font-medium ${view === item ? "border-[#184855] bg-[#10232d] text-cyan" : "border-transparent text-muted hover:bg-white/5 hover:text-ink"}`}
                >
                  <Icon name={icon} size={17} />
                  {item}
                  {item === "Ghost Alerts" && alerts.length > 0 && (
                    <span className="ml-auto rounded bg-[#351b28] px-1.5 py-0.5 font-mono text-xs text-danger">
                      {alerts.length}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>
          <div className="hidden border-t border-line pt-4 lg:block">
            <div className="flex items-center gap-2.5 px-1">
              <span className="grid size-8 place-items-center rounded-lg border border-line bg-card text-cyan">
                <Icon name="grid" size={15} />
              </span>
              <div>
                <div className="text-sm font-semibold">Trace Workspace</div>
                <div className="mt-0.5 text-sm text-muted">Local session</div>
              </div>
            </div>
          </div>
        </aside>
        <main className="min-w-0 px-4 pt-5 pb-4 sm:px-6 lg:px-7 lg:pt-6">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.15em] text-cyan">
                <span className="size-1.5 rounded-full bg-cyan shadow-[0_0_8px_#00f0ff]" /> TRACE
                OBSERVABILITY
              </div>
              <h1 className="text-[30px] leading-tight font-bold tracking-[-0.04em] sm:text-[33px]">
                {viewCopy[view][0]}
              </h1>
              <p className="mt-1.5 text-sm text-muted">{viewCopy[view][1]}</p>
            </div>
            <span className="max-w-full truncate rounded-lg border border-line bg-[#10131c] px-2.5 py-2 font-mono text-xs text-muted">
              TRACE ID <span className="ml-1.5 text-ink">#{trace.id}</span>
            </span>
          </div>
          {notice && (
            <div
              role="status"
              className="mb-4 flex items-center justify-between gap-2 rounded-lg border border-line bg-card pl-3 text-sm text-ink"
            >
              <span className="break-all">{notice}</span>
              <button
                className={`${iconButton} shrink-0`}
                onClick={() => setNotice("")}
                aria-label="Dismiss upload notice"
              >
                ×
              </button>
            </div>
          )}
          {view === "Execution Graph" ? (
            <>
              <div className="mb-4 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:grid-cols-4">
                <Metric
                  label="Total Steps"
                  value={String(steps.length)}
                  sub="Recorded steps"
                  icon="layers"
                />
                <Metric
                  label="Ghost Anomalies"
                  value={String(alerts.length)}
                  sub={`${flagged} critical · ${alerts.length - flagged} warning`}
                  icon="alert"
                  tone="alert"
                />
                <Metric
                  label="Total Tokens"
                  value={number.format(tokens)}
                  sub="Across all steps"
                  icon="tokens"
                  tone="memory"
                />
                <Metric
                  label="Hallucination Risk"
                  value={risk > 0 ? `${risk}%` : "—"}
                  sub={risk ? "Detection confidence" : "No confidence score"}
                  icon="shield"
                  tone="alert"
                  risk={risk}
                />
              </div>
              <div className="grid gap-4 xl:grid-cols-[minmax(0,1.75fr)_minmax(345px,1fr)]">
                <Graph
                  {...{
                    trace,
                    selected,
                    select,
                    playing,
                    setPlaying,
                    speed,
                    setSpeed,
                    zoom,
                    setZoom,
                  }}
                />
                <Inspector
                  {...{
                    trace,
                    selected,
                    tab,
                    setTab,
                    analysis: geminiAnalyses[analysisKey],
                    analyzing: analyzingSteps.has(analysisKey),
                    error: geminiErrors[analysisKey] ?? "",
                    onAnalyze: analyzeSelectedStep,
                    openSettings: () => navigate("Settings"),
                  }}
                />
              </div>
              <footer className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
                <span className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-[#43d7a1]" />
                  {trace.demo ? "Sample trace loaded" : "Imported trace loaded"}
                </span>
                <span className="font-mono text-xs">
                  SESSION ONLY <span className="mx-1.5 text-[#76839b]">/</span> GHOSTTRACE
                </span>
              </footer>
            </>
          ) : (
            <div className={`${surface} overflow-hidden`}>{secondary}</div>
          )}
        </main>
      </div>
    </div>
  );
}
