import { MoreThan } from "typeorm";
import { AppDataSource } from "../database/data-source";
import { ContactMessage } from "../entities";
import { appError, ErrorCode } from "../utils/errors";
import { parseInput } from "../utils/validation";
import { contactSchema, submitterIpSchema } from "../validators/contact.validator";

const RATE_LIMIT_MAX_SUBMISSIONS = 5;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const RATE_LIMIT_WINDOW_SECONDS = RATE_LIMIT_WINDOW_MS / 1000;

export const contactService = {
  async submit(rawInput: unknown, rawIp: unknown): Promise<ContactMessage> {
    const input = parseInput(contactSchema, rawInput);
    const ip = parseInput(submitterIpSchema, rawIp);

    return AppDataSource.transaction(async (manager) => {
      // Serialize submissions from the same IP so concurrent requests cannot exceed the limit.
      await manager.query("SELECT pg_advisory_xact_lock(hashtext($1))", [ip]);

      const repo = manager.getRepository(ContactMessage);
      const windowStart = new Date(Date.now() - RATE_LIMIT_WINDOW_MS);
      const recentCount = await repo.count({
        where: { ipAddress: ip, createdAt: MoreThan(windowStart) },
      });

      if (recentCount >= RATE_LIMIT_MAX_SUBMISSIONS) {
        throw appError("Too many contact submissions. Please try again later.", ErrorCode.RATE_LIMITED, {
          retryAfterSeconds: RATE_LIMIT_WINDOW_SECONDS,
        });
      }

      return repo.save(repo.create({ ...input, ipAddress: ip }));
    });
  },
};
