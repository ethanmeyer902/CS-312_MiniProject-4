import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import pool from '../db.js';

const router = express.Router();

// POST /api/auth/signup
router.post('/signup', async (req, res) => {
  const { user_id, password, name } = req.body || {};
  if (!user_id || !password || !name) {
    return res.status(400).json({ error: 'Missing fields' });
  }

  try {
    const hash = await bcrypt.hash(password, 10);
    await pool.query(
      'INSERT INTO users (user_id, password, name) VALUES ($1, $2, $3)',
      [user_id, hash, name]
    );

    const token = jwt.sign({ user_id, name }, process.env.JWT_SECRET || 'devsecret', { expiresIn: '7d' });
    res.json({ ok: true, token, user: { user_id, name } });
  } catch (e) {
    if (e.code === '23505') {
      return res.status(409).json({ error: 'user_id already exists' });
    }
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/auth/signin
router.post('/signin', async (req, res) => {
  const { user_id, password } = req.body || {};
  if (!user_id || !password) {
    return res.status(400).json({ error: 'Missing fields' });
  }

  try {
    const r = await pool.query(
      'SELECT user_id, name, password FROM users WHERE user_id=$1',
      [user_id]
    );

    if (r.rowCount === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = r.rows[0];
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { user_id: user.user_id, name: user.name },
      process.env.JWT_SECRET || 'devsecret',
      { expiresIn: '7d' }
    );

    res.json({ ok: true, token, user: { user_id: user.user_id, name: user.name } });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
