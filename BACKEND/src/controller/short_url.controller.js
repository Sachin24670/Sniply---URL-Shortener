import {
  createShortUrlService,
  getShortUrl,
  getUserUrlsService,
} from "../services/short_url.service.js";

export const createShortUrl = async (req, res) => {
  try {
    const { url } = req.body;
    const userId = req.user ? req.user._id : null;
    const shortUrl = await createShortUrlService(url, userId);
    res.send(process.env.APP_URL + shortUrl);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const redirectFromShortUrl = async (req, res) => {
  const { id } = req.params;
  const url = await getShortUrl(id);
  if (url) {
    res.redirect(url.full_url);
  } else {
    res.status(400).send("Invalid");
  }
};

export const getUserUrls = async (req, res) => {
  try {
    const urls = await getUserUrlsService(req.user._id);
    res.status(200).json(urls);
  } catch (error) {
    console.error("Error in getUserUrls", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

