import React from 'react'

// 内库使用-start
import LocaleUtil from './../../../utils/LocaleUtil'
import Icon from './../../Icon'
import Icons from '../../../icons'
// 内库使用-end

/* 测试使用-start
import { LocaleUtil, Icon, Icons } from 'lyrixi-web'
测试使用-end */

const locale = LocaleUtil.locale

const Statuses = () => {
  return (
    <>
      <span className="lyrixi-audio-item-status lyrixi-audio-item-status-choose">
        <Icon svg={Icons.MapZoomUpdate} size="xxxs" className="lyrixi-audio-item-status-icon" />
        {locale('待上传', 'lyrixi_7027296030d6697a53257712a23bfc50')}
      </span>
      <span className="lyrixi-audio-item-status lyrixi-audio-item-status-uploading">
        <Icon svg={Icons.MapZoomUpdate} size="xxxs" className="lyrixi-audio-item-status-icon" />
        {locale('上传中...', 'lyrixi_92cd554eff7896f979917f3ae449b460')}
      </span>
      <span className="lyrixi-audio-item-status lyrixi-audio-item-status-error">
        <Icon svg={Icons.CircleWarning} size="xxxs" className="lyrixi-audio-item-status-icon" />
        {locale('上传失败', 'lyrixi_54e5de428ca9d59119d4624706215a4d')}
      </span>
      <span className="lyrixi-audio-item-status lyrixi-audio-item-status-success">
        <Icon svg={Icons.Ok} size="xxxs" className="lyrixi-audio-item-status-icon" />
        {locale('已上传', 'lyrixi_ba7f57c5e8c8c5ee90b04380eb85fb54')}
      </span>
    </>
  )
}

export default Statuses
