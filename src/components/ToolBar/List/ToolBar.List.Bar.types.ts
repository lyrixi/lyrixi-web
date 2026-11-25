import type { ToolBarItem } from '../types/ToolBar.common.types'

// 内库使用-start
import type { ListProps, ListViewItem } from '../../List'
// 内库使用-end

export interface ToolBarListBarProps {
  value?: ToolBarItem | ToolBarItem[] | null
  list: ToolBarItem[]
  formatViewItem?: (item: ToolBarItem, options: { index: number }) => ListViewItem
  divider?: ListProps['divider']
  onChange?: (
    value: ToolBarItem | ToolBarItem[] | null,
    options?: { action?: string; currentItem: ToolBarItem }
  ) => void
}
