import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { uploadImage } from '../config/cloudinary.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_FILE = path.join(__dirname, '../data/components.json');

const initializeDataFile = () => {
  if (!fs.existsSync(DATA_FILE)) {
    const defaultData = {
      header: {
        title: 'Welcome to Our Website',
        imageUrl: '',
      },
      navbar: {
        links: [
          { label: 'Home', url: '/' },
          { label: 'About', url: '/about' },
          { label: 'Contact', url: '/contact' },
        ],
      },
      footer: {
        email: 'arshathofficial31@gmail.com',
        phone: '075 8229303',
        address: 'Kandy',
      },
    };
    const dataDir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(defaultData, null, 2));
  }
};

initializeDataFile();

const readComponents = () => {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading components:', error);
    return null;
  }
};

const writeComponents = (data) => {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing components:', error);
    return false;
  }
};

export const getComponents = (req, res) => {
  try {
    const components = readComponents();
    if (components) {
      res.json(components);
    } else {
      res.status(500).json({ error: 'Failed to read component data' });
    }
  } catch (error) {
    console.error('Error in getComponents:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const saveComponents = (req, res) => {
  try {
    const components = req.body;

    if (!components.header || !components.navbar || !components.footer) {
      return res.status(400).json({
        error: 'Invalid data structure. Must include header, navbar, and footer.',
      });
    }

    if (
      !components.navbar.links ||
      !Array.isArray(components.navbar.links) ||
      components.navbar.links.length !== 3
    ) {
      return res.status(400).json({
        error: 'Navbar must have exactly 3 links.',
      });
    }

    const success = writeComponents(components);
    if (success) {
      res.json({
        message: 'Components saved successfully',
        components: components,
      });
    } else {
      res.status(500).json({ error: 'Failed to save components' });
    }
  } catch (error) {
    console.error('Error in saveComponents:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const uploadImageHandler = async (req, res) => {
  try {
    if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_UPLOAD_PRESET) {
      return res.status(500).json({
        error: 'Cloudinary not configured',
        details: 'Please check your .env file and ensure CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_UPLOAD_PRESET are set.',
      });
    }

    if (!req.file) {
      return res.status(400).json({ error: 'No image file provided' });
    }

    if (!req.file.mimetype.startsWith('image/')) {
      return res.status(400).json({ error: 'File must be an image' });
    }

    const result = await uploadImage(req.file.buffer);

    res.json({
      message: 'Image uploaded successfully',
      imageUrl: result.imageUrl,
      publicId: result.publicId,
    });
  } catch (error) {
    console.error('Error uploading image:', error);
    
    let errorMessage = 'Failed to upload image';
    let errorDetails = error.message;

    if (error.message.includes('Invalid API credentials') || error.message.includes('401')) {
      errorMessage = 'Invalid Cloudinary credentials';
      errorDetails = 'Please check your CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET in .env file';
    } else if (error.message.includes('Upload preset') || error.message.includes('preset')) {
      errorMessage = 'Upload preset not found';
      errorDetails = 'Please check your CLOUDINARY_UPLOAD_PRESET in .env file and ensure it exists in Cloudinary dashboard';
    } else if (error.message.includes('Unauthorized') || error.message.includes('403')) {
      errorMessage = 'Unauthorized upload';
      errorDetails = 'Make sure your upload preset is set to "Unsigned" mode in Cloudinary dashboard';
    }

    res.status(500).json({
      error: errorMessage,
      details: errorDetails,
    });
  }
};
