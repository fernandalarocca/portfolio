import eslintConfigPrettier from 'eslint-config-prettier'
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(eslintConfigPrettier, {
  rules: {
    'vue/multi-word-component-names': 'off',
    'vue/no-v-html': 'warn'
  }
})
