import audioRecorderInstance from './AudioRecorderInstance'
import { audioRecorderOpenHistoryParam } from './constants'
import destroy from './destroy'

// 内库使用-start
import HistoryUtil from '../../../utils/HistoryUtil'
// 内库使用-end

// 关闭当前 AudioRecorder.open 实例（全局仅允许一个）
export default function close(): void {
  if (!audioRecorderInstance.root || !audioRecorderInstance.rootElement) {
    return
  }

  // 有历史回退功能时，执行历史回退，onBack里会销毁播放器
  if (window.location.href.indexOf(audioRecorderOpenHistoryParam) !== -1) {
    HistoryUtil.back({ destroy: true })
    return
  }
  // 没有历史回退功能时，销毁播放器
  else {
    destroy()
  }
  // 调用外部onClose回调
  audioRecorderInstance.onClose?.()
}
