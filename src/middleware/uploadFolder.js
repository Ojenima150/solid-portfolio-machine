import multer from 'multer';
import path from 'path';
import fs from 'fs';

const folderStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const folderName = req.body.projectName.replace(/\s+/g, '_');

    // Change the folder path here
    const uploadPath = path.join('uploads/workfolders', folderName);
    fs.mkdirSync(uploadPath, { recursive: true });
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  }
});


export const uploadFolder = multer({ storage: folderStorage });
