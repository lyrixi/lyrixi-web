import type { ReactNode } from 'react'

import type { ToolBarDropdownProps } from './ToolBar.Dropdown.types'
import type { ToolBarItem } from './ToolBar.common.types'

// 内库使用-start
import type { ListProps, ListViewItem } from '../../List'
// 内库使用-end

export interface ToolBarListProps extends Omit<ToolBarDropdownProps, 'children' | 'modalRender'> {
  // Value & Display Value
  id?: string

  value?: ToolBarItem | ToolBarItem[] | null
  placeholder?: string
  list: ToolBarItem[]
  formatViewItem?: (item: ToolBarItem, options: { index: number }) => ListViewItem
  // Elements
  children?: ReactNode
  divider?: ListProps['divider']
  // Events
  onChange?: (value: ToolBarItem | ToolBarItem[] | null) => void
}
