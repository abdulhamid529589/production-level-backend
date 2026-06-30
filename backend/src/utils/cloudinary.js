import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Fix dirname for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from backend/.env
dotenv.config({ path: path.join(__dirname, "../../.env") });

import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

// console.log(
//   "Cloudinary API Key from cloudinary.js:",
//   process.env.CLOUDINARY_API_KEY
// );

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const uploadOnCloudinary = async (localFilePath) => {
  if (!localFilePath) return null;

  try {
    console.log("Uploading file to Cloudinary:", localFilePath);

    const result = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "auto",
      folder: "users",
    });

    // console.log("Cloudinary upload response:", result);
    console.log("Cloudinary upload response: ", result.url);

    if (fs.existsSync(localFilePath)) fs.unlinkSync(localFilePath);
    return result;
  } catch (error) {
    console.error("Cloudinary upload failed:", error);
    if (fs.existsSync(localFilePath)) fs.unlinkSync(localFilePath);
    return null;
  }
};

export const deleteFromCloudinary = async (publicId) => {
  if (!publicId) return null;

  try {
    console.log("Deleting file from Cloudinary:", publicId);

    const result = await cloudinary.uploader.destroy(publicId, {
      resource_type: "image",
    });

    console.log("Cloudinary delete response:", result);
    return result;
  } catch (error) {
    console.error("Cloudinary delete failed:", error);
    return null;
  }
};
