import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { imageUpload } from '../utils/upload.js';
import { uploadImage } from '../controllers/uploadController.js';

const router = express.Router();

router.post('/image', protect, imageUpload.single('image'), uploadImage);

export default router;