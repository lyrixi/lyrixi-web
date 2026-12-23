---
group:
  title: Display
  order: 5
order: 2
title: Audio
toc: content
---

# Audio

Audio list for recordings and upload states. The “Go record” action calls `AudioRecorder.open`; after recording, items can upload (sync or async). Row title opens `AudioPlayer.open` by default.

## Audio

### When to use

- Form fields that list multiple recordings with upload status
- Wiring with imperative `AudioRecorder` / `AudioPlayer` APIs

### Demo

<code src="./demos/Audio.tsx"></code>

## Audio.List

List-only subcomponent. See `demos/AudioList.tsx`.
