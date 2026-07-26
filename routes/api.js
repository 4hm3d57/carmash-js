import express from 'express';
const router = express.Router();
import { add_car, get_cars } from '../controllers/cars.js';
import { get_matchup_images, vote } from '../controllers/rank.js';
import { uploadImage } from '../utils/upload.js';


router.post('/add_car', uploadImage.single('image_url'), async (req, res) => {
    const { car_name } = req.body;

    const image_url = `/uploads/images/${req.file.filename}`;

    try {
        await add_car({
            car_name,
            image_url
        });

        res.redirect(301, '/add_car');
    } catch (err) {
        console.error("Error: ", err);
        return res.status(500).json({ error: "Internal server error" });
    }
});

router.get('/get_cars', async (req, res) => {
    try {
        const cars = await get_cars();
        return res.status(200).json(cars);
    } catch (err) {
        console.error("Error: ", err);
        return res.status(500).json({ error: "Failed to fetch leaderboard" });
    }
})


router.get('/matchup', async (req, res) => {
    try {
        const matchup = await get_matchup_images();
        res.status(200).json(matchup);
    } catch (err) {
        console.error("Error: ", err);
        return res.status(500).json({ error: "Internal server error" });
    }
});


router.post('/vote', async (req, res) => {
    const { winner_id, loser_id } = req.body;

    try {
        const result = await vote({ winner_id, loser_id });
        res.status(200).json({
            message: "vote procedure done successfully",
            ...result
        });
    } catch (err) {
        console.error("Error: ", err);
        return res.status(500).json({ error: "Internal server error" });
    }
})



export default router;
