import { students } from "../data";
import Layout from "../Components/Layout";

function TeacherDashboard() {

  const calculateAverage = (marks) => {
    const total = marks.reduce((sum, m) => sum + m.score, 0);
    return (total / marks.length).toFixed(2);
  };

  const classAverage = (
    students.reduce((acc, s) => {
      const total = s.marks.reduce((sum, m) => sum + m.score, 0);
      return acc + total / s.marks.length;
    }, 0) / students.length
  ).toFixed(2);

  const topPerformer = [...students]
    .sort(
      (a, b) =>
        calculateAverage(b.marks) - calculateAverage(a.marks)
    )[0];

  return (
    <Layout>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Teacher Dashboard
      </h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-gray-500">Total Students</h3>
          <p className="text-2xl font-bold text-indigo-600">
            {students.length}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-gray-500">Class Average</h3>
          <p className="text-2xl font-bold text-green-600">
            {classAverage}%
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-gray-500">Top Performer</h3>
          <p className="text-2xl font-bold text-purple-600">
            {topPerformer.name}
          </p>
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-xl font-semibold mb-4">
          Student Performance
        </h2>

        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-3">Name</th>
              <th>Class</th>
              <th>Average</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => {
              const avg = calculateAverage(student.marks);

              return (
                <tr
                  key={student.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="py-3 font-medium">
                    {student.name}
                  </td>
                  <td>{student.class}</td>
                  <td className="font-semibold">{avg}%</td>
                  <td>
                    {avg < 50 ? (
                      <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm">
                        Needs Improvement
                      </span>
                    ) : (
                      <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm">
                        Good
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

export default TeacherDashboard;