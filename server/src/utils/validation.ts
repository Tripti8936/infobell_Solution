import type { z } from "zod";
import { appError, ErrorCode } from "./errors";

/** Validates input with a zod schema; throws a BAD_USER_INPUT GraphQL error on failure. */
export function parseInput<T extends z.ZodTypeAny>(schema: T, input: unknown): z.infer<T> {
  const result = schema.safeParse(input);
  if (!result.success) {
    const message = result.error.issues[0]?.message ?? "Invalid input";
    throw appError(message, ErrorCode.BAD_USER_INPUT, { issues: result.error.issues });
  }
  return result.data;
}
