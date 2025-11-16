// src/components/layout/Sidebar.jsx
import { Home, Edit3, FileText, Trash2, User } from "lucide-react";

export default function Sidebar() {
  const icons = [
    { icon: Edit3, label: "Edit" },
    { icon: Home, label: "Home" },
    { icon: FileText, label: "Files" },
    { icon: Trash2, label: "Trash" },
  ];

  return (
    <div className="w-12 h-full border-r bg-white flex flex-col items-center py-4 gap-6">
      <div className="text-gray-600">
        <User size={20} />
      </div>

      {icons.map((item, i) => (
        <button
          key={i}
          className="text-gray-500 hover:text-black transition"
          title={item.label}
        >
          <item.icon size={20} />
        </button>
      ))}
    </div>
  );
}
