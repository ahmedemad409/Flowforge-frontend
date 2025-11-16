// src/components/layout/MainLayout.jsx
import Sidebar from "./Sidebar";

export default function MainLayout({ children }) {
  return (
    <div className="w-full h-screen flex">
      <Sidebar />
      <div className="flex-1 bg-dot-black/[0.1] relative p-6">
        {children}
      </div>
    </div>
  );
}
