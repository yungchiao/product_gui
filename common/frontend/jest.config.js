/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  testEnvironmentOptions: {
    // force the jest to use node-style imports, not browsers
    // https://github.com/vuejs/vue-jest/issues/479#issuecomment-1295074840
    customExportConditions: ["node", "node-addons"]
  },
  moduleFileExtensions: ['js', 'json', 'vue', 'ts', 'tsx'],
  transform: {
    '^.+\\.ts$': 'ts-jest',
    '^.+\\.js$': 'babel-jest',
    '^.+\\.vue$': '@vue/vue3-jest'
  },
};