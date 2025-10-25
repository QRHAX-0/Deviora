/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 🎯 الأساسيات
        primary: '#134E4A',     // اللون الأساسي الداكن (Navbar, Footer)
        accent: '#0D9488',      // اللون المميز (Buttons, Highlights)
        secondary: '#E2E8F0',   // لون خفيف للعناصر الثانوية أو النصوص
        neutral: {
          light: '#F1F5F9',     // خلفيات فاتحة جدًا
          dark: '#1E293B',      // نص غامق
        },

        // 🧱 الأقسام (Sections)
        section: {
          hero: '#0D9488',         // خلفية الـHero
          heroText: '#FFFFFF',     // لون النص داخل الـHero
          heroSubtext: '#E2E8F0',  // لون النص الثانوي داخل الـHero

          navbarBg: '#134E4A',     // خلفية الـNavbar
          navbarText: '#FFFFFF',   // لون النصوص في الـNavbar
          navbarHover: '#0D9488',  // عند المرور على الروابط

          cardDevBg: '#F1F5F9',    // خلفية كارت Developers
          cardEmpBg: '#CCFBF1',    // خلفية كارت Employers
          cardText: '#1E293B',     // لون النص داخل الكروت

          jobsBg: '#CCFBF1',       // خلفية قسم Recent Jobs
          jobsText: '#134E4A',     // لون النصوص في قسم الوظائف
        },

        // 🔘 الأزرار (Buttons)
        button: {
          bg: '#0D9488',           // الخلفية العادية
          hover: '#134E4A',        // الخلفية عند الـhover
          text: '#FFFFFF',         // النص داخل الزرار
        },

        // ⚪ الخلفية العامة
        background: {
          page: '#F8FAFC',         // خلفية الصفحة العامة
        },
      },
    },
  },

  plugins: [],

}


