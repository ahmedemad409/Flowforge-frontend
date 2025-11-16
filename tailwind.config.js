// tailwind.config.js - التعديل المطلوب
/** @type {import('tailwindcss').Config} */
export default {
  // ... محتوى الملف الأصلي
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: { // <--- يجب إضافة هذا
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: { // <--- يجب إضافة الـ CSS Variables هنا
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        // ... إلخ (راجع توثيق shadcn/ui لإضافة جميع الألوان)
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'), // <--- تأكد من استيراد الإضافة
  ],
}