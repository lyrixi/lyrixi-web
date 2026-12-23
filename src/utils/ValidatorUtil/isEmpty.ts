import _isEmpty from 'lodash/isEmpty'

function isEmpty(value: unknown): boolean {
  if (typeof value === 'number' || typeof value === 'boolean') {
    return false
  }
  if (value instanceof Date) {
    return isNaN(value.getTime())
  }
  // File / Blob 无自有可枚举 key，lodash 会误判为空；以 size 为准
  if (typeof Blob !== 'undefined' && value instanceof Blob) {
    return value.size === 0
  }
  return _isEmpty(value)
}

export default isEmpty
