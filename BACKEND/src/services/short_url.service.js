import { generateNanoID } from "../utils/helper.js";
import urlSchema from "../models/short_url.model.js";
import {
  deleteCachedUrl,
  getCachedUrl,
  incrClicks,
  setCacheUrl,
} from "./cached.services.js";

export const createShortUrlService = async (url, userId = null) => {
  const shortUrl = generateNanoID(7);
  const newUrl = new urlSchema({
    full_url: url,
    short_url: shortUrl,
    user: userId,
  });
  await newUrl.save();
  await setCacheUrl(`url:${shortUrl}`, url);
  return shortUrl;
};

export const getShortUrl = async (id) => {
  const key = `url:${id}`;
  const cachedUrl = await getCachedUrl(key);
  if (cachedUrl) {
    return cachedUrl;
  }

  const url = await urlSchema.findOne({ short_url: id });
  if (!url) {
    return null;
  }

  await setCacheUrl(key, url.full_url);
  return url.full_url;
};

export const incrementShortUrlClicks = async (id) => {
  await Promise.all([
    incrClicks(id),
    urlSchema.updateOne({ short_url: id }, { $inc: { clicks: 1 } }),
  ]);
};

export const getUserUrlsService = async (userId) => {
  return await urlSchema.find({ user: userId }).sort({ _id: -1 });
};

export const updateUserUrlService = async (id, userId, fullUrl) => {
  const updated = await urlSchema.findOneAndUpdate(
    { _id: id, user: userId },
    { full_url: fullUrl },
    { new: true, runValidators: true },
  );

  if (!updated) {
    return null;
  }

  await setCacheUrl(`url:${updated.short_url}`, updated.full_url);
  return updated;
};

export const deleteUserUrlService = async (id, userId) => {
  const deleted = await urlSchema.findOneAndDelete({ _id: id, user: userId });
  if (!deleted) {
    return null;
  }

  await deleteCachedUrl(deleted.short_url);
  return deleted;
};
