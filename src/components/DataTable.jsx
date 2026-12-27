
export default function DataTable({ columns, rows, onRowClick }) {
  return (
    <div className="table-scroll">
      <table className="data-table">
        <thead><tr>{columns.map(c => <th key={c.key}>{c.label}</th>)}</tr></thead>
        <tbody>
          {rows.length ? rows.map((row, index) => (
            <tr key={row.id || index} onClick={() => onRowClick?.(row)}>
              {columns.map(c => (
                <td key={c.key}>
                  {c.render ? c.render(row[c.key], row) : row[c.key]}
                </td>
              ))}
            </tr>
          )) : <tr><td colSpan={columns.length} className="empty-cell">No records found.</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
