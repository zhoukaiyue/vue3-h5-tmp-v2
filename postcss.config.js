/**
 * PostCSS 配置文件
 * 含 tailwind、autoprefixer、postcss-pxtorem，生产环境启用 cssnano
 */

import autoprefixer from 'autoprefixer'
import cssnano from 'cssnano'
import pxtorem from 'postcss-pxtorem'
import tailwindcss from 'tailwindcss'

const createPxtoremListeners = () => {
  const plugin = pxtorem({
    rootValue({ file }) {
      return /[\\/]node_modules[\\/]vant[\\/]/.test(file ?? '') ? 37.5 : 75
    },
    propList: ['*'],
  })

  return {
    Once: plugin.Once,
    Declaration: plugin.Declaration,
    AtRule: plugin.AtRule,
  }
}

// postcss-pxtorem 内部会保存当前文件的转换状态。
// 为每次 PostCSS 处理创建独立实例，避免并行处理时 Vant 的 37.5 串到业务样式。
const isolatedPxtorem = {
  postcssPlugin: 'isolated-pxtorem',
  prepare() {
    return createPxtoremListeners()
  },
}

export default {
  plugins: [
    tailwindcss(),
    autoprefixer({
      overrideBrowserslist: ['Android 4.1', 'iOS 7.1', 'Chrome > 31', 'ff > 31', 'ie >= 8'],
    }),
    isolatedPxtorem,
    ...(process.env.NODE_ENV === 'production' ? [cssnano()] : []),
  ],
}
