"use client";
import { useState } from "react";

export default function Home() {
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(3);
  const [data, setData] = useState<string[][]>(() =>
    Array.from({ length: 3 }, (_, r) =>
      Array.from({ length: 3 }, (_, c) => r === 0 ? `Header ${c + 1}` : `Cell ${r},${c + 1}`)
    )
  );
  const [format, setFormat] = useState<"markdown" | "html">("markdown");

  const resize = (r: number, c: number) => {
    const newData = Array.from({ length: r }, (_, ri) =>
      Array.from({ length: c }, (_, ci) => data[ri]?.[ci] || "")
    );
    setRows(r);
    setCols(c);
    setData(newData);
  };

  const updateCell = (r: number, c: number, value: string) => {
    const newData = data.map((row, ri) => row.map((cell, ci) => (ri === r && ci === c ? value : cell)));
    setData(newData);
  };

  const generateMarkdown = () => {
    if (data.length === 0) return "";
    const header = `| ${data[0].join(" | ")} |`;
    const separator = `| ${data[0].map(() => "---").join(" | ")} |`;
    const body = data.slice(1).map((row) => `| ${row.join(" | ")} |`).join("\n");
    return [header, separator, body].join("\n");
  };

  const generateHtml = () => {
    let html = "<table>\n  <thead>\n    <tr>\n";
    data[0]?.forEach((h) => { html += `      <th>${h}</th>\n`; });
    html += "    </tr>\n  </thead>\n  <tbody>\n";
    data.slice(1).forEach((row) => {
      html += "    <tr>\n";
      row.forEach((cell) => { html += `      <td>${cell}</td>\n`; });
      html += "    </tr>\n";
    });
    html += "  </tbody>\n</table>";
    return html;
  };

  const output = format === "markdown" ? generateMarkdown() : generateHtml();

  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">📊 Table Generator</h1>

      <div className="flex gap-4 mb-6 items-center">
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-400">Rows:</label>
          <input type="number" min={2} max={20} value={rows} onChange={(e) => resize(Number(e.target.value), cols)} className="w-16 bg-gray-800 rounded px-2 py-1 text-sm" />
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-400">Cols:</label>
          <input type="number" min={1} max={10} value={cols} onChange={(e) => resize(rows, Number(e.target.value))} className="w-16 bg-gray-800 rounded px-2 py-1 text-sm" />
        </div>
        <button onClick={() => setFormat("markdown")} className={`px-3 py-1.5 rounded-lg text-sm ${format === "markdown" ? "bg-blue-600" : "bg-gray-800"}`}>Markdown</button>
        <button onClick={() => setFormat("html")} className={`px-3 py-1.5 rounded-lg text-sm ${format === "html" ? "bg-blue-600" : "bg-gray-800"}`}>HTML</button>
      </div>

      {/* Editable table */}
      <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-auto mb-6">
        <table className="w-full">
          <tbody>
            {data.map((row, ri) => (
              <tr key={ri} className={ri === 0 ? "bg-gray-800" : ""}>
                {row.map((cell, ci) => (
                  <td key={ci} className="border border-gray-800 p-0">
                    <input
                      value={cell}
                      onChange={(e) => updateCell(ri, ci, e.target.value)}
                      className={`w-full px-3 py-2 text-sm bg-transparent focus:outline-none focus:bg-gray-800 ${ri === 0 ? "font-semibold" : ""}`}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-gray-400">{format === "markdown" ? "Markdown" : "HTML"} Output</span>
        <button onClick={() => { navigator.clipboard.writeText(output); alert("Copied!"); }} className="bg-blue-600 hover:bg-blue-500 px-3 py-1.5 rounded-lg text-sm">📋 Copy</button>
      </div>
      <pre className="bg-gray-900 rounded-xl p-5 border border-gray-800 text-sm font-mono text-green-400 overflow-auto">{output}</pre>
    </main>
  );
}
