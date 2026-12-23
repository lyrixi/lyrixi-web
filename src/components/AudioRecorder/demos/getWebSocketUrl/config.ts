/** Demo only：密钥勿用于生产；签名由 getSignature 模拟后台完成。请填入本地密钥，勿提交真实值。 */
const config = {
  appId: 'YOUR_TENCENT_APP_ID',
  secretId: 'YOUR_TENCENT_SECRET_ID',
  secretKey: 'YOUR_TENCENT_SECRET_KEY',
  // 实时语音识别 2.0 示例引擎（含说话人分离）
  engineModelType: '16k_zh_en_speaker',
  // 1 = pcm；与 AudioWorkletRecorder 输出的 16k Int16 PCM 对齐
  voiceFormat: 1,
  // 腾讯云实时语音识别 2.0 鉴权地址
  host: 'asr.cloud.tencent.com'
}

export default config
