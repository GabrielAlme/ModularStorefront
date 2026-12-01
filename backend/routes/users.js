import { Router } from 'express';
import pool from '../db.js';
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

router.get("/me/favorites", requireAuth, async (req, res) => {
    try {
        const { rows } = await pool.query(
            "SELECT favorites FROM users WHERE user_id = $1",
            [req.user.id]
        );
        if (rows.length === 0) return res.status(404).json({ error: "User not found" });
        res.json(rows[0].favorites);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to load favorites" });
    }
});

router.put("/me/favorites", requireAuth, async (req, res) => {
    const favorites = req.body.favorites;
    if (!Array.isArray(favorites) || !favorites.every((f) => typeof f === "string") || favorites.length > 100) {
        return res.status(400).json({ error: "Invalid favorites" });
    }
    try {
        const { rowCount } = await pool.query(
            "UPDATE users SET favorites = $1 WHERE user_id = $2",
            [[...new Set(favorites)], req.user.id]
        );
        if (rowCount === 0) return res.status(404).json({ error: "User not found" });
        res.sendStatus(204);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to save favorites" });
    }
});

export default router;