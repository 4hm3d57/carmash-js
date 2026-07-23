import express from 'express';
const router = express.Router();
import { add_car } from '../controllers/cars.js';
import { uploadImage } from '../utils/upload.js';


router.post('/add_car', uploadImage.single('image_url'), async (req, res) => {
    const { car_name } = req.body;

    const image_url = `/uploads/images/${req.file.filename}`;

    try {
        await add_car({
            car_name,
            image_url
        });

        res.status(201).json({
            message: 'Car image added successfully!'
        });

    } catch (err) {
        console.error("Error: ", err);
        return res.status(500).json({ error: "Internal server error" });
    }
})



export default router;
