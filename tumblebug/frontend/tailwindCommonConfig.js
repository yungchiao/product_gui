const colors = require('tailwindcss/colors')

const config = {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}"
  ],
  theme: {
    colors: {
      "primary": "#56ADFF",
      "primary-h": "#346899",
      "secondary": "#B8DAFA",
      "secondary-h": "#93AEC8",
      "alert": "#DF3C3C",
      "alert-h": "#B92727",
      "disabled": "#B4C0CC",
      "grey-200": "#F2F2F2",
      "grey-400": "#A7A7A7",
      "grey-500": "#383838",
      "red-500": "#EF4444",
      "enabled": "#DFDEE0",
      "transparent": "transparent",
      current: 'currentColor',
      black: colors.black,
      white: colors.white,
      gray: colors.gray,
      emerald: colors.emerald,
      indigo: colors.indigo,
      yellow: colors.yellow,
    },
    extend: {},
  },
  plugins: [],
}

module.exports = config