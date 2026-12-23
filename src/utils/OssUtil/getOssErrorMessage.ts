// 内库使用-start
import LocaleUtil from '../LocaleUtil'
// 内库使用-end

const locale = LocaleUtil.locale

/** 将 ali-oss / 网络异常转为面向用户的简短错误文案（含 CORS 提示）。 */
export default function getOssErrorMessage(err: unknown): string {
  if (err && typeof err === 'object') {
    const e = err as { message?: string; code?: string; name?: string }
    const msg = e.message ?? ''
    if (/CORS|Access-Control|XHR/i.test(msg) || e.code === 'RequestError') {
      return locale(
        '浏览器直传 OSS 失败：请在 OSS 控制台为 Bucket 配置 CORS（允许 PUT/POST/GET/HEAD 及来源站点）',
        'lyrixi_edc7a9b7deb82bd583874a4e30fa9572'
      ) as string
    }
    if (msg) {
      return msg
    }
  }
  return locale('OSS 直传失败', 'lyrixi_f637d50cd3ef60795c385be6cc8b5483') as string
}
