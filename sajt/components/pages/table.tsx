import type { ReactNode } from "react";

// Tabela koja se na telefonu slaže u kartice (naslov kolone ide iznad svakog podatka).
export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="tbl">
      <table>
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => <td key={j} data-l={j ? head[j] : undefined}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
