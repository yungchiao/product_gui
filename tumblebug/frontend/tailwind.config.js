/** @type {import('tailwindcss').Config} */
const colors = require('tailwindcss/colors')

module.exports = {
    content: [
        "./index.html",
        "./src/**/*.{vue,js,ts,jsx,tsx}",
        "../../common/frontend/src/**/*.{vue,js,ts,jsx,tsx}"
    ],
    theme: {
        
        // workaround: 放在 extend.colors 確保 vite 會把 color selector 輸出
        extend: {
            maxHeight: {
                "642px": "642px"
            },
            colors: {
                transparent: 'transparent', // FIXME: not working 
                current: 'currentColor', // FIXME: not working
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

                // adds more default colors 
                slate: colors.slate,
                require:colors.require,
                teal: colors.teal,
                lime: colors.lime,
                cyan: colors.cyan,
                sky: colors.sky,

                // product specific color -- for Tumblebug, we choose green.
                product: colors.green,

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