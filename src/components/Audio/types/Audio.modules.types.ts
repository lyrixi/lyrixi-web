import Audio from '../Audio'
import List from '../List'
import Button from '../Choose/Button'
import Uploading from '../Uploading'
import validateListStatus from '../utils/validateListStatus'

export type AudioComponents = typeof Audio & {
  validateListStatus: typeof validateListStatus
  List: typeof List
  Button: typeof Button
  Uploading: typeof Uploading
}
