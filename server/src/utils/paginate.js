module.exports = (data, page, limit) => {
  const start = (page - 1) * limit;
  return {
    total: data.length,
    page,
    limit,
    data: data.slice(start, start + limit)
  };
};