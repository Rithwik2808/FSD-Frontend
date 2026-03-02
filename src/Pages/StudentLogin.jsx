import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { students } from "../data";

function StudentLogin() {
  const navigate = useNavigate();
  const [name, setName] = useState("");

  const handleLogin = () => {
    // Find student from data.js
    const foundStudent = students.find(
      (s) =>
        s.name.trim().toLowerCase() ===
        name.trim().toLowerCase()
    );

    if (foundStudent) {
      // Save logged-in student in localStorage
      localStorage.setItem(
        "loggedInStudent",
        JSON.stringify(foundStudent)
      );

      navigate("/student-dashboard");
    } else {
      alert("Student not found");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-600">
      <div className="bg-white p-8 rounded-xl shadow-xl w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Student Login
        </h2>

        <input
          type="text"
          placeholder="Enter Name"
          className="w-full p-3 border rounded mb-6"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default StudentLogin;