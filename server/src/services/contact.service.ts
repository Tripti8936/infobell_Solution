import { AppDataSource } from "../database/data-source";
import { ContactMessage } from "../entities";
import { parseInput } from "../utils/validation";
import { contactSchema } from "../validators/contact.validator";

export const contactService = {
  async submit(rawInput: unknown): Promise<ContactMessage> {
    const input = parseInput(contactSchema, rawInput);
    const repo = AppDataSource.getRepository(ContactMessage);
    return repo.save(repo.create(input));
  },
};
