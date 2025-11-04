import config from "../config/config.js"
import { v4 as uuidv4 } from "uuid";
import {v2 as cloudinary} from 'cloudinary'


cloudinary.config({
    cloud_name: config.cloud_name,
    api_key: config.api_key,
    api_secret: config.api_secret
})

export default cloudinary; 

export async function uploadFile(file) {
  return new Promise((resolve, reject) => {

    if(!file) return reject(new error("No file provided"))
        
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        public_id: uuidv4(), // unique name
        folder: "n22-social-application",
        secure: true
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve({
            secure_url: result.secure_url,
            public_id: result.public_id
          });
        }
      }
    );

    
     uploadStream.end(file.buffer); 
  });
}