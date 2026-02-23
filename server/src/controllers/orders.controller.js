const { getOrders, getOrderById } = require("../services/orders.service");
const { getCache, setCache } = require("../services/cache.service");

exports.listOrders = (req, res) => {
  const { page = 1, limit = 10, status, fromDate, toDate } = req.query;
  const cacheKey = JSON.stringify(req.query);

  const cached = getCache(cacheKey);
  if (cached) {
    return res.json({ source: "cache", ...cached });
  }

  const result = getOrders({
    page: Number(page),
    limit: Number(limit),
    status,
    fromDate,
    toDate
  });

  setCache(cacheKey, result);
  res.json({ source: "db", ...result });
};

exports.getOrderDetail = (req, res) => {
  const order = getOrderById(req.params.id);
  if (!order) return res.status(404).json({ message: "Not found" });
  res.json(order);
};