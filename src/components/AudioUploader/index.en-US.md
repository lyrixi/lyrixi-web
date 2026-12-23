---
group:
  title: Data Display
  order: 5
order: 2
title: AudioUploader
toc: content
---

# AudioUploader

Browser audio uploader built on `Audio`. After recording, `onChoose` receives fully shaped `FileItem[]` (choose-only; no `onFileChange`).

## When to use

- Record and upload audio on H5 / browser
- Configure browser direct upload via `getUploadUrl` and related formatters

## Demo

<code src="./demos/index.tsx"></code>

## API

See the Chinese doc table for props; behavior matches `Audio` plus `AttachUploader` upload formatters. Ref and `uploadList` static match `Audio` / `MediaUploader.uploadList`.
