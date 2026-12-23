import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'

import type { ImageAnnotationItem, ImageAnnotationProps, ImageAnnotationRef } from './types'
import type { ImageLoadOptions, ImageSize } from './Image/Image.types'
import EditingItem from './EditingItem'
import updateListByChangedItem from './utils/updateListByChangedItem'
import polygonToSvgPoints from './utils/svgUtils/polygonToSvgPoints'
import PolygonTool from './PolygonTool'
import RectTool from './RectTool'

// 内库使用-start
import DOMUtil from './../../utils/DOMUtil'
import MathUtil from './../../utils/MathUtil'
import Image from './Image'
// 内库使用-end

/* 测试使用-start
import { DOMUtil, ImageAnnotation } from 'lyrixi-web'
测试使用-end */

const ImageAnnotation = forwardRef<ImageAnnotationRef, ImageAnnotationProps>(
  (
    {
      // Value & Display Value
      id,
      src,
      list = [],
      borderColor,
      // Status
      editable,
      // Style
      style,
      className,
      // Events
      onChange
    },
    ref
  ) => {
    const rootRef = useRef<HTMLDivElement>(null)
    const svgRef = useRef<SVGSVGElement>(null)
    const listRef = useRef(list)
    const onChangeRef = useRef(onChange)
    // 图片的显示大小和原始大小
    const [displaySize, setDisplaySize] = useState<ImageSize | null>(null)
    const [naturalSize, setNaturalSize] = useState<ImageSize | null>(null)
    const [editingItem, setEditingItem] = useState<ImageAnnotationItem | null>(null)
    const editingItemRef = useRef(editingItem)

    listRef.current = list
    onChangeRef.current = onChange
    editingItemRef.current = editingItem

    const handleChange = (changedItem: ImageAnnotationItem | null) => {
      if (!changedItem) {
        return
      }

      let updateResult = updateListByChangedItem(changedItem, listRef.current)
      setEditingItem(null)
      if (!updateResult) {
        return
      }

      onChangeRef.current?.(updateResult.list, {
        currentItem: updateResult.currentItem,
        action: 'update'
      })
    }

    const handleEditingBlur = () => {
      const item = editingItemRef.current
      if (!item) {
        return
      }
      handleChange(item)
    }

    // 删除 item, 默认删除当前正在编辑的 item
    const handleDelete = (deleteId?: string): boolean => {
      const deleteItem = deleteId
        ? listRef.current.find((item) => item.id === deleteId) ??
          (editingItem?.id === deleteId ? editingItem : null)
        : editingItem

      if (!deleteItem) {
        return false
      }

      if (deleteItem.id) {
        const newList = listRef.current.filter((item) => item.id !== deleteItem.id)
        onChangeRef.current?.(newList, { currentItem: deleteItem, action: 'delete' })
      }

      if (!deleteId || editingItem?.id === deleteItem.id) {
        setEditingItem(null)
      }

      return true
    }

    // 图片更新后，需要重置显示大小和原始大小
    useEffect(() => {
      setDisplaySize(null)
      setNaturalSize(null)
    }, [src])

    useEffect(() => {
      if (!displaySize || !naturalSize || !editable) {
        return
      }

      const toolParams = {
        svgRef,
        onBeforeAdd: () => {
          if (editingItemRef.current) {
            handleChange(editingItemRef.current)
          }
          return !editingItemRef.current
        },
        onAdd: (polygon: ImageAnnotationItem['polygon']) => {
          setEditingItem({
            id: `new-${MathUtil.randomUUID()}`,
            type: editable,
            polygon
          })
        },
        onBlur: handleEditingBlur
      }

      const tool = editable === 'rect' ? new RectTool(toolParams) : new PolygonTool(toolParams)
      tool.attach()

      return () => {
        tool.detach()
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [editable, displaySize, naturalSize])

    // 图片加载后，更新显示大小和原始大小
    const handleLoad = (options: ImageLoadOptions) => {
      setDisplaySize(options.displaySize)
      setNaturalSize(options.naturalSize)
    }

    useImperativeHandle(
      ref,
      () => {
        return {
          get element() {
            return rootRef.current
          },
          delete: handleDelete
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
      },
      [editingItem]
    )

    // 渲染列表
    const renderList = () => {
      if (!displaySize || !naturalSize) {
        return null
      }

      return list.map((item, index) => {
        const isRect = item.type === 'rect'
        const minPoints = isRect ? 4 : 3
        if (item.polygon.length < minPoints || (isRect && item.polygon.length !== 4)) {
          return null
        }

        // 如果当前正在编辑该 item，则不渲染
        if (editingItem && item.id && editingItem.id && item.id === editingItem.id) {
          return null
        }

        return (
          <polygon
            key={`${item.id ?? 'polygon'}-${index}`}
            points={polygonToSvgPoints(item.polygon)}
            id={item.id}
            className={DOMUtil.classNames('lyrixi-imageannotation-svg-polygon', item.className)}
            style={item.style}
            onClick={(e) => {
              e.stopPropagation()
              // 编辑状态下，如果当前正在编辑的 item 不是当前 item，则先提交编辑，再编辑当前 item
              if (editingItem?.id && editingItem?.id !== item.id) {
                handleChange(editingItem)
                return
              }
              setEditingItem(item)
            }}
          />
        )
      })
    }

    const svgClassName = DOMUtil.classNames(
      'lyrixi-imageannotation-svg',
      editable ? 'lyrixi-imageannotation-svg-editable' : ''
    )

    return (
      <Image
        ref={rootRef}
        id={id}
        style={
          borderColor
            ? ({ ...style, '--lyrixi-imageannotation-stroke': borderColor } as React.CSSProperties)
            : style
        }
        // 可编辑时由组件接管触摸/指针手势，避免页面滚动、缩放手势抢占
        className={DOMUtil.classNames(editable ? 'lyrixi-imageannotation-editable' : '', className)}
        src={src}
        onLoad={handleLoad}
      >
        {displaySize ? (
          <svg
            ref={svgRef}
            className={svgClassName}
            width={displaySize.width}
            height={displaySize.height}
            viewBox={`0 0 ${naturalSize?.width ?? 0} ${naturalSize?.height ?? 0}`}
            preserveAspectRatio="none"
          >
            {renderList()}
            {editingItem ? (
              <EditingItem
                type={editable}
                item={editingItem}
                onPolygonChange={(polygon) => {
                  setEditingItem((prev) => (prev ? { ...prev, polygon } : prev))
                }}
              />
            ) : null}
          </svg>
        ) : null}
      </Image>
    )
  }
)

export default ImageAnnotation
