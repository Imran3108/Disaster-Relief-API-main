module.exports = {
  // Only scan app source files (avoid node_modules). Add additional folders if you create them.
  content: [
    './index.html',
    './App.tsx',
    './index.tsx',
    './views/**/*.{html,js,ts,jsx,tsx}',
    './services/**/*.{html,js,ts,jsx,tsx}',
    './components/**/*.{html,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
