import { Link } from "react-router-dom";

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-gradient-to-b from-indigo-700 to-purple-700 text-white p-6">
        <h1 className="text-2xl font-bold mb-8">EduAnalytics</h1>

        <nav className="space-y-4">
          <Link to="/teacher-dashboard" className="block hover:text-gray-300">
            Dashboard
          </Link>
          <Link to="/students" className="block hover:text-gray-300">
            Students
          </Link>
          <Link to="/reports" className="block hover:text-gray-300">
            Reports
          </Link>
          <Link to="/settings" className="block hover:text-gray-300">
            Settings
          </Link>
        </nav>
      </div>

      {/* Content */}
      <div className="flex-1 p-8">{children}</div>
    </div>
  );
}