import type { AuthChecker } from "type-graphql";
import type { Context } from "./context";

/** Backs the @Authorized() decorator: allows the field only for signed-in users. */
export const authChecker: AuthChecker<Context> = ({ context }) => context.user !== null;
