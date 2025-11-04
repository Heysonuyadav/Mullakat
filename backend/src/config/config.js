
import dotenv from 'dotenv';


dotenv.config();

const config = {


  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: process.env.PORT || 3000,
  MONGODB_URL: process.env.MONGODB_URL,
  JWT_SECRET_KEY: process.env.JWT_SECRET_KEY,
  jwtExpiry: process.env.JWT_EXPIRY,
  FRONTEND_URL: process.env.FRONTEND_URL,


  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  
  GEMINI_API_KEY: process.env.GEMINI_API_KEY,

  genai: {
    apiKey: process.env.GEMINI_API_KEY
  }
};

export default config;
