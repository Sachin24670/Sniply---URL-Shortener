import { generateNanoID } from "../utils/helper.js";
import urlSchema from "../models/short_url.model.js";

export const createShortUrlService = async (url, userId = null) => {
  const shortUrl = generateNanoID(7);
  const newUrl = new urlSchema({
    full_url: url,
    short_url: shortUrl,
    user: userId
  });
  await newUrl.save();
  return shortUrl;
};

export const getShortUrl = (id) => {
  return urlSchema.findOneAndUpdate({ short_url: id },{$inc:{clicks:1}});
};

export const getUserUrlsService = async (userId) => {
  return await urlSchema.find({ user: userId }).sort({ _id: -1 });
};

