import { useState } from "react";
import { AWS_REGIONS } from "./awsRegions";

export default function App() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const testPing = async () => {
    setLoading(true);
    setResults([]); // Clear previous results

    // Synchronous ping - one at a time
    for (const region of AWS_REGIONS) {
      const url = `https://ec2.${region.code}.amazonaws.com/ping`; // EC2 endpoint
      const start = performance.now();
      try {
        await fetch(url, { mode: "no-cors" });
        const latency = Math.round(performance.now() - start);
        setResults((prev) =>
          [...prev, { ...region, latency, status: "✅" }].sort(
            (a, b) => a.latency - b.latency
          )
        );
      } catch {
        const latency = Math.round(performance.now() - start);
        setResults((prev) =>
          [...prev, { ...region, latency, status: "❌" }].sort(
            (a, b) => a.latency - b.latency
          )
        );
      }
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col items-center py-10 px-4">
      <h1 className="text-3xl font-bold mb-6">🚀 AWS EC2 Region Ping Tester</h1>

      <button
        onClick={testPing}
        disabled={loading}
        className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-semibold transition disabled:opacity-50"
      >
        {loading ? "Pinging AWS Regions..." : "Start Ping Test"}
      </button>

      {results.length > 0 && (
        <div className="w-full max-w-3xl mt-8">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-gray-800">
              <tr>
                <th className="py-3 px-4 border-b border-gray-700">Region</th>
                <th className="py-3 px-4 border-b border-gray-700">Code</th>
                <th className="py-3 px-4 border-b border-gray-700">
                  Latency (ms)
                </th>
                <th className="py-3 px-4 border-b border-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r) => (
                <tr key={r.code} className="odd:bg-gray-900 even:bg-gray-800">
                  <td className="py-2 px-4">{r.name}</td>
                  <td className="py-2 px-4 text-gray-400">{r.code}</td>
                  <td
                    className={`py-2 px-4 font-semibold ${
                      r.latency < 100
                        ? "text-green-400"
                        : r.latency < 250
                        ? "text-yellow-400"
                        : "text-red-400"
                    }`}
                  >
                    {r.latency}
                  </td>
                  <td className="py-2 px-4">{r.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
