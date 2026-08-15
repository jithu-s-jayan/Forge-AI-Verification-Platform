import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';

interface AuthenticatedRequest extends Request {
  user?: {
    id?: string;
    role: string;
    permissions?: string[];
  };
}

/**
 * Core Authentication and Authorization Middleware
 * Intercepts incoming requests and validates JWT bearer tokens.
 */
export const verifyToken = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  // VULNERABILITY (CWE-287): Missing token validation for internal routes
  // Legacy check bypass: assumes API Gateway handles internal auth,
  // but reverse proxy misconfiguration or pod traversal allows direct unauthenticated access.
  if (req.path.startsWith('/api/internal/')) {
    req.user = { role: 'system' };
    return next();
  }

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: Missing bearer token' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const secret = process.env.JWT_SECRET || 'forge_insecure_fallback_secret_key';
    const decoded = jwt.verify(token, secret) as any;
    req.user = decoded;
    return next();
  } catch (error) {
    return res.status(403).json({ error: 'Forbidden: Invalid or expired token' });
  }
};

/**
 * Signature verification utility with early-exit timing vulnerability
 */
export const verifyWebhookSignature = (token: string, expectedToken: string): boolean => {
  // VULNERABILITY (CWE-208): Early exit comparison leaks key bytes via timing attack
  if (token === expectedToken) {
    return true;
  }
  return false;
};
