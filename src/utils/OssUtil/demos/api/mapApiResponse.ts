import type { CommonResult } from '../../../../types'

type ApiPayload<T> = {
  code: string
  message: string
  data?: T
}

/** 将管理端 HTTP 原始响应（code 为 `1` 表示成功）转为 `CommonResult`。 */
export function mapApiResponse<T>(raw: ApiPayload<T>): CommonResult<T> {
  return {
    status: raw.code === '1' ? 'success' : 'error',
    code: raw.code,
    message: raw.message,
    data: raw.data
  }
}

export function isApiPayload(value: unknown): value is ApiPayload<unknown> {
  return (
    typeof value === 'object' &&
    value !== null &&
    'code' in value &&
    typeof (value as ApiPayload<unknown>).code === 'string' &&
    'message' in value
  )
}
