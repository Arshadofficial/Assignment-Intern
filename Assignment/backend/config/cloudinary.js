import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';

dotenv.config();

const validateCloudinaryConfig = () => {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  const uploadPreset = process.env.CLOUDINARY_UPLOAD_PRESET;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error(
      'Cloudinary configuration missing. Please check your .env file:\n' +
      `CLOUDINARY_CLOUD_NAME=${cloudName ? '✓' : '✗ MISSING'}\n` +
      `CLOUDINARY_API_KEY=${apiKey ? '✓' : '✗ MISSING'}\n` +
      `CLOUDINARY_API_SECRET=${apiSecret ? '✓' : '✗ MISSING'}`
    );
  }

  if (!uploadPreset) {
    throw new Error(
      'CLOUDINARY_UPLOAD_PRESET is missing. Please add it to your .env file.'
    );
  }

  return { cloudName, apiKey, apiSecret, uploadPreset };
};

try {
  const config = validateCloudinaryConfig();
  cloudinary.config({
    cloud_name: config.cloudName,
    api_key: config.apiKey,
    api_secret: config.apiSecret,
  });
  console.log('✓ Cloudinary configured successfully');
} catch (error) {
  console.error('✗ Cloudinary configuration error:', error.message);
  console.error('Please check your backend/.env file');
}

export const uploadImage = async (fileBuffer, folder = 'internship-evaluation') => {
  const uploadPreset = process.env.CLOUDINARY_UPLOAD_PRESET;
  
  if (!uploadPreset) {
    throw new Error('CLOUDINARY_UPLOAD_PRESET is not set in .env file');
  }

  if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY) {
    throw new Error('Cloudinary API credentials are missing. Please check your .env file.');
  }

  return new Promise((resolve, reject) => {
    const uploadOptions = {
      folder: folder,
      resource_type: 'image',
      upload_preset: uploadPreset,
    };

    const uploadStream = cloudinary.uploader.upload_stream(
      uploadOptions,
      (error, result) => {
        if (error) {
          console.error('Cloudinary upload error:', error);
          reject(error);
        } else {
          resolve({
            imageUrl: result.secure_url,
            publicId: result.public_id,
          });
        }
      }
    );

    uploadStream.end(fileBuffer);
  });
};

export default cloudinary;
