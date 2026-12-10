import express, { Router } from 'express';
import { v2 as cloudinary } from 'cloudinary';
import { requireAuth } from '../middleware/requireAuth.js';

const imageRouter = Router();

const MAX_BYTES = 2 * 1024 * 1024;
const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/gif', 'image/webp'];

function detectType(buf) {
    if (buf.length >= 8 && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'image/png';
    if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'image/jpeg';
    if (buf.length >= 6 && ['GIF87a', 'GIF89a'].includes(buf.subarray(0, 6).toString('latin1'))) return 'image/gif';
    if (buf.length >= 12 && buf.subarray(0, 4).toString('latin1') === 'RIFF' && buf.subarray(8, 12).toString('latin1') === 'WEBP') return 'image/webp';
    return null;
}

function uploadToCloudinary(buffer, folder) {
    return new Promise((resolve, reject) => {
        cloudinary.uploader
            .upload_stream({ folder, resource_type: 'image' }, (err, result) =>
                err ? reject(err) : resolve(result))
            .end(buffer);
    });
}

// POST /api/images
imageRouter.post('/', requireAuth, express.raw({ type: ALLOWED_TYPES, limit: MAX_BYTES }), async (req, res) => {
    try {
        if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
            return res.status(415).json({ error: 'Send a PNG, JPG, GIF or WebP image' });
        }
        if (!detectType(req.body)) {
            return res.status(400).json({ error: 'That file is not a valid image' });
        }

        const result = await uploadToCloudinary(req.body, `stores/${req.user.id}`);
        res.status(201).json({ url: result.secure_url, publicId: result.public_id });
    } catch (err) {
        console.error('Image upload failed:', err);
        res.status(500).json({ error: 'Upload failed' });
    }
});

// DELETE /api/images   body: { publicId }
imageRouter.delete('/', requireAuth, express.json(), async (req, res) => {
    try {
        const { publicId } = req.body ?? {};
        // only allow deleting files inside this user's own folder
        if (typeof publicId !== 'string' || !publicId.startsWith(`stores/${req.user.id}/`)) {
            return res.sendStatus(403);
        }
        await cloudinary.uploader.destroy(publicId);
        res.sendStatus(204);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to delete image' });
    }
});

imageRouter.use((err, req, res, next) => {
    if (err.type === 'entity.too.large') return res.status(413).json({ error: 'Image is too large (2 MB maximum)' });
    next(err);
});

export default imageRouter;