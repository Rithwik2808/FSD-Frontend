import Layout from "../Components/Layout";

export default function Students() {
  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">Student Management</h1>

      <div className="bg-white rounded-xl shadow-md p-6">
        <table className="w-full">
          <thead>
            <tr className="text-left border-b">
              <th className="py-2">Name</th>
              <th>Class</th>
              <th>Average</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td className="py-2">John Doe</td>
              <td>10A</td>
              <td>76%</td>
              <td className="text-green-600 font-semibold">Good</td>
            </tr>

            <tr>
              <td className="py-2">Jane Smith</td>
              <td>10A</td>
              <td>51%</td>
              <td className="text-yellow-600 font-semibold">Average</td>
            </tr>
          </tbody>
        </table>
      </div>
    </Layout>
  );
}