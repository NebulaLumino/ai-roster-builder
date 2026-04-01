"use client";
import { useState } from "react";

function Page() {
  const [state, setState] = useState<Record<string, string>>({
          "league":"NBA",
          "rosterSize":"15-man",
          "goal":"Win Championship",
          "constraint":"Salary Cap",
        });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const accent = "violet";

  const handleGenerate = async () => {
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
        "league": state["league"],
        "rosterSize": state["rosterSize"],
        "goal": state["goal"],
        "constraint": state["constraint"],
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className={"text-4xl font-bold mb-3 bg-gradient-to-r from-" + accent + "-400 to-" + accent + "-600 bg-clip-text text-transparent"}>
          AI Roster Builder
        </h1>
        <p className="text-gray-400 text-sm">Optimal player roster construction and lineup optimization for sports teams</p>
      </div>
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-200">Parameters</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className="block text-sm font-medium mb-1">League</label>
            <select
              value={state["league"]}
              onChange={e => setState(s => ({...s, "league": e.target.value}))}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-violet-500"
            >
<option>NBA</option><option>NFL</option><option>MLB</option><option>NHL</option><option>MLS</option><option>NWSL</option><option>College Football</option><option>College Basketball</option>
            </select>
          </div>
          <div><label className="block text-sm font-medium mb-1">Roster Size</label>
            <select
              value={state["rosterSize"]}
              onChange={e => setState(s => ({...s, "rosterSize": e.target.value}))}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-violet-500"
            >
<option>15-man</option><option>53-man</option><option>25-man</option><option>23-man</option><option>18-man</option><option>Unlimited</option>
            </select>
          </div>
          <div><label className="block text-sm font-medium mb-1">Team Goal</label>
            <select
              value={state["goal"]}
              onChange={e => setState(s => ({...s, "goal": e.target.value}))}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-violet-500"
            >
<option>Win Championship</option><option>Make Playoffs</option><option>Rebuild/Retool</option><option>Competitive Balance</option>
            </select>
          </div>
          <div><label className="block text-sm font-medium mb-1">Key Constraint</label>
            <select
              value={state["constraint"]}
              onChange={e => setState(s => ({...s, "constraint": e.target.value}))}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-violet-500"
            >
<option>Salary Cap</option><option>No Constraints</option><option>Draft Picks Only</option><option>International Roster</option><option>Youth Focus</option>
            </select>
          </div>
        </div>
        <button
          onClick={handleGenerate}
          disabled={loading}
          className={"mt-5 px-8 py-3 rounded-lg font-semibold text-white transition-all " + (loading ? "bg-" + accent + "-700 cursor-not-allowed" : "bg-" + accent + "-600 hover:bg-" + accent + "-500")}
        >
          {loading ? "Generating..." : "Generate"}
        </button>
        {error && <p className="mt-3 text-red-400 text-sm">{error}</p>}
      </div>
      {output && (
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-200">Result</h2>
          <pre className="text-gray-300 text-sm whitespace-pre-wrap font-mono">{output}</pre>
        </div>
      )}
    </main>
  );
}
export default Page;
