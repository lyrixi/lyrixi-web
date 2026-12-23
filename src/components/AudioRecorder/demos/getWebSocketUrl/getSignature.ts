import signHmacSha1 from './signHmacSha1'
import config from './config'

export default async function getSignature(signStr: string): Promise<string> {
  return await signHmacSha1(config.secretKey, signStr)
}
