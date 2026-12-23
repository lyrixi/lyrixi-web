import { Request } from 'lyrixi-web'

import { isApiPayload, mapApiResponse } from './mapApiResponse'

import type { CommonResult } from '../../../../types'

async function postMultipart<T>(path: string, form: FormData): Promise<CommonResult<T>> {
  try {
    const raw = await Request.post(path, form)
    return mapApiResponse<T>(raw as { code: string; message: string; data?: T })
  } catch (err) {
    const resp = err as { data?: unknown }
    if (resp?.data && isApiPayload(resp.data)) {
      return mapApiResponse<T>(resp.data as { code: string; message: string; data?: T })
    }
    throw err
  }
}

export default postMultipart
