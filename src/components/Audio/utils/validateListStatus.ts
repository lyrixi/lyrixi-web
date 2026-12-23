import type { ReactNode } from 'react'

// 内库使用-start
import LocaleUtil from './../../../utils/LocaleUtil'
// 内库使用-end

/* 测试使用-start
import { LocaleUtil } from 'lyrixi-web'
测试使用-end */

function validateListStatus(list: Array<{ status?: string }> | null | undefined): true | ReactNode {
  for (const item of list || []) {
    if (item.status === 'error' || item.status === 'choose' || item.status === 'uploading') {
      return LocaleUtil.locale(
        '当前页面存在尚未上传成功的录音，请等待上传成功或删除后再提交',
        'lyrixi_4ca074c18df313b883d9c94ad2be7750'
      )
    }
  }

  return true
}

export default validateListStatus
