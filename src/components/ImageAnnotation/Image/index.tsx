import React, { forwardRef, useEffect, useRef, useState } from 'react'
import type { SyntheticEvent } from 'react'

import type { ImageLoadOptions, ImageProps } from './Image.types'

// 内库使用-start
import DOMUtil from './../../../utils/DOMUtil'
import LocaleUtil from './../../../utils/LocaleUtil'
import Icon from './../../Icon'
import Icons from './../../../icons'
import Loading from './../../Loading'
import getDisplaySize from './getDisplaySize'
// 内库使用-end

/* 测试使用-start
import { DOMUtil, LocaleUtil, Icon, Icons, Loading } from 'lyrixi-web'
import getDisplaySize from './getDisplaySize'
测试使用-end */

const locale = LocaleUtil.locale

const Image = forwardRef<HTMLDivElement, ImageProps>(
  (
    {
      // Value & Display Value
      id,
      src,
      // Style
      style,
      className,
      // Elements
      children,
      // Events
      onLoad
    },
    ref
  ) => {
    const rootRef = useRef<HTMLDivElement | null>(null)
    const [loadingVisible, setLoadingVisible] = useState(true)
    const [errorVisible, setErrorVisible] = useState(false)
    const [displaySize, setDisplaySize] = useState<ImageLoadOptions['displaySize'] | null>(null)

    const setRootRef = (element: HTMLDivElement | null) => {
      rootRef.current = element
      if (typeof ref === 'function') {
        ref(element)
      } else if (ref) {
        ref.current = element
      }
    }

    useEffect(() => {
      if (!src) {
        setLoadingVisible(false)
        setErrorVisible(false)
        setDisplaySize(null)
        return
      }

      setLoadingVisible(true)
      setErrorVisible(false)
      setDisplaySize(null)
    }, [src])

    const handleLoad = (e: SyntheticEvent<HTMLImageElement>) => {
      const imgElement = e.currentTarget
      const rootElement = rootRef.current
      if (!rootElement) {
        return
      }

      const naturalWidth = imgElement.naturalWidth
      const naturalHeight = imgElement.naturalHeight
      const { width, height, scale } = getDisplaySize(rootElement, naturalWidth, naturalHeight)
      const nextDisplaySize = { width, height }
      const naturalSize = { width: naturalWidth, height: naturalHeight }

      setDisplaySize(nextDisplaySize)
      setLoadingVisible(false)
      setErrorVisible(false)
      onLoad?.({ displaySize: nextDisplaySize, naturalSize, scale })
    }

    const handleError = () => {
      setLoadingVisible(false)
      setErrorVisible(true)
      setDisplaySize(null)
    }

    return (
      <div
        id={id}
        style={style}
        className={DOMUtil.classNames('lyrixi-imageannotation', className)}
        ref={setRootRef}
      >
        <div className="lyrixi-imageannotation-wrapper">
          {src && !errorVisible ? (
            <>
              <img
                key={src}
                className="lyrixi-imageannotation-img"
                src={src}
                alt=""
                width={displaySize?.width}
                height={displaySize?.height}
                draggable={false}
                onLoad={handleLoad}
                onError={handleError}
              />
              {children}
            </>
          ) : null}
        </div>
        {loadingVisible && (
          <div className={DOMUtil.classNames('lyrixi-imageannotation-loading')}>
            <Loading.Ouroboros className="lyrixi-imageannotation-loading-icon" />
          </div>
        )}
        {errorVisible && (
          <div className={DOMUtil.classNames('lyrixi-imageannotation-error')}>
            <Icon svg={Icons.PicError} size="xl" className="lyrixi-imageannotation-error-icon" />
            <div className="lyrixi-imageannotation-error-text">
              {locale('图片加载失败，请重试', 'lyrixi_419ade42d1243fe183355b7930c4f830')}
            </div>
          </div>
        )}
      </div>
    )
  }
)

Image.displayName = 'ImageAnnotationImage'

export default Image
