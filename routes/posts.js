import express from 'express';
import pool from '../db.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// GET /api/posts
router.get('/', async (_req, res) => {
  try {
    const r = await pool.query(`
      SELECT
        blog_id         AS id,
        title,
        body,
        creator_user_id AS owner_user_id,
        date_created    AS created_at,
        creator_name
      FROM blogs
      ORDER BY date_created DESC
    `);
    res.json(r.rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message }); 
  }
});

// POST /api/posts
router.post('/', auth, async (req, res) => {
  const { title, body } = req.body || {};
  if (!title || !body) return res.status(400).json({ error: 'Missing fields' });

  try {
    const r = await pool.query(`
      INSERT INTO blogs (title, body, creator_user_id, creator_name)
      VALUES ($1, $2, $3, $4)
      RETURNING
        blog_id         AS id,
        title,
        body,
        creator_user_id AS owner_user_id,
        date_created    AS created_at,
        creator_name
    `, [title, body, req.user.user_id, req.user.name]);

    res.status(201).json(r.rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

// PUT /api/posts/:id
router.put('/:id', auth, async (req, res) => {
  const { id } = req.params;
  const { title, body } = req.body || {};

  try {
    const own = await pool.query('SELECT creator_user_id FROM blogs WHERE blog_id=$1', [id]);
    if (own.rowCount === 0) return res.status(404).json({ error: 'Not found' });
    if (own.rows[0].creator_user_id !== req.user.user_id) {
      return res.status(403).json({ error: 'Not your post' });
    }

    const r = await pool.query(`
      UPDATE blogs
      SET title=$1, body=$2
      WHERE blog_id=$3
      RETURNING
        blog_id         AS id,
        title,
        body,
        creator_user_id AS owner_user_id,
        date_created    AS created_at,
        creator_name
    `, [title, body, id]);

    res.json(r.rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/posts/:id
router.delete('/:id', auth, async (req, res) => {
  const { id } = req.params;
  try {
    const own = await pool.query('SELECT creator_user_id FROM blogs WHERE blog_id=$1', [id]);
    if (own.rowCount === 0) return res.status(404).json({ error: 'Not found' });
    if (own.rows[0].creator_user_id !== req.user.user_id) {
      return res.status(403).json({ error: 'Not your post' });
    }

    await pool.query('DELETE FROM blogs WHERE blog_id=$1', [id]);
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
