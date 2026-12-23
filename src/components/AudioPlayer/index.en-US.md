---
group:
  title: Display
  order: 5
order: 4
title: AudioPlayer
toc: content
---

# AudioPlayer

Playback UI with `AudioPlayer.Main` and an imperative API (`AudioPlayer.open` / `close`). No floating bar and no speech recognition. Pass `transcript` to switch between waveform and text. The imperative instance mounts on a standalone React root and is not destroyed by route changes. Only one instance is allowed; calling `open` again returns the existing node.

## AudioPlayer.open

### When to use

- Open `AudioPlayer.Main` with config and callbacks in one call
- Use this when the player should live on a standalone root instead of the page tree

### Demo

<code src="./demos/AudioPlayerApi.tsx"></code>

### API

#### Params

| Param      | Description                                                                                  | Type                         | Default |
| ---------- | -------------------------------------------------------------------------------------------- | ---------------------------- | ------- |
| title      | Navigation title                                                                             | `string`                     | -       |
| transcript | Transcript list; non-empty shows waveform / text tabs, otherwise waveform only               | `TranscriptItem[]`           | -       |
| portal     | Mount node, defaults to `document.getElementById('root') \|\| document.body`                 | `HTMLElement`                | -       |
| onClose    | Called on close. Back triggers it; imperative `close()` also triggers it by default          | `() => void`                 | -       |
| onDelete   | Shows Delete in the menu when passed; confirm fires the callback and does not close the page | `() => void`                 | -       |
| onRename   | Shows Rename in the menu when passed; confirm returns the new title and does not close       | `(newTitle: string) => void` | -       |
| onError    | Load or playback error                                                                       | `(error: unknown) => void`   | -       |
| className  | Main root class name                                                                         | `string`                     | -       |
| style      | Main root style                                                                              | `CSSProperties`              | -       |

#### Return value

The mount root `HTMLDivElement`; if an instance already exists, returns that node (or `null`).

## AudioPlayer.close

### When to use

- Close the imperative player; triggers `onClose` by default

### Demo

See AudioPlayer.open

### API

#### Params

| Param      | Description                    | Type      | Default |
| ---------- | ------------------------------ | --------- | ------- |
| skipCancel | Skip `onClose` when destroying | `boolean` | `false` |

## AudioPlayer.Main

### When to use

- Embed the full playback UI in a page: play / pause, ±5s, playback-rate cycle, optional transcript or waveform
- Use this when the player should stay in the page tree instead of `open` on a separate root

### Demo

<code src="./demos/AudioPlayerMain.tsx"></code>

### API

#### Props

| Param      | Description                                                                                  | Type                         | Default |
| ---------- | -------------------------------------------------------------------------------------------- | ---------------------------- | ------- |
| title      | Navigation title                                                                             | `string`                     | -       |
| transcript | Transcript list; non-empty shows waveform / text tabs, otherwise waveform only               | `TranscriptItem[]`           | -       |
| className  | Root class name                                                                              | `string`                     | -       |
| style      | Root style                                                                                   | `CSSProperties`              | -       |
| onClose    | Called on back; also closes the imperative instance when opened via `open`                   | `() => void`                 | -       |
| onDelete   | Shows Delete in the menu when passed; confirm fires the callback and does not close the page | `() => void`                 | -       |
| onRename   | Shows Rename in the menu when passed; confirm returns the new title and does not close       | `(newTitle: string) => void` | -       |
| onError    | Load or playback error                                                                       | `(error: unknown) => void`   | -       |

#### Ref

| Property | Description | Type                     |
| -------- | ----------- | ------------------------ |
| element  | Root DOM    | `HTMLDivElement \| null` |
