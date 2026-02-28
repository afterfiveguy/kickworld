import antfu from '@antfu/eslint-config'

export default antfu({
  typescript: true,
  react: true,
  stylistic: {
    indent: 2,
    quotes: 'single',
  },
  ignores: [
    '**/node_modules/**',
    '**/dist/**',
    '**/build/**',
    '**/.output/**',
  ],
})
