// 任意路径 import Theme 时先 configure
import './initConfig'
import getTheme from './getTheme'
import setTheme from './setTheme'
import config from './config'
import toAntdToken from './toAntdToken'

const Theme = {
  getTheme,
  setTheme,
  config,
  toAntdToken
}

export default Theme

export * from './types'
