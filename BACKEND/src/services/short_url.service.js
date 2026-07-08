import { generateNanoID } from "../utils/helper.js";
import urlSchema from "../models/short_url.model.js";

export const createShortUrlService = (url) => {
  const shortUrl = generateNanoID(7);
  const newUrl = new urlSchema({
    full_url: url,
    short_url: shortUrl,
  });
  newUrl.save();
  return shortUrl;
};

export const getShortUrl = (id) => {
  return urlSchema.findOneAndUpdate({ short_url: id },{$inc:{clicks:1}});
};
