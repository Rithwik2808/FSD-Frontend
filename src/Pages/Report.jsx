import Layout from "../Components/Layout";

export default function Reports() {
  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">Performance Reports</h1>

      <div className="bg-white p-6 rounded-xl shadow-md">
        <p className="mb-4">
          Generate and download detailed performance reports.
        </p>

        <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">
          Download Report
        </button>
      </div>
    </Layout>
  );
}