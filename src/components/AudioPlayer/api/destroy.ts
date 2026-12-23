import audioPlayerInstance from './AudioPlayerInstance'

// 销毁关闭播放器
export default function destroy() {
  if (!audioPlayerInstance.root || !audioPlayerInstance.rootElement) {
    return
  }

  audioPlayerInstance.root?.unmount()
  audioPlayerInstance.root = null
  audioPlayerInstance.rootElement?.remove()
  audioPlayerInstance.rootElement = null
  audioPlayerInstance.onClose = null
}
