import getAudioBuffer from './getAudioBuffer'

// 内部使用-start
import LocaleUtil from '../../LocaleUtil'
import Toast from '../../../components/Toast'
// 内部使用-end

import type { LoadAudioResult } from '../types/AudioPlayerUtil.types'

function loadSrc(audio: HTMLAudioElement, source: string): Promise<LoadAudioResult> {
  return new Promise((resolve) => {
    // 加载完成
    const handleLoadedMetadata = async (): Promise<void> => {
      let audioBuffer: AudioBuffer | null = await getAudioBuffer(source)
      let duration: number | undefined = undefined
      if (audioBuffer?.duration) {
        duration = audioBuffer.duration * 1000
      } else if (typeof audio.duration === 'number' && audio.duration > 0) {
        duration = audio.duration * 1000
      }

      resolve({
        status: 'success',
        data: {
          source: source,
          audio: audio,
          // 音频缓冲区, 跨域无法获取时为null
          audioBuffer: audioBuffer,
          duration: duration
        }
      })
    }

    // 加载失败
    const handleError = (): void => {
      resolve({
        status: 'error',
        message: LocaleUtil.locale(
          '音频加载失败',
          'lyrixi_bfd159abbfff5b966e7adb8d1570507c'
        ) as string
      })
    }

    audio.addEventListener('loadedmetadata', handleLoadedMetadata, { once: true })
    audio.addEventListener('error', handleError, { once: true })
    audio.src = source
  })
}

// 加载音频源
async function loadAudio(
  source: string,
  { volume, rate }: { volume: number; rate: number }
): Promise<LoadAudioResult> {
  if (typeof Audio === 'undefined') {
    let message = LocaleUtil.locale(
      '当前环境不支持音频播放',
      'lyrixi_6429b354da1cb7a0bd8a1061b8f0454d'
    ) as string
    Toast.open({
      content: message
    })
    return {
      status: 'error',
      code: 'MEDIA_ERR_SRC_NOT_SUPPORTED',
      message: message
    }
  }

  const audio = new Audio()
  audio.preload = 'auto'
  audio.volume = volume
  audio.playbackRate = rate

  let result = await loadSrc(audio, source)
  if (result.status === 'error') {
    Toast.open({
      content: result.message
    })
  }

  return result
}

export default loadAudio
