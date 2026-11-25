import React, { forwardRef, useImperativeHandle, useRef } from 'react'

import LeafletLayerControl from './../../adapter/LeafletRenderer/LayerControl'

import type { MapLayerControlProps, MapLayerControlRef } from '../../types'

// 图层控件: 仅定义标准化 API, 功能实现透传到 adapter/LeafletRenderer/LayerControl
const LayerControl = forwardRef<MapLayerControlRef, MapLayerControlProps>(
  (
    {
      // Value & Display Value
      id,
      // Style
      style,
      className,
      // Events
      onChange
    },
    ref
  ) => {
    const rendererRef = useRef<MapLayerControlRef | null>(null)

    useImperativeHandle(ref, () => ({
      get element() {
        return rendererRef.current?.element ?? null
      }
    }))

    return (
      <LeafletLayerControl
        ref={rendererRef}
        // Value & Display Value
        id={id}
        // Style
        style={style}
        className={className}
        // Events
        onChange={onChange}
      />
    )
  }
)

export default LayerControl
