// In src/utils/uploadImage.js

import axiosInstance from "./axiosInstance";
import { API_PATHS } from "./apiPaths";

export const uploadImage = async (file) => {
  try {
    const formData = new FormData();
    // "image" must match the name your backend expects
    formData.append("image", file); 

    const response = await axiosInstance.post(
      API_PATHS.IMAGE.UPLOAD_IMAGE,
      formData,
      {
        headers: {
          // This header is required for file uploads
          "Content-Type": "multipart/form-data",
        },
      }
    );

    // Make sure this matches your backend response,
    // e.g., { imageUrl: "http://..." }
    return response.data; 

  } catch (error) {
    console.error("Image upload failed", error);
    throw error; // Re-throw the error so the signup form can catch it
  }
};