---
group:
  title: Display
  order: 5
order: 3
title: AudioRecorder
toc: content
---

# AudioRecorder

Recording UI: full recording flow `AudioRecorder.Main`, and imperative API (`AudioRecorder.open` / `close`). The imperative instance mounts on a standalone React root and is not destroyed by route changes. Only one instance is allowed; calling `open` again returns early.

## AudioRecorder.open

### When to use

- Open `AudioRecorder.Main` with config and callbacks in one call; collapse switches from full screen to the floating bar; stop closes automatically

### Demo

<code src="./demos/AudioRecorderApi.tsx"></code>

### API

See the Chinese doc for the full params table (`index.zh-CN.md`). `createSpeechRecognizer` always receives `resultType: 'list'`. `onComplete` gets `options.transcript` only when a recognizer is provided.

## AudioRecorder.close

### When to use

- Close the imperative recorder; triggers `onClose` by default

### Demo

See AudioRecorder.open

### API

See the Chinese doc for the full params table (`index.zh-CN.md`).

## AudioRecorder.Main

### When to use

- Embed the full recording flow in a page: the component owns the recorder lifecycle and switches between the full-screen page and the floating bar
- Use this when the recorder should stay in the page tree instead of `open` on a separate root

### Demo

<code src="./demos/AudioRecorderMain.tsx"></code>

### API

See the Chinese doc for the full props table (`index.zh-CN.md`).
