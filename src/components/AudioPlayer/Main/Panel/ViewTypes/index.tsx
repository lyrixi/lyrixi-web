import React from 'react'

import type { TabBarItem } from './../../../../TabBar'

// 内库使用-start
import DOMUtil from './../../../../../utils/DOMUtil'
import LocaleUtil from './../../../../../utils/LocaleUtil'
import TabBar from './../../../../TabBar'
// 内库使用-end

/* 测试使用-start
import { LocaleUtil, TabBar, type TabBarItem } from 'lyrixi-web'
测试使用-end */

export type AudioPlayerViewType = 'track' | 'transcript'

type ViewTypesProps = {
  // Value & Display Value
  value: AudioPlayerViewType
  // Status
  disabled?: boolean
  // Events
  onViewTypeChange?: (viewType: AudioPlayerViewType) => void
}

export default function ViewTypes({
  // Value & Display Value
  value,
  // Status
  disabled = false,
  // Events
  onViewTypeChange
}: ViewTypesProps) {
  const locale = LocaleUtil.locale

  const list: TabBarItem[] = [
    {
      id: 'track',
      name: locale('音频', 'lyrixi_726dd5df4319e9e158e2ca3c22177b6c')
    },
    {
      id: 'transcript',
      name: locale('文本', 'lyrixi_97d07614380da93d257f9fbf81aa56fb')
    }
  ]

  const selected = list.find((item) => item.id === value) ?? list[0]

  return (
    <div
      className={DOMUtil.classNames(
        'lyrixi-audioplayer-panel-viewtypes',
        disabled ? 'lyrixi-disabled' : ''
      )}
    >
      <TabBar.Slide
        disabled={disabled}
        list={list}
        value={selected}
        size="s"
        radius="18px"
        style={{ color: 'var(--lyrixi-color-default)', height: '26px', fontSize: '12px' }}
        itemStyle={{ width: '50px' }}
        checkedStyle={{ backgroundColor: '#e7e8e8', fontWeight: 'normal' }}
        onChange={(item) => {
          if (item.id === 'track' || item.id === 'transcript') {
            onViewTypeChange?.(item.id)
          }
        }}
      />
    </div>
  )
}
