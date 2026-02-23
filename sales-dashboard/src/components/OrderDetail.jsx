import "./OrderDetail.css";
export default function OrderDetail({ order }) {
  if (!order) return null;

  return (
    <div>
      <h3>Order #{order.DocNum}</h3>
      <p>Customer: {order.CardName}</p>
      <p>Total: {order.DocTotal}</p>

      <ul>
        {order.DocumentLines.map((l, i) => (
          <li key={i}>
            {l.ItemCode} - {l.Quantity} × {l.Price}
          </li>
        ))}
      </ul>
    </div>
  );
}