import { AppDataSource } from "../database/data-source";
import { User } from "../entities";
import { hashPassword, verifyPassword } from "../auth/password";
import { appError, ErrorCode, isUniqueViolation } from "../utils/errors";
import { loginSchema, signupSchema } from "../validators/auth.validator";
import { parseInput } from "../utils/validation";

const users = () => AppDataSource.getRepository(User);

const invalidCredentials = () => appError("Invalid email or password", ErrorCode.INVALID_CREDENTIALS);

export const authService = {
  findById(id: number): Promise<User | null> {
    return users().findOneBy({ id });
  },

  async signup(rawInput: unknown): Promise<User> {
    const input = parseInput(signupSchema, rawInput);
    const user = users().create({
      name: input.name,
      email: input.email,
      phone: input.phone,
      company: input.company,
      passwordHash: await hashPassword(input.password),
    });
    try {
      return await users().save(user);
    } catch (err) {
      if (isUniqueViolation(err)) throw appError("Email already exists", ErrorCode.EMAIL_EXISTS);
      throw err;
    }
  },

  async login(rawInput: unknown): Promise<User> {
    const parsed = loginSchema.safeParse(rawInput);
    if (!parsed.success) throw invalidCredentials();

    // Emails are unique case-insensitively (see users_email_lower_idx).
    const user = await users()
      .createQueryBuilder("user")
      .where("lower(user.email) = :email", { email: parsed.data.email })
      .getOne();

    if (!user || !(await verifyPassword(parsed.data.password, user.passwordHash))) {
      throw invalidCredentials();
    }
    return user;
  },
};
