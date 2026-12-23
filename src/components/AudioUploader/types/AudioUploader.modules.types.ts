import _AudioUploader from '../AudioUploader'

// 内库使用-start
import MediaUploader from '../../MediaUploader'
// 内库使用-end

export type AudioUploaderComponents = typeof _AudioUploader & {
  uploadList: typeof MediaUploader.uploadList
}
