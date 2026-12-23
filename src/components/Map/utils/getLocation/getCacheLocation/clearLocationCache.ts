import CacheKeyPrefix from './CacheKeyPrefix'
// 内库使用-start
import type { MapPointType } from '../../../../../types/Map.types'
// 内库使用-end

// 内库使用-start
import Storage from './../../../../../utils/Storage'
// 内库使用-end

/* 测试使用-start
import {Storage } from 'lyrixi-web'
测试使用-end */

// 清除缓存
async function clearLocationCache(type: MapPointType | undefined | null): Promise<void> {
  if (type) {
    const cacheKey = `${CacheKeyPrefix}${type}`
    await Storage.removeItem(cacheKey)
  } else {
    const wgs84CacheKey = `${CacheKeyPrefix}wgs84`
    const gcj02CacheKey = `${CacheKeyPrefix}gcj02`
    await Storage.removeItem(wgs84CacheKey)
    await Storage.removeItem(gcj02CacheKey)
  }
}

export default clearLocationCache
