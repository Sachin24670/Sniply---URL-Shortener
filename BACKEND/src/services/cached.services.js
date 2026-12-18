import { isRedisReady, redis } from "../config/redis.config.js";

export const getCachedUrl = async (key) => {
  if (!isRedisReady()) return null;
  try {
    const cached = await redis.get(key);
    return cached || null;
  } catch (error) {
    console.warn("Redis getCachedUrl error:", error.message);
    return null;
  }
};

export const setCacheUrl = async (key, value, ttl = 3600) => {
  if (!isRedisReady()) return false;
  try {
    await redis.set(key, value, "EX", ttl);
    return true;
  } catch (error) {
    console.warn("Redis setCacheUrl error:", error.message);
    return false;
  }
};

export const deleteCachedUrl = async (id) => {
  if (!isRedisReady()) return false;
  try {
    await redis.del(`url:${id}`, `clicks:${id}`);
    return true;
  } catch (error) {
    console.warn("Redis deleteCachedUrl error:", error.message);
    return false;
  }
};

export const incrClicks = async (id) => {
  if (!isRedisReady()) return null;
  try {
    const clickKey = `clicks:${id}`;
    return await redis.incr(clickKey);
  } catch (error) {
    console.warn("Redis incrClicks error:", error.message);
    return null;
  }
};

export const getUrlClicks = async (id) => {
  if (!isRedisReady()) return null;
  try {
    const clickKey = `clicks:${id}`;
    const clicks = await redis.get(clickKey);
    return clicks !== null ? Number(clicks) : 0;
  } catch (error) {
    console.warn("Redis getUrlClicks error:", error.message);
    return null;
  }
};
