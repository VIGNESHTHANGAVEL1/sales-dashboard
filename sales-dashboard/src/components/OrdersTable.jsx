import "./OrdersTable.css";
export default function OrdersTable({ data, onSelect }) {
  return (
    <table border="1">
      <thead>
        <tr>
          <th>DocNum</th>
          <th>Customer</th>
          <th>Date</th>
          <th>Status</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        {data.map(o => (
          <tr key={o.DocEntry} onClick={() => onSelect(o.DocEntry)}>
            <td>{o.DocNum}</td>
            <td>{o.CardName}</td>
            <td>{o.DocDate}</td>
            <td>{o.DocStatus}</td>
            <td>{o.DocTotal}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}