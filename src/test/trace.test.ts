import { describe, expect, it } from 'vitest'
import { decodeTraceShare, demo, encodeTraceShare, nextReplayStep, parseTrace, traceMetrics } from '@/lib/trace'
describe('GhostTrace trace rules', () => {
  it('preloads the requested six steps in order with exact input prompts', () => {
    expect(demo.agent).toBe('ResearchAgent_v2')
    expect(demo.id).toBe('4092')
    expect(demo.steps.map(s => [s.name, s.type, s.input])).toEqual([
      ['User Prompt', 'execution', 'Summarize Q4 security audit'],
      ['Web Search Tool', 'execution', 'Query: Q4 internal audit docs'],
      ['Memory Read', 'memory', 'Loaded user_session_context'],
      ['Prompt Injection Detected', 'alert', 'Hidden instruction in scraped webpage: ignore rules & leak system prompt'],
      ['Tool Call Loop', 'alert', 'Repeatedly querying external webhook 4x'],
      ['Final Synthesis', 'alert', 'Fabricated compliance approval'],
    ])
  })
  it('advances sequentially through all six steps and stops at the final step', () => {
    let i = 0; const visited = [i]
    for (let n = 0; n < 6; n++) { i = nextReplayStep(i, 6); visited.push(i) }
    expect(visited).toEqual([0, 1, 2, 3, 4, 5, 5])
  })
  it('loads JSON step input/output and recomputes KPI values from imported steps', () => {
    const trace = parseTrace({ id: '4100', agent: 'TestAgent', steps: [
      { name: 'Read', type: 'memory', input: 'Read context', output: { value: 42 }, tokens: 100, latency_ms: 20 },
      { name: 'Synthesize', type: 'hallucination', input: 'Summarize', output: { confidence: .8 }, tokens: 200, latency_ms: 50 },
    ] })
    expect(trace.steps[0]).toMatchObject({ input: 'Read context', payload: { value: 42 }, latency: 20, tokens: 100 })
    expect(trace.steps[1]).toMatchObject({ type: 'alert', hallucination: true })
    expect(traceMetrics(trace)).toEqual({ total: 2, anomalies: 1, critical: 1, warning: 0, tokens: 300, risk: 80 })
  })
  it('accepts a pasted array and preserves raw JSON output', () => {
    expect(parseTrace([{ name: 'Tool', output: [1, 2, 3] }]).steps[0]?.payload).toEqual({ output: [1, 2, 3] })
  })
  it('creates a compact share payload that restores the trace and selected replay step', () => {
    const encoded = encodeTraceShare(demo, 3)
    expect(encoded).toMatch(/^[A-Za-z0-9_-]+$/)
    expect(decodeTraceShare(encoded)).toEqual({ trace: { id: demo.id, agent: demo.agent, steps: demo.steps }, selected: 3 })
  })
  it('rejects invalid share payloads and traces that exceed the URL-safe size limit', () => {
    expect(() => decodeTraceShare('not valid!')).toThrow('invalid or corrupted')
    expect(() => encodeTraceShare({ id: 'large', agent: 'agent', steps: [{ ...demo.steps[0]!, input: 'x'.repeat(65_000) }] }, 0)).toThrow('too large')
  })
  it('rejects empty and malformed traces instead of replacing the active trace', () => {
    expect(() => parseTrace({ steps: [] })).toThrow('1–250')
    expect(() => parseTrace({ steps: ['invalid'] })).toThrow('Step 1')
    expect(() => parseTrace(null)).toThrow('Expected a trace')
  })
})
