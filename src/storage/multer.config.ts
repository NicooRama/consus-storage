// Multer configuration for file uploads
// Note: This file requires multer to be installed: npm install multer @types/multer

import multer from 'multer';
import { MulterFile } from './storage.interface';

// Memory storage configuration - files are stored in memory as Buffer
const storage = multer.memoryStorage();

// File filter for videos only
const videoFilter = (req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    // Accept only video files
    if (file.mimetype.startsWith('video/')) {
        cb(null, true);
    } else {
        cb(null, false);
    }
};

// Video file upload configuration
export const uploadVideo = multer({
    storage: storage,
    fileFilter: videoFilter,
    limits: {
        fileSize: 150 * 1024 * 1024, // 500MB limit for videos
    }
}).single('file');

// Error handler for multer
export const handleMulterError = (error: any, req: any, res: any, next: any) => {
    if (error instanceof multer.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({ error: 'File too large' });
        }
        if (error.code === 'LIMIT_UNEXPECTED_FILE') {
            return res.status(400).json({ error: 'Unexpected field name' });
        }
    }
    // Handle file type rejection - this will be caught as a general error
    if (error.message && error.message.includes('file')) {
        return res.status(400).json({ error: 'Invalid file type' });
    }
    next(error);
};
