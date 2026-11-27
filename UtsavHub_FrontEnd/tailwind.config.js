/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        editorial: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        cinzel: ['"Cinzel"', 'serif'],
        heading: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      colors: {
        // Brightened, vibrant botanical green palette:
        palette: {
          sageLight: '#B8D5C4',    // Fresh Celadon Sage (accents & borders)
          sageMid: '#5E9E74',      // Bright Laurel Green (primary CTAs in dark mode, active highlights)
          spruceDeep: '#2A6756',   // Rich Deep Evergreen (primary CTAs in light mode, brand highlights)
          
          darkCanvas: '#111312',   // Clean neutral obsidian noir
          darkCard: '#181C1A',     // Clean dark charcoal surface
          darkElevated: '#202623', // Elevated dropdowns / inputs
          darkBorder: '#28332E',   // Subtle dark neutral border
          
          lightCanvas: '#F4F7F5',  // Fresh soft alabaster
          lightCard: '#FFFFFF',    // Clean white surface
          lightBorder: '#D2DED6',  // Soft light border
        }
      },
      boxShadow: {
        'subtle-light': '0 4px 20px -2px rgba(42, 103, 86, 0.08), 0 0 1px 1px rgba(210, 222, 214, 0.6)',
        'subtle-dark': '0 8px 30px -4px rgba(0, 0, 0, 0.7), 0 0 1px 1px rgba(40, 51, 46, 0.8)',
      }
    },
  },
  plugins: [],
}
