const orders = require("../data/salesOrders.mock.json");
const paginate = require("../utils/paginate");

exports.getOrders = ({ page, limit, status, fromDate, toDate }) => {
  let filtered = [...orders];

  if (status) {
    filtered = filtered.filter(o => o.DocStatus === status);
  }

  if (fromDate && toDate) {
    filtered = filtered.filter(o =>
      o.DocDate >= fromDate && o.DocDate <= toDate
    );
  }

  return paginate(filtered, page, limit);
};

exports.getOrderById = (id) => {
  return orders.find(o => o.DocEntry == id);
};