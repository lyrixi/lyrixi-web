import React, { useEffect, useState } from 'react'

// 内库使用-start
import LocaleUtil from './../../../../../utils/LocaleUtil'
import Input from './../../../../Input'
import Message from './../../../../Message'
import Toast from './../../../../Toast'
// 内库使用-end

type RenameModalProps = {
  // Value & Display Value
  title?: string
  // Status
  open?: boolean
  // Events
  onClose?: () => void
  onConfirm?: (newTitle: string) => void
}

export default function RenameModal({
  // Value & Display Value
  title,
  // Status
  open = false,
  // Events
  onClose,
  onConfirm
}: RenameModalProps) {
  const locale = LocaleUtil.locale
  const [value, setValue] = useState(title || '')

  useEffect(() => {
    if (open) {
      setValue(title || '')
    }
  }, [open, title])

  const handleConfirm = () => {
    const trimmed = value.trim()
    if (!trimmed) {
      Toast.open({
        content: locale('请输入文件名', 'lyrixi_aa2a894dbfa77569f1fddc97f85b6ffa') as string
      })
      return false
    }
    onConfirm?.(trimmed)
    return true
  }

  return (
    <Message.Modal
      open={open}
      onClose={onClose}
      title={locale('重命名文件', 'lyrixi_6cfbf05d3749fdcd56f8c44638d9e844')}
      contentClassName="lyrixi-audioplayer-panel-renamemodal"
      content={
        <Input.Text
          className="lyrixi-audioplayer-panel-renamemodal-input"
          value={value}
          placeholder={locale('请输入文件名', 'lyrixi_aa2a894dbfa77569f1fddc97f85b6ffa') as string}
          autoFocus={open}
          onChange={setValue}
        />
      }
      buttonsDirection="horizontal"
      buttons={[
        {
          name: locale('取消', 'lyrixi_625fb26b4b3340f7872b411f401e754c') as string,
          onClick: () => true
        },
        {
          name: locale('确定', 'lyrixi_38cf16f2204ffab8a6e0187070558721') as string,
          color: 'primary',
          onClick: handleConfirm
        }
      ]}
    />
  )
}
