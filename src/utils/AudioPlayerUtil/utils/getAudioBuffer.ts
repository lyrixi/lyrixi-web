import getAudioContext from './getAudioContext'
import getAudioArrayBuffer from './getAudioArrayBuffer'

// 获取音频缓冲区，用于计算音量、获取音频时长等
async function getAudioBuffer(source: string): Promise<AudioBuffer | null> {
  let audioBuffer: AudioBuffer | null = null
  const AudioContextor = getAudioContext()
  if (AudioContextor) {
    let audioContext: AudioContext | null = null
    try {
      const arrayBuffer = await getAudioArrayBuffer(source)
      if (!arrayBuffer) {
        return null
      }
      audioContext = new AudioContextor()
      audioBuffer = await audioContext.decodeAudioData(arrayBuffer.slice(0))
    } catch {
      console.error('decodeAudioData failed')
    } finally {
      if (audioContext) {
        void audioContext.close()
      }
    }
  }
  return audioBuffer
}

export default getAudioBuffer
