/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  // এই লাইনটি যোগ করুন
  darkMode: 'class', 
  theme: {
    extend: {
      colors: {
        // ডার্ক মোডের জন্য আপনি যে কালারগুলো চেয়েছেন
        'dark-background': '#000000', // Black
        'dark-text': '#00ff00',      // Green
        'dark-white': '#ffffff',     // White (যদি দরকার হয়)
      },
      backgroundImage: {
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-color-from-color) var(--tw-color-to-color))",
      },
    },
  },
  // 👇 এইখানে @tailwindcss/typography প্লাগইনটি যোগ করা হলো
  plugins: [
    require('@tailwindcss/typography'), 
  ],
};