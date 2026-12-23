import type Main from '../Main'
import type open from '../api/open'
import type close from '../api/close'

export type AudioPlayerComponents = {
  Main: typeof Main
  open: typeof open
  close: typeof close
}
