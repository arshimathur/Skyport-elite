import React from "react";
import "./Table.css";

export default function Table({ columns = [], rows = [], keyField = "id", renderCell }) {
  return (
    <div className="table__wrap">
      <table className="table">
        <thead>
          <tr>
            {columns.map(col => (
              <th key={col.key || col.accessor}>{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr key={row[keyField]}>
              {columns.map(col => (
                <td key={col.key || col.accessor}>
                  {renderCell ? renderCell(col, row) : row[col.accessor]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
