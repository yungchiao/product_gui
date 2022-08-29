/** @type {import('tailwindcss').Config} */

// all colors => https://unpkg.com/browse/tailwindcss@3.1.3/stubs/defaultConfig.stub.js
// we'll customize the colors in each product to express its only brand colors. 
// this file only shows how the default tailwind config should look like.
// but to ensure the custom color appear in the product, add them inside `extends` field.
const colors = require('tailwindcss/colors')

module.exports = {
    content: [
      "./index.html",
      "./src/**/*.{vue,js,ts,jsx,tsx}"
    ],
    theme: {
      colors:{

        transparent: 'transparent',
        current: 'currentColor',

        black: colors.black,
        white: colors.white,
        gray: colors.coolGray,
        red: colors.red,
        yellow: colors.amber,
        green: colors.emerald,
        blue: colors.blue,
        indigo: colors.indigo,
        purple: colors.violet,
        pink: colors.pink,
      },
      extend: {
        colors:{
            product: colors.blue,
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
            
        }

      },
    },
    plugins: [],
  };