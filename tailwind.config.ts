import type { Config } from 'tailwindcss';
export default { content: ['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}'], theme: { extend: { colors: { ink:'#171a24', paper:'#f2f0e9', violet:'#7163b5', lime:'#d4ed62', coral:'#ed795e' }, fontFamily: { sans:['Arial','Helvetica','sans-serif'] } } }, plugins: [] } satisfies Config;
