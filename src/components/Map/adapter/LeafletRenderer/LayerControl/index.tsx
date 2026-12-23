import React, {
  useEffect,
  useState,
  useContext,
  useImperativeHandle,
  forwardRef,
  useRef
} from 'react'
import MapContainerContext from '../MapContainer/MapContainerContext'

import type { MapLayerControlProps, MapLayerControlRef, MapLayerType } from '../../../types'

// 内库使用-start
import DOMUtil from './../../../../../utils/DOMUtil'
import Icon from '../../../../Icon'
import Icons from '../../../../../icons'
// 内库使用-end

// 图层切换控件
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
    const rootRef = useRef<HTMLDivElement>(null)
    const mapContainerContext = useContext(MapContainerContext)
    const [mapLayerType, setMapLayerType] = useState<MapLayerType | null>(null)

    useEffect(() => {
      if (!mapLayerType) {
        return
      }
      mapContainerContext?.setMapLayerType(mapLayerType)
      onChange?.(mapLayerType)
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [mapLayerType])

    function handleToggle() {
      const mapLayerType = mapContainerContext?.mapLayerType ?? 'roadmap'
      setMapLayerType(mapLayerType === 'roadmap' ? 'satellite' : 'roadmap')
    }

    useImperativeHandle(ref, () => {
      return {
        get element() {
          return rootRef.current
        }
      }
    })

    return (
      <div
        id={id}
        ref={rootRef}
        style={style}
        className={DOMUtil.classNames('lyrixi-map-layerControl', className)}
        onClick={handleToggle}
      >
        <Icon
          svg={mapLayerType === 'satellite' ? Icons.MapLayerSatellite : Icons.MapLayerRoadmap}
          size="s"
          className="lyrixi-map-layerControl-icon"
        />
      </div>
    )
  }
)

export default LayerControl
