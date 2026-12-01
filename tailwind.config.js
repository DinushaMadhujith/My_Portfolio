const c = n => `rgb(var(--${n}) / <alpha-value>)`
export default { darkMode: 'class', content: ['./index.html','./src/**/*.{js,jsx}'],
 theme: { extend: { colors: { bg: c('bg'), fg: c('fg'), mut: c('mut'), brand: '#8B5CF6', azure: '#3B82F6', cyan2: '#22D3EE' },
 fontFamily: { sans: ['Inter','system-ui','sans-serif'], display: ['"Space Grotesk"','Inter','sans-serif'] } } } }
