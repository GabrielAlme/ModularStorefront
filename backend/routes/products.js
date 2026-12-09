import { Router } from 'express';
import pool from '../db.js';

const router = Router();

// GET /api/products            all products
// GET /api/products?store_id=1 only one store's products
// router.get('/', async (req, res) => {
//     if (req.query.store_id !== undefined) {
//         const storeId = Number(req.query.store_id);
//         if (!Number.isInteger(storeId)) return res.status(400).json({ error: 'store_id must be a number' });

//         const { rows } = await pool.query(
//             'SELECT * FROM products WHERE store_id = $1 ORDER BY product_id',
//             [storeId]
//         );
//         return res.json(rows);
//     }
    
//     const { rows } = await pool.query('SELECT * FROM products ORDER BY product_id');
//     res.json(rows);
// });

router.get("/", async (req, res) => {
    try {
        const conditions = [];
        const params = [];

        if (req.query.ids) {
            const ids = req.query.ids.split(",").map(Number).filter(Number.isInteger);
            params.push(ids);
            conditions.push(`p.product_id = ANY($${params.length})`);
        }

        if (req.query.onSale === "true") {
            conditions.push("s.sale_price > 0 AND s.sale_price < 100");
        }

        const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

        const { rows } = await pool.query(
            `SELECT p.product_id, p.product_name, p.description, p.price, p.image_url, s.sale_price
             FROM products p
             LEFT JOIN on_sale s ON s.product_id = p.product_id AND s.store_id = 0
             ${where}
             ORDER BY p.product_name`,
            params
        );
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to load products" });
    }
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'id must be a number' });

    const { rows } = await pool.query('SELECT * FROM products WHERE product_id = $1', [id]);
    if (rows.length === 0) return res.status(404).json({ error: 'product not found' });
    res.json(rows[0]);
});

// POST /api/products   body: { store_id, product_name, price, description?, inventory_count? }
router.post('/', async (req, res) => {
    const { store_id, product_name, price, description, inventory_count } = req.body;
    if (!Number.isInteger(store_id) || !product_name || typeof price !== 'number' || price < 0) {
        return res.status(400).json({ error: 'store_id (number), product_name and price (number) are required' });
    }

    const { rows } = await pool.query(
        `INSERT INTO products (store_id, product_name, description, price, inventory_count)
         VALUES ($1, $2, $3, $4, $5) RETURNING *`,
        [store_id, product_name, description ?? null, price, inventory_count ?? 0]
    );
    res.status(201).json(rows[0]);
});

export default router;
