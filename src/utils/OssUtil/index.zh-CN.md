---
category: Utils
group: 基本工具
title: OssUtil
---

# OssUtil

阿里云 OSS 直传工具：业务侧先调用后台接口取得 STS（`OssAuthorization`），再调用 `uploadFile` 上传本地文件。成功返回库内半路径 `filePath`；访问地址需另调 `queryFileAccessUrl` 等接口。

## 示例

演示使用原生 `input[type=file]`，请求封装在 `demos/api/`（接口路径写死，需对接真实后端或代理）。

<code src="./demos/OssUtil.tsx"></code>

## API

### OssUtil.uploadFile

```ts
import OssUtil from 'lyrixi-web/utils/OssUtil' // 业务侧从包入口导出后使用

const result = await OssUtil.uploadFile({
  uploadPath: 'videos/baselesson',
  authorization: tokenFromBackend,
  localFile: {
    file: nativeFile,
    fileSize: nativeFile.size,
    fileType: 'video',
    mimeType: nativeFile.type
  },
  onProgress: (percent) => {
    // 0～1
  }
})
```

| 参数          | 说明                    | 类型                        |
| ------------- | ----------------------- | --------------------------- |
| localFile     | 本地文件描述            | `LocalFile`                 |
| uploadPath    | OSS 对象前缀 / 业务目录 | `string`                    |
| authorization | STS 凭证                | `OssAuthorization`          |
| onProgress    | 上传进度 0 ～ 1         | `(percent: number) => void` |
| partSize      | 分片大小（字节）        | `number`                    |
| parallel      | 并行分片数              | `number`                    |

返回 `Promise<CommonResult<FileItem>>`；成功时 `data.filePath` 为库内路径。
