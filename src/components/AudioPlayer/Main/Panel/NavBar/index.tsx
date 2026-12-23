import React from 'react'

// 内库使用-start
import LocaleUtil from './../../../../../utils/LocaleUtil'
import Icons from './../../../../../icons'
import DOMUtil from './../../../../../utils/DOMUtil'
import Button from './../../../../Button'
import type { IconRef } from './../../../../Icon'
import Message from './../../../../Message'
import NavBar from './../../../../NavBar'
import ToolBar from './../../../../ToolBar'
// 内库使用-end

type NavBarProps = {
  // Value & Display Value
  title?: string
  // Status
  disabled?: boolean
  // Events
  onClose?: () => void
  onDelete?: () => void
  onRenameClick?: () => void
}

export default function NavBarComponent({
  // Value & Display Value
  title,
  // Status
  disabled = false,
  // Events
  onClose,
  onDelete,
  onRenameClick
}: NavBarProps) {
  const locale = LocaleUtil.locale

  const moreActionList: { id: string; name: string }[] = []
  if (onRenameClick) {
    moreActionList.push({
      id: 'rename',
      name: locale('重命名文件', 'lyrixi_6cfbf05d3749fdcd56f8c44638d9e844') as string
    })
  }
  if (onDelete) {
    moreActionList.push({
      id: 'delete',
      name: locale('删除', 'lyrixi_2f4aaddde33c9b93c36fd2503f3d122b') as string
    })
  }

  const handleDelete = () => {
    void Message.open({
      title: locale('删除这段录音？', 'lyrixi_d065156800916f0e25e9839d77d7d508'),
      content: locale('删除后无法恢复', 'lyrixi_36728aef7b8567d4c5370047c7be2a8c'),
      buttonsDirection: 'horizontal',
      buttons: [
        {
          name: locale('删除', 'lyrixi_2f4aaddde33c9b93c36fd2503f3d122b') as string,
          color: 'danger',
          onClick: () => {
            onDelete?.()
            return true
          }
        },
        {
          name: locale('取消', 'lyrixi_625fb26b4b3340f7872b411f401e754c') as string,
          onClick: () => true
        }
      ]
    })
  }

  const _moreButtonRender = () => (
    <NavBar.Button className={DOMUtil.classNames(disabled ? 'lyrixi-disabled' : '')}>
      <ToolBar.List
        right={12}
        divider={null}
        placeholder="List"
        comboRender={({ comboRef, onClick }) => (
          <Button.Icon
            ref={comboRef as React.RefObject<IconRef>}
            svg={Icons.ThreeDots}
            size={20}
            onClick={onClick}
          />
        )}
        onChange={(item) => {
          if (item === null || Array.isArray(item)) {
            return
          }
          if (item.id === 'rename') {
            onRenameClick?.()
            return
          }
          if (item.id === 'delete') {
            handleDelete()
            return
          }
        }}
        list={moreActionList}
        formatViewItem={(item) => ({
          name: item.name,
          id: item.id,
          style:
            item.id === 'delete'
              ? {
                  color: 'red'
                }
              : undefined
        })}
      />
    </NavBar.Button>
  )

  return (
    <NavBar
      title={title || locale('播放', 'lyrixi_b85270cd3c06d8eb635eadcffbb10119')}
      onBack={onClose}
      rightRender={moreActionList.length > 0 ? _moreButtonRender : undefined}
    />
  )
}
