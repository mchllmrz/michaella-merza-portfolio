export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: '#F5F2EB',
        ink: '#3A332C',
        kraft: '#c8b9a6',
        wax: '#8b0000',
        cork: '#c49a71'
      },
      fontFamily: {
        jim: ['"Jim Nightshade"', 'cursive'], 
        fair: ['"Playfair Display SC"', 'serif'],
        script: ['"Petit Formal Script"', 'cursive'], 
        lavish: ['"Lavishly Yours"', 'cursive'],
        fondamento: ['"Fondamento"', 'mono'],
      }
    },
  },
  plugins: [],
}