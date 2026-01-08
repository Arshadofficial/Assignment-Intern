import express from 'express';
import multer from 'multer';
import {
  getComponents,
  saveComponents,
  uploadImageHandler,
} from '../controllers/componentController.js';

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

router.get('/components', getComponents);
router.post('/components', saveComponents);
router.post('/upload', upload.single('image'), uploadImageHandler);

export default router;
