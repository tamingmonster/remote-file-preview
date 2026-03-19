import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        vintage: {
          50: '#Fdfcf9',
          100: '#F8F6F0', // Lightened from #F4F1E1
          200: '#E8E4D5',
          300: '#DCD6C4',
          400: '#A3967C', // Darker muted tone
          700: '#4A463F', // Dark gray/brown
          800: '#2C2A26', // Charcoal text
          900: '#1A1917', // Near black
          accent: '#D35D38', // Muted vintage orange
        }
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'serif'],
        sans: ['var(--font-geist-sans)', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
      typography: (theme: any) => ({
        vintage: {
          css: {
            '--tw-prose-body': theme('colors.vintage.800'),
            '--tw-prose-headings': theme('colors.vintage.900'),
            '--tw-prose-lead': theme('colors.vintage.700'),
            '--tw-prose-links': theme('colors.vintage.accent'),
            '--tw-prose-bold': theme('colors.vintage.900'),
            '--tw-prose-counters': theme('colors.vintage.400'),
            '--tw-prose-bullets': theme('colors.vintage.400'),
            '--tw-prose-hr': theme('colors.vintage.300'),
            '--tw-prose-quotes': theme('colors.vintage.700'),
            '--tw-prose-quote-borders': theme('colors.vintage.accent'),
            '--tw-prose-captions': theme('colors.vintage.700'),
            '--tw-prose-code': theme('colors.vintage.900'),
            '--tw-prose-pre-code': theme('colors.vintage.100'),
            '--tw-prose-pre-bg': theme('colors.vintage.900'),
            '--tw-prose-th-borders': theme('colors.vintage.300'),
            '--tw-prose-td-borders': theme('colors.vintage.200'),
          },
        },
      }),
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
export default config;
