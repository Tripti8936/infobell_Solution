import type { Request, Response } from "express";
import { config } from "../config/env";
import { verifyToken } from "../auth/jwt";
import { authService } from "../services/auth.service";
import type { User } from "../entities";

export interface Context {
  req: Request;
  res: Response;
  /** The signed-in user (from the JWT cookie), or null. */
  user: User | null;
}

export async function buildContext({ req, res }: { req: Request; res: Response }): Promise<Context> {
  const userId = verifyToken(req.cookies?.[config.authCookieName]);
  const user = userId === null ? null : await authService.findById(userId);
  return { req, res, user };
}
