import { Redis } from "ioredis";

const redisOptions = {
  maxRetriesPerRequest: 1,
  enableOfflineQueue: false,
  retryStrategy(times) {
    if (times > 3) {
      return null;
    }
    return Math.min(times * 200, 1000);
  },
};

export const redis = process.env.REDIS_URL
  ? new Redis(process.env.REDIS_URL, redisOptions)
  : new Redis(redisOptions);

redis.on("error", (err) => {
  if (process.env.NODE_ENV !== "test") {
    console.warn("Redis unavailable, falling back to MongoDB:", err.message);
  }
});

export const isRedisReady = () => redis.status === "ready";
