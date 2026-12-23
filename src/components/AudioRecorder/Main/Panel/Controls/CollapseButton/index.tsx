import React from 'react'

// 内库使用-start
import Icons from './../../../../../../icons'
import Icon from './../../../../../Icon'
// 内库使用-end

export default function CollapseButton({ onCollapse }: { onCollapse?: () => void }) {
  return (
    <Icon
      svg={Icons.AudioMinimize}
      variant="filled"
      color="default"
      size="56px"
      radius="50%"
      style={{ padding: 16, color: 'var(--lyrixi-color-secondary)' }}
      onClick={onCollapse}
    />
  )
}
