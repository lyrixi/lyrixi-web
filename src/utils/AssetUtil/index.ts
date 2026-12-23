import getFileExtension from './getFileExtension'
import getFileExtensionByMimeType from './getFileExtensionByMimeType'
import getFileDisplayName from './getFileDisplayName'
import getFileType from './getFileType'
import loadRemoteJs from './loadRemoteJs'
import loadRemoteJson from './loadRemoteJson'
import loadImage from './loadImage'
import accessImage from './accessImage'

const AssetUtil = {
  getFileExtension,
  getFileExtensionByMimeType,
  getFileDisplayName,
  getFileType,
  loadRemoteJs,
  loadRemoteJson,
  loadImage,
  accessImage
}

export default AssetUtil

export * from './types'
