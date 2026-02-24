import { useState } from "react";
import Editor from "@monaco-editor/react";

export default function App() {
  const [input, setInput] = useState("");
  const [data, setData] = useState<any>(null);
  const [view, setView] = useState<
    "ast" | "code" | "symbols" | "semantic" | null
  >(null);

  /* ================= Compile ================= */
  const compile = async () => {
    const res = await fetch("http://localhost:4000/compile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ input }),
    });

    const json = await res.json();
    setData(json);

    // ✅ DO NOT RESET VIEW
  };

  /* ================= Output Renderer ================= */

  const renderOutput = () => {
    if (!data || !view) return null;

    return (
      <div className="bg-[#111] p-4 rounded-lg overflow-auto h-full">

        {view === "ast" && (
          <pre>{JSON.stringify(data.ast, null, 2)}</pre>
        )}

        {view === "code" && (
          <pre className="text-green-400">{data.code}</pre>
        )}

        {view === "symbols" && (
          <pre className="text-purple-400">
            {JSON.stringify(data?.semantic?.symbols || {}, null, 2)}
          </pre>
        )}

        {view === "semantic" && (
          <pre className="text-red-400">
            {JSON.stringify(data?.semantic?.errors || [], null, 2)}
          </pre>
        )}

      </div>
    );
  };

  /* ================= UI ================= */

  return (
    <div className="h-screen bg-[#1e1e1e] text-white flex flex-col">

      {/* TOP BAR */}
      <div className="p-4 border-b border-gray-700 flex items-center gap-4">

        <button
          onClick={compile}
          className="bg-blue-600 px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          🚀 Compile
        </button>

        {/* Tabs */}
        {data && (
          <div className="flex gap-3">

            <button
              onClick={() => setView("ast")}
              className="bg-green-600 px-3 py-1 rounded"
            >
              AST
            </button>

            <button
              onClick={() => setView("code")}
              className="bg-blue-600 px-3 py-1 rounded"
            >
              CODE
            </button>

            <button
              onClick={() => setView("symbols")}
              className="bg-purple-600 px-3 py-1 rounded"
            >
              SYMBOLS
            </button>

            <button
              onClick={() => setView("semantic")}
              className="bg-red-600 px-3 py-1 rounded"
            >
              SEMANTIC
            </button>

          </div>
        )}
      </div>

      {/* BODY */}
      <div className="flex flex-1 overflow-hidden">

        {/* LEFT → Editor */}
        <div className="w-1/2 border-r border-gray-700">
          <Editor
            height="100%"
            theme="vs-dark"
            defaultLanguage="plaintext"
            value={input}
            onChange={(v) => setInput(v || "")}
          />
        </div>

        {/* RIGHT → Output */}
        <div className="w-1/2 p-4 overflow-auto">
          {renderOutput()}
        </div>

      </div>
    </div>
  );
}