import React from 'react'

import Item from './../Item'

import type { FileItem } from '../../../types/File.types'
import type { AudioListProps } from './../types'

// 内库使用-start
import Media from './../../Media'
// 内库使用-end

/* 测试使用-start
import { Media } from 'lyrixi-web'
测试使用-end */

const List = ({
  // Value & Display Value
  list,

  // Status
  allowClear,
  reUpload,

  // Style
  itemStyle,
  itemClassName,

  // Elements
  uploadingRender,

  // Events
  onChange,
  onReUpload,
  onPreview
}: AudioListProps) => {
  function handleDelete(_item: FileItem, { index }: { index: number }) {
    const newList = (list ?? []).filter((_, audioIndex) => audioIndex !== index)
    onChange?.(newList, { action: 'delete' })
  }

  return (
    <>
      {list &&
        list.length > 0 &&
        list.map((item, index) => {
          const canClear = typeof onChange === 'function' && Media.isAllowClear(allowClear, item)

          return (
            <Item
              key={index}
              item={item}
              index={index}
              reUpload={reUpload}
              style={itemStyle}
              className={itemClassName}
              uploadingRender={uploadingRender}
              onDelete={canClear ? handleDelete : null}
              onReUpload={onReUpload}
              onPreview={onPreview}
            />
          )
        })}
    </>
  )
}

export default List
