export default {
  trailingComma: 'none',
  tabWidth: 2,
  semi: false,
  singleQuote: true,
  plugins: ['@trivago/prettier-plugin-sort-imports'],
  importOrder: [
    '^(react/(.*)$)|^(react$)',
    '<THIRD_PARTY_MODULES>',
    '^.*Types/',
    '^.*Constants/',
    '^.*Helpers/',
    '^.*Components/',
    '^(.*).css$'
  ],
  importOrderSeparation: true,
  importOrderSortSpecifiers: true
}
