import jwt, { type SignOptions } from "jsonwebtoken";
import type { CookieOptions, Response } from "express";
import { config } from "../config/env";

interface TokenPayload {
  sub: string;
}

export function signToken(userId: number): string {
  const options: SignOptions = { expiresIn: config.jwtExpiresIn as SignOptions["expiresIn"] };
  return jwt.sign({ sub: String(userId) } satisfies TokenPayload, config.jwtSecret, options);
}

/** Returns the user id stored in the token, or null when the token is missing/invalid/expired. */
export function verifyToken(token: string | undefined): number | null {
  if (!token) return null;
  try {
    const payload = jwt.verify(token, config.jwtSecret) as TokenPayload;
    const id = Number(payload.sub);
    return Number.isInteger(id) ? id : null;
  } catch {
    return null;
  }
}

const cookieOptions: CookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: config.isProd,
  path: "/",
};

export function setAuthCookie(res: Response, token: string): void {
  const decoded = jwt.decode(token) as { exp?: number } | null;
  const maxAge = decoded?.exp ? decoded.exp * 1000 - Date.now() : undefined;
  res.cookie(config.authCookieName, token, { ...cookieOptions, maxAge });
}

export function clearAuthCookie(res: Response): void {
  res.clearCookie(config.authCookieName, cookieOptions);
}
