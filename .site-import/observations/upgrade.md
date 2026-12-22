# GhostTrace exported-code upgrade

Source: user-supplied code_1.zip, src/App.tsx and src/index.css. Replaced the previously captured Figma authentication page with the actual exported dashboard. Dashboard wrappers, navigation, metrics, graph/inspector split and replay footer preserved. User's exact requested dark palette overrides source violet/crimson values.

## Verification

Desktop 1280×1800 and phone 390×844: initial six-step graph, injection node selection, exact input/tokens/latency, play then pause, scrub to final synthesis, invalid JSON error, successful trace replacement and KPI updates passed.
Desktop: JSON file upload passed. Phone: pasted JSON passed. Screenshots: /tmp/browser/ghosttrace-upgrade/{desktop,phone}-{initial,injection,final,uploaded}.png.

New graph uses React Flow built-in pan, wheel/pinch zoom and controls, not the source's static SVG. Replay is user-started only with visible pause and manual scrub stops playback. Root-cause explanations are supplied sample data or uploaded notes, not generated AI analysis. Imports are session-only, as in the original export.
