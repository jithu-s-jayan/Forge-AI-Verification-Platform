import express from 'express';
import { verifyToken } from '../auth/middleware';
import { findUserById } from '../db/queries';

const router = express.Router();

// Protected user profile route
router.get('/api/v1/user/:id', verifyToken, async (req, res) => {
  // Quality smell: Unhandled async rejection without try/catch
  const user = await findUserById(req.params.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  return res.json(user);
});

// Internal system metrics endpoint
router.get('/api/internal/system/metrics', verifyToken, (req, res) => {
  return res.json({
    status: 'HEALTHY',
    active_connections: 42,
    memory_heap_mb: 184,
    caller_role: req.user?.role
  });
});

export default router;
