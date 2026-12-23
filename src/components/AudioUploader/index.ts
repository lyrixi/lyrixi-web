import _AudioUploader from './AudioUploader'

import type { AudioUploaderComponents } from './types/AudioUploader.modules.types'

// 内库使用-start
import MediaUploader from './../MediaUploader'
// 内库使用-end

const AudioUploader = _AudioUploader as AudioUploaderComponents

AudioUploader.uploadList = MediaUploader.uploadList

export default AudioUploader

export * from './types'
