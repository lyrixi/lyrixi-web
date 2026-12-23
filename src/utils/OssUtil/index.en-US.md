---
category: Utils
group: Basic
title: OssUtil
---

# OssUtil

Direct upload to Aliyun OSS. Fetch STS (`OssAuthorization`) from your backend first, then call `uploadFile`. On success you get the storage path `filePath`; use `queryFileAccessUrl` (or similar) for signed play/preview URLs.

## Demo

Uses a native `input[type=file]`. HTTP helpers live under `demos/api/` with fixed endpoint paths (wire up your backend or dev proxy).

<code src="./demos/OssUtil.tsx"></code>
