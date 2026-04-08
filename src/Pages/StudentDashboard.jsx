import StudentLayout from "../Components/StudentLayout";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function StudentDashboard() {

  const storedStudent = localStorage.getItem("loggedInStudent");

  if (!storedStudent) {
    return (
      <div className="p-10 text-red-600 font-bold">
        No student logged in. Please login again.
      </div>
    );
  }

  const loggedStudent = JSON.parse(storedStudent);

  // 🔥 TEMP MARKS (since backend doesn’t send marks yet)
  const marks = [
    { subject: "Math", score: loggedStudent.average },
    { subject: "Science", score: loggedStudent.average - 5 },
    { subject: "English", score: loggedStudent.average - 10 },
    { subject: "History", score: loggedStudent.average - 15 },
  ];

  const calculateAverage = () => {
    const total = marks.reduce((sum, m) => sum + m.score, 0);
    return (total / marks.length).toFixed(2);
  };

  const weakSubjects = marks.filter((m) => m.score < 50);

  return (
    <StudentLayout>

      {/* 🔥 Header */}
      <h1 className="text-3xl font-bold mb-8 text-gray-800">
        Welcome, {loggedStudent.name}
      </h1>

      {/* 🔥 Stats Cards */}
      <div className="grid grid-cols-3 gap-6 mb-10">

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-gray-500">Class</h3>
          <p className="text-xl font-bold text-green-600">
            {loggedStudent.studentClass}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-gray-500">Average</h3>
          <p className="text-xl font-bold text-indigo-600">
            {calculateAverage()}%
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-gray-500">Total Subjects</h3>
          <p className="text-xl font-bold text-purple-600">
            {marks.length}
          </p>
        </div>

      </div>

      {/* 🔥 Chart */}
      <div className="bg-white p-6 rounded-xl shadow-md mb-10">
        <h2 className="text-xl font-semibold mb-4">
          Performance Overview
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={marks}>
            <XAxis dataKey="subject" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="score" fill="#10b981" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 🔥 Weak Subjects */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-xl font-semibold mb-4">
          Areas for Improvement
        </h2>

        {weakSubjects.length === 0 ? (
          <p className="text-green-600 font-medium">
            Great job! No weak subjects 🎉
          </p>
        ) : (
          <ul className="space-y-2">
            {weakSubjects.map((sub, index) => (
              <li
                key={index}
                className="bg-red-100 text-red-600 px-4 py-2 rounded-lg"
              >
                {sub.subject} - {sub.score}%
              </li>
            ))}
          </ul>
        )}
      </div>

    </StudentLayout>
  );
}