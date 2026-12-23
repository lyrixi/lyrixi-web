import audioRecorderInstance from './AudioRecorderInstance'

export default function destroy() {
  if (!audioRecorderInstance.root || !audioRecorderInstance.rootElement) {
    return
  }

  audioRecorderInstance.root?.unmount()
  audioRecorderInstance.root = null
  audioRecorderInstance.rootElement?.remove()
  audioRecorderInstance.rootElement = null
  audioRecorderInstance.mainRef = null
  audioRecorderInstance.onClose = null
}
