import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
const router = express.Router();

// what's happening in this block of code
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const html_path = path.resolve(__dirname, '../frontend/html');


router.get('/rank_car', async (req, res) => {
    try {
        res.sendFile(path.join(html_path, 'ranking.html'));
    } catch (err) {
        console.error("Error: ", err);
        return res.status(500).json({ error: "Internal server error" });
    }
});



router.get('/', async (req, res) => {
    try {
        res.sendFile(path.join(html_path, 'add_car.html'));
    } catch (err) {
        console.error("Error: ", err);
        return res.status(500).json({ error: "Internal server error" });
    }
});


export default router;
