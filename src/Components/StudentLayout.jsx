import { useNavigate } from "react-router-dom";

export default function StudentLayout({ children }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("loggedInStudent");
    navigate("/");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <div className="w-64 bg-gradient-to-b from-green-600 to-emerald-700 text-white p-6">
        <h2 className="text-2xl font-bold mb-10">Student Portal</h2>

        <ul className="space-y-4">
          <li
            onClick={() => navigate("/student-dashboard")}
            className="hover:bg-green-500 p-2 rounded cursor-pointer"
          >
            Dashboard
          </li>

          <li
            onClick={logout}
            className="hover:bg-red-500 p-2 rounded cursor-pointer mt-10"
          >
            Logout
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-10">
        {children}
      </div>
    </div>
  );
}