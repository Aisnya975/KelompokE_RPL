/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Warna dasar gelap untuk kesan futuristik
        backgroundColor: "#0a0a0c", 
        // Warna Oranye Neon untuk identitas Nusantara
        brightColor: "#FF4500",
        // Tambahkan warna bantuan agar teks lebih cantik
        lightText: "#959595",
      },
      // Tambahkan animasi custom jika ingin efek lebih 'mahal'
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      backgroundImage: {
        // Jika kamu ingin pakai pola batik sebagai background class
        'batik-pattern': "url('https://www.transparenttextures.com/patterns/batik-fleur.png')",
      },
    },
  },
  plugins: [],
};