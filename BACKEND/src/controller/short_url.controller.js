import {
  createShortUrlService,
  deleteUserUrlService,
  getShortUrl,
  getUserUrlsService,
  incrementShortUrlClicks,
  updateUserUrlService,
} from "../services/short_url.service.js";

const isValidHttpUrl = (value) => {
  if (typeof value !== "string" || !value.trim()) {
    return false;
  }
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};

export const createShortUrl = async (req, res) => {
  try {
    const { url } = req.body;
    if (!isValidHttpUrl(url)) {
      return res
        .status(400)
        .json({ message: "Please provide a valid http or https URL" });
    }

    const userId = req.user ? req.user._id : null;
    const shortUrl = await createShortUrlService(url.trim(), userId);
    const baseUrl = (
      process.env.APP_URL || `${req.protocol}://${req.get("host")}`
    ).replace(/\/+$/, "");

    return res.status(201).send(`${baseUrl}/${shortUrl}`);
  } catch (error) {
    console.error("Error in createShortUrl:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const redirectFromShortUrl = async (req, res) => {
  try {
    const { id } = req.params;
    const fullUrl = await getShortUrl(id);

    if (!fullUrl) {
      return res.status(404).send("Short URL not found");
    }

    await incrementShortUrlClicks(id);
    return res.redirect(fullUrl);
  } catch (error) {
    console.error("Error in redirectFromShortUrl:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getUserUrls = async (req, res) => {
  try {
    const urls = await getUserUrlsService(req.user._id);
    return res.status(200).json(urls);
  } catch (error) {
    console.error("Error in getUserUrls:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const updateUserUrl = async (req, res) => {
  try {
    const { id } = req.params;
    const { url } = req.body;

    if (!isValidHttpUrl(url)) {
      return res
        .status(400)
        .json({ message: "Please provide a valid http or https URL" });
    }

    const updated = await updateUserUrlService(id, req.user._id, url.trim());
    if (!updated) {
      return res.status(404).json({ message: "URL not found" });
    }

    return res.status(200).json(updated);
  } catch (error) {
    console.error("Error in updateUserUrl:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteUserUrl = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await deleteUserUrlService(id, req.user._id);

    if (!deleted) {
      return res.status(404).json({ message: "URL not found" });
    }

    return res.status(200).json({
      message: "URL deleted successfully",
      id: deleted._id,
    });
  } catch (error) {
    console.error("Error in deleteUserUrl:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};
