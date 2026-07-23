import multer from 'multer';
import path from 'path';


const storage = multer.diskStorage({
    // images destination
    destination: (req, file, cb) => {
        const image_destination = 'frontend/uploads/images'
        cb(null, image_destination);
    },

    // filename
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.random(Math.random() * 1E9);
        cb(null, 'image-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        cb(null, true);
    } else {
        cb(new Error("Only image files are allowed"), false);
    }
}


export const uploadImage = multer({
    storage: storage,
    fileFilter: fileFilter
});

