import { useEffect, useState } from "react";

export default function GitHubDashboard() {
  const [findings, setFindings] = useState([]);
  const [filterType, setFilterType] = useState("");

  async function fetchFindings() {
    const res = await fetch("/api/findings");
    const data = await res.json();
    setFindings(data);
  }

  async function remediate(repo) {
    await fetch(`/api/remediate/${repo}`, { method: "POST" });
    alert(`Repository ${repo} archived`);
    fetchFindings();
  }

  useEffect(() => {
    fetchFindings();
  }, []);

  const filtered = findings
    .filter((f) => (filterType ? f.type === filterType : true))
    .sort((a, b) => b.severity - a.severity);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">GitSafeOps Findings</h1>

      {/* Filters */}
      <div className="flex gap-4 mb-4">
        <select
          className="border p-2"
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="">Filter by Type</option>
          <option value="PUBLIC_REPO">Public Repo</option>
          <option value="NO_BRANCH_PROTECTION">Missing Branch Protection</option>
          <option value="ARCHIVED_REPO_ACTIVE">Archived Repo</option>
        </select>

        <button className="bg-blue-600 text-white px-4 py-2 rounded"
          onClick={fetchFindings}>
          Refresh
        </button>
      </div>

      {/* Findings */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">Repo</th>
            <th className="p-2">Type</th>
            <th className="p-2">Severity</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((f) => (
            <tr key={f.id} className="border-t">
              <td className="p-2">{f.repo}</td>
              <td className="p-2">{f.type}</td>
              <td className="p-2 font-bold">{f.severity}</td>
              <td className="p-2">
                <button
                  onClick={() => remediate(f.repo)}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Archive Repo
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}
