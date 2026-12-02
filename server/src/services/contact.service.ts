import { AppDataSource } from "../database/data-source";
import { ContactMessage } from "../entities";
import { MoreThan } from "typeorm";
import { parseInput } from "../utils/validation";
import { appError, ErrorCode } from "../utils/errors";
import { contactSchema } from "../validators/contact.validator";
import { z } from "zod";

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1 hour

const submitContactSchema = z.object({
  input: contactSchema,
  ip: z.string().min(1, "IP is required"),
});

export const contactService = {
  async submit(rawInput: unknown, ip: string): Promise<ContactMessage> {
    const { input, ip: clientIp } = parseInput(submitContactSchema, { input: rawInput, ip });

    const repo = AppDataSource.getRepository(ContactMessage);
    const windowStart = new Date(Date.now() - RATE_LIMIT_WINDOW_MS);
    const count = await repo.count({
      where: { ip: clientIp, createdAt: MoreThan(windowStart) },
    });

    if (count >= RATE_LIMIT_MAX) {
      throw appError("Too many contact submissions. Try again later.", ErrorCode.RATE_LIMIT_EXCEEDED);
    }

    return repo.save(repo.create({ ...input, ip: clientIp }));
  },
};
