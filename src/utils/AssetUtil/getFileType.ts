import supportTypes from '../../components/Attach/utils/supportTypes'

import type { FileType } from '../../types/File.types'

const archiveExtensions = ['zip', 'rar', '7z', 'tar', 'gz', 'gzip'] as const

function getFileTypeByName(fileName?: string): FileType | undefined {
  if (!fileName) {
    return undefined
  }
  const categories: FileType[] = ['image', 'video', 'audio', 'pdf', 'word', 'excel', 'ppt', 'text']
  for (const category of categories) {
    if (supportTypes(fileName, [category])) {
      return category
    }
  }
  const parts = fileName.split('?')[0].split('.')
  const fileExtension = (parts[parts.length - 1] ?? '').toLowerCase()
  if (archiveExtensions.includes(fileExtension as (typeof archiveExtensions)[number])) {
    return 'archive'
  }
  return undefined
}

// H5 选文件：由 File MIME（及可选文件名）映射为 Bridge `FileType`
function getFileType(mimeType?: string, fileName?: string): FileType {
  const mime = mimeType?.toLowerCase() ?? ''

  if (mime.startsWith('image/')) {
    return 'image'
  }
  if (mime.startsWith('video/')) {
    return 'video'
  }
  if (mime.startsWith('audio/')) {
    return 'audio'
  }
  if (mime === 'application/pdf') {
    return 'pdf'
  }
  if (mime === 'application/msword' || mime.includes('wordprocessingml')) {
    return 'word'
  }
  if (mime === 'application/vnd.ms-excel' || mime.includes('spreadsheetml')) {
    return 'excel'
  }
  if (mime === 'application/vnd.ms-powerpoint' || mime.includes('presentationml')) {
    return 'ppt'
  }
  if (mime.startsWith('text/') || mime === 'application/json' || mime === 'application/xml') {
    return 'text'
  }
  if (
    mime === 'application/zip' ||
    mime === 'application/x-zip-compressed' ||
    mime === 'application/x-rar-compressed' ||
    mime === 'application/vnd.rar' ||
    mime === 'application/x-7z-compressed' ||
    mime === 'application/x-tar' ||
    mime === 'application/gzip' ||
    mime === 'application/x-gzip'
  ) {
    return 'archive'
  }

  const fromName = getFileTypeByName(fileName)
  if (fromName) {
    return fromName
  }

  return 'archive'
}

export default getFileType
