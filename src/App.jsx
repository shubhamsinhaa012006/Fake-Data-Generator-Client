import { useState } from "react";
import api from "./services/api";

const DATASETS = ["Users", "Products", "Companies", "Addresses", "Orders"];
const LANGUAGES = ["English", "Spanish", "French", "German", "Italian", "Portuguese"];
const COUNTRIES = ["India", "USA", "UK", "Germany", "France", "Spain"];
const FORMATS = ["JSON", "CSV", "Excel"];

function App() {
  const [form, setForm] = useState({
    datasetName: "Users",
    recordCount: 5,
    country: "USA",
    language: "English",
  });

  const [exportFormat, setExportFormat] = useState("CSV");
  const [data, setData] = useState([]);
  const [datasetId, setDatasetId] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateData = async () => {
    try {
      setLoading(true);
      const res = await api.post("/generate", form);
      setData(res.data.data.generatedData);
      setDatasetId(res.data.data._id);
    } catch (err) {
      console.log(err);
      alert("Error generating data");
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    if (!datasetId) return alert("Please generate data first!");
    // Trigger download using the configured API base URL
    const baseUrl = api.defaults.baseURL || "http://localhost:8000/api";
    const url = `${baseUrl}/export/${datasetId}?format=${exportFormat.toLowerCase()}`;
    window.open(url, '_blank');
  };

  // Dynamically extract columns from the first object
  const getColumns = () => {
    if (data.length === 0) return [];
    return Object.keys(data[0]);
  };

  const columns = getColumns();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans antialiased relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-600/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-600/20 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto p-8 relative z-10">
        <header className="mb-10 text-center animate-fade-in">
          <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 tracking-tight">
            Fake Data Generator
          </h1>
          <p className="text-slate-400 mt-3 text-lg font-light max-w-2xl mx-auto">
            Generate realistic datasets instantly for your next prototype, test suite, or mock application.
          </p>
        </header>

        {/* Controls Section */}
        <div className="glass-panel p-6 rounded-2xl mb-8 border border-white/10 shadow-2xl backdrop-blur-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Dataset Type</label>
              <select
                className="input-field"
                value={form.datasetName}
                onChange={(e) => setForm({ ...form, datasetName: e.target.value })}
              >
                {DATASETS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Records (Max 1000)</label>
              <input
                type="number"
                min="1"
                max="1000"
                className="input-field"
                value={form.recordCount}
                onChange={(e) => setForm({ ...form, recordCount: e.target.value })}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Country</label>
              <select
                className="input-field"
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
              >
                {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Language</label>
              <select
                className="input-field"
                value={form.language}
                onChange={(e) => setForm({ ...form, language: e.target.value })}
              >
                {LANGUAGES.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>

          </div>

          <div className="mt-8 flex justify-center">
            <button
              onClick={generateData}
              disabled={loading}
              className="btn-primary w-full md:w-auto px-12 py-3 rounded-lg font-bold text-white shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:shadow-[0_0_30px_rgba(34,211,238,0.6)] transition-all duration-300 disabled:opacity-50"
            >
              {loading ? "Generating..." : "Generate Data"}
            </button>
          </div>
        </div>

        {/* Results Section */}
        {data.length > 0 && (
          <div className="glass-panel rounded-2xl border border-white/10 shadow-2xl backdrop-blur-xl overflow-hidden animate-slide-up">
            <div className="px-6 py-4 border-b border-white/10 flex justify-between items-center bg-white/5">
              <h2 className="text-xl font-semibold flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                Generated {form.datasetName} <span className="text-sm font-normal text-slate-400 ml-2">({data.length} records)</span>
              </h2>
              
              <div className="flex items-center gap-3">
                <select 
                  className="input-field !py-2 text-sm w-32"
                  value={exportFormat}
                  onChange={(e) => setExportFormat(e.target.value)}
                >
                  {FORMATS.map(f => <option key={f} value={f}>{f}</option>)}
                </select>
                <button 
                  onClick={handleExport}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200"
                >
                  Export
                </button>
              </div>
            </div>

            <div className="overflow-x-auto max-h-[600px] custom-scrollbar">
              <table className="w-full text-sm text-left whitespace-nowrap">
                <thead className="text-xs uppercase bg-white/5 sticky top-0 backdrop-blur-md text-slate-300">
                  <tr>
                    {columns.map((col) => (
                      <th key={col} className="px-6 py-4 font-semibold tracking-wider">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {data.map((row, index) => (
                    <tr
                      key={index}
                      className="hover:bg-white/5 transition-colors duration-150 group"
                    >
                      {columns.map((col) => (
                        <td key={col} className="px-6 py-4 text-slate-300 group-hover:text-white transition-colors">
                          {row[col]?.toString() || "-"}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;