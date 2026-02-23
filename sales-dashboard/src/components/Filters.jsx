import "./Filters.css";


export default function Filters({ filters, setFilters }) {
  return (
    <div>
      <input type="date"
        onChange={e => setFilters(f => ({ ...f, fromDate: e.target.value }))}
      />
      <input type="date"
        onChange={e => setFilters(f => ({ ...f, toDate: e.target.value }))}
      />

      <select
        onChange={e => setFilters(f => ({ ...f, status: e.target.value }))}
      >
        <option value="">All</option>
        <option value="O">Open</option>
        <option value="C">Closed</option>
      </select>
    </div>
  );
}