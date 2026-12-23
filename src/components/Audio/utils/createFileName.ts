// 内库使用-start
import DateUtil from '../../../utils/DateUtil'
// 内库使用-end

function createFileName(timestamp: number = Date.now()): string {
  const date = DateUtil.toDate(timestamp)
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    return ''
  }
  return DateUtil.format(date, 'YYYY-MM-DD HH:mm')
}

export default createFileName
