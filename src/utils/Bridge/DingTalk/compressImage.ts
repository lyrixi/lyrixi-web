// https://open.dingtalk.com/document/isvapp/jsapi-compress-image
// 压缩图片, file: { file: '', fileName: '', fileType: '' }
function compressImage(file: {
  file?: string
  fileName?: string
  fileType?: string
  [key: string]: unknown
}) {
  return new Promise<typeof file>((resolve) => {
    const run = (window.top ?? window).dd?.compressImage
    if (!run) {
      resolve(file)
      return
    }
    run({
      filePaths: [file.file],
      compressLevel: 2,
      onSuccess: (res: { filePaths?: string[] }) => {
        const { filePaths } = res
        file.file = filePaths?.[0] || file.file
        resolve(file)
      },
      onError: () => {
        resolve(file)
      }
    })
  })
}

export default compressImage
