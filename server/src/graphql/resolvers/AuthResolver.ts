import { Arg, Ctx, Mutation, Query, Resolver } from "type-graphql";
import { User } from "../../entities";
import { authService } from "../../services/auth.service";
import { clearAuthCookie, setAuthCookie, signToken } from "../../auth/jwt";
import { AuthPayload } from "../types/AuthPayload";
import { SignupInput } from "../types/inputs";
import type { Context } from "../context";

function startSession(ctx: Context, user: User): AuthPayload {
  setAuthCookie(ctx.res, signToken(user.id));
  return { user };
}

@Resolver()
export class AuthResolver {
  @Query(() => User, { nullable: true, description: "The signed-in user, or null." })
  me(@Ctx() ctx: Context): User | null {
    return ctx.user;
  }

  @Mutation(() => AuthPayload)
  async signup(@Arg("input", () => SignupInput) input: SignupInput, @Ctx() ctx: Context): Promise<AuthPayload> {
    return startSession(ctx, await authService.signup(input));
  }

  @Mutation(() => AuthPayload)
  async login(
    @Arg("email", () => String) email: string,
    @Arg("password", () => String) password: string,
    @Ctx() ctx: Context,
  ): Promise<AuthPayload> {
    return startSession(ctx, await authService.login({ email, password }));
  }

  @Mutation(() => Boolean)
  logout(@Ctx() ctx: Context): boolean {
    clearAuthCookie(ctx.res);
    return true;
  }
}
