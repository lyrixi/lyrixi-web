import React from 'react'

import type { ToolBarListBarProps } from './ToolBar.List.Bar.types'

// 内库使用-start
import List from './../../List'
// 内库使用-end

/* 测试使用-start
import { List } from 'lyrixi-web'
测试使用-end */

function ListBar({ value, list, formatViewItem, divider, onChange }: ToolBarListBarProps) {
  return (
    <List
      value={value}
      list={list}
      formatViewItem={formatViewItem}
      divider={divider}
      checkable
      checkboxPlacement="right"
      checkboxVariant="text"
      onChange={onChange}
    />
  )
}
export default ListBar
