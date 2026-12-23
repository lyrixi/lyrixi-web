import audioPlayerInstance from './AudioPlayerInstance'
import { audioPlayerOpenHistoryParam } from './constants'
import destroy from './destroy'

// 内库使用-start
import HistoryUtil from '../../../utils/HistoryUtil'
// 内库使用-end

export default function close(): void {
  if (!audioPlayerInstance.root || !audioPlayerInstance.rootElement) {
    return
  }

  // 有历史回退功能时，执行历史回退，onBack里会销毁播放器
  if (window.location.href.indexOf(audioPlayerOpenHistoryParam) !== -1) {
    HistoryUtil.back()
    return
  }
  // 没有历史回退功能时，销毁播放器
  else {
    destroy()
  }
  audioPlayerInstance.onClose?.()
}
