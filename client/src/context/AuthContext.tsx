import { createContext, useContext, type ReactNode } from "react";
import { ApolloError, useApolloClient, useMutation, useQuery } from "@apollo/client";
import {
  LOGIN_MUTATION,
  LOGOUT_MUTATION,
  ME_QUERY,
  SIGNUP_MUTATION,
  type SignupInput,
  type User,
} from "../graphql/operations";

export interface SignupFormData extends SignupInput {
  confirmPassword?: string;
}

interface AuthContextType {
  user: User | null;
  /** Resolves true on success, false for wrong email/password. */
  login: (email: string, password: string) => Promise<boolean>;
  /** Resolves true on success, false when the email already exists. */
  signup: (userData: SignupFormData) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function hasCode(err: unknown, code: string): boolean {
  return err instanceof ApolloError && err.graphQLErrors.some((e) => e.extensions?.code === code);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const client = useApolloClient();
  const { data, loading } = useQuery(ME_QUERY, { fetchPolicy: "cache-and-network" });
  const [loginMutation] = useMutation(LOGIN_MUTATION);
  const [signupMutation] = useMutation(SIGNUP_MUTATION);
  const [logoutMutation] = useMutation(LOGOUT_MUTATION);

  const setUser = (user: User | null) => client.writeQuery({ query: ME_QUERY, data: { me: user } });

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const result = await loginMutation({ variables: { email, password } });
      setUser(result.data?.login.user ?? null);
      return Boolean(result.data?.login.user);
    } catch (err) {
      if (hasCode(err, "INVALID_CREDENTIALS")) return false;
      throw err;
    }
  };

  const signup = async ({ name, email, phone, company, password }: SignupFormData): Promise<boolean> => {
    try {
      const result = await signupMutation({
        variables: { input: { name, email, phone, company: company || null, password } },
      });
      setUser(result.data?.signup.user ?? null);
      return Boolean(result.data?.signup.user);
    } catch (err) {
      if (hasCode(err, "EMAIL_EXISTS")) return false;
      throw err;
    }
  };

  const logout = () => {
    setUser(null);
    logoutMutation().catch((err) => console.error("Logout error:", err));
  };

  return (
    <AuthContext.Provider value={{ user: data?.me ?? null, login, signup, logout, isLoading: loading && !data }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
