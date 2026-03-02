import Layout from "../Components/Layout";

export default function Settings() {
  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">Account Settings</h1>

      <div className="bg-white p-6 rounded-xl shadow-md max-w-md">
        <div className="mb-4">
          <label className="block text-sm font-semibold mb-2">
            Full Name
          </label>
          <input
            type="text"
            className="w-full border rounded-lg p-2"
            placeholder="Enter name"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-semibold mb-2">
            Email
          </label>
          <input
            type="email"
            className="w-full border rounded-lg p-2"
            placeholder="Enter email"
          />
        </div>

        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
          Save Changes
        </button>
      </div>
    </Layout>
  );
}