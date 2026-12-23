import config from './config'
import getSignature from './getSignature'
import createGuid from './createGuid'
import getServerTime from './getServerTime'

/**
 * 模拟后台获取腾讯云实时语音识别 2.0 WebSocket 地址，正式开发请换成后台接口
 */
async function getWebSocketUrl(): Promise<string | null> {
  const { appId, secretId, engineModelType, voiceFormat } = config
  if (!appId || !secretId) {
    return null
  }

  const now = Date.now()
  const serverTime = await getServerTime()
  const params: Record<string, string | number> = {
    secretid: secretId,
    engine_model_type: engineModelType || '16k_zh',
    timestamp: serverTime,
    expired: Math.round(now / 1000) + 24 * 60 * 60,
    nonce: Math.round(now / 100000),
    voice_id: createGuid(),
    voice_format: voiceFormat ?? 1,
    // 实时语音识别 2.0 固定参数
    result_mod: 1,
    speaker_diarization: 0
  }

  // 构建待签字符串
  const keys = Object.keys(params).sort()
  const query = keys.map((key) => `${key}=${params[key]}`).join('&')
  const signStr = `${config.host}/asr/v2/${appId}?${query}`

  // 模拟后台用 SecretKey 签名；正式改为 await fetch(...) 拿 signature
  const signature = await getSignature(signStr)

  return `wss://${signStr}&signature=${encodeURIComponent(signature)}`
}

export default getWebSocketUrl
