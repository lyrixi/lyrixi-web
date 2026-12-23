import Main from '../Main'
import open from '../api/open'
import close from '../api/close'

export type AudioRecorderComponents = {
  Main: typeof Main
  open: typeof open
  close: typeof close
}
