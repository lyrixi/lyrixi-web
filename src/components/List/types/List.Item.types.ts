import type { ReactNode } from 'react'

import type { ListItemOnChange, ListViewItem } from './List.types'

export interface ListItemProps {
  // Value & Display Value
  /** DOM id，由 ListViewItem.id 转成字符串后传入 */
  id?: string
  _raw?: ListViewItem['_raw']
  checked?: boolean
  // Status
  disabled?: ListViewItem['disabled']
  checkable?: boolean
  // Style
  style?: ListViewItem['style']
  className?: ListViewItem['className']
  layout?: string
  /** meta 区交叉轴对齐；`start` 时图标/图片/头像与标题顶对齐 */
  align?: ListViewItem['align']
  /** 项后分隔；传入（含 `null`）时关闭默认底边线，为真值时在项后渲染该节点 */
  divider?: ReactNode | null
  titleStyle?: ListViewItem['titleStyle']
  descriptionStyle?: ListViewItem['descriptionStyle']
  // Elements
  leftRender?: ListViewItem['leftRender']
  rightRender?: ListViewItem['rightRender']
  iconUrl?: ListViewItem['iconUrl']
  iconSvg?: ListViewItem['iconSvg']
  iconRender?: ListViewItem['iconRender']
  imageUrl?: ListViewItem['imageUrl']
  imageSvg?: ListViewItem['imageSvg']
  imageRender?: ListViewItem['imageRender']
  imageFit?: ListViewItem['imageFit']
  avatarUrl?: ListViewItem['avatarUrl']
  avatarSvg?: ListViewItem['avatarSvg']
  avatarRender?: ListViewItem['avatarRender']
  avatarFit?: ListViewItem['avatarFit']
  title?: ListViewItem['title']
  description?: ListViewItem['description']
  note?: ListViewItem['note']
  content?: ListViewItem['content']
  actionRender?: ListViewItem['actionRender']
  arrowVisible?: ListViewItem['arrowVisible']
  checkboxVariant?: string
  checkboxPlacement?: string
  // Events
  onChange?: ListItemOnChange
}
