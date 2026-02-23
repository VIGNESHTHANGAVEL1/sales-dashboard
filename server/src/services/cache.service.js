const cache = new Map(); // mock redis

const getCache = (key) => {
  return cache.get(key);
};

const setCache = (key, value, ttl = 60) => {
  cache.set(key, value);
  setTimeout(() => cache.delete(key), ttl * 1000);
};

module.exports = { getCache, setCache };