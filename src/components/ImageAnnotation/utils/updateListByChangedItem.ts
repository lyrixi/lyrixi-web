import type { ImageAnnotationItem } from '../types'
import isSamePolygon from './isSamePolygon'

/**
 * 更新列表中的 changedItem
 * @param changedItem 要更新的 changedItem
 * @param list 列表
 * @returns 更新后的列表和当前 changedItem
 */

const updateListByChangedItem = (
  changedItem: ImageAnnotationItem | null,
  list: ImageAnnotationItem[]
) => {
  if (!changedItem?.id) {
    return
  }

  const listItem = list.find((item) => item.id === changedItem.id)
  if (listItem && isSamePolygon(changedItem.polygon, listItem.polygon)) {
    return null
  }
  let newItem = changedItem
  let newList = list
  // 已有 item，更新
  if (listItem) {
    newItem = { ...listItem, ...changedItem }
    newList = list.map((item) => (item.id === newItem.id ? newItem : item))
  }
  // 没有 item，新增
  else {
    newList = [...list, newItem]
  }
  return {
    list: newList,
    currentItem: newItem
  }
}

export default updateListByChangedItem
