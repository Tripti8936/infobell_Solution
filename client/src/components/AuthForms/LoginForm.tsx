import { useState, type FormEvent } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import UiButton from "../ui/UiButton";
import { UiInput } from "../ui/UiInput";
import UiLabel from "../ui/UiLabel";
import { useAuth } from "../../context/AuthContext";
import styles from "./AuthForms.module.css";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const success = await login(email, password);
      if (success) {
        navigate("/");
      } else {
        setError("Invalid email or password");
      }
    } catch {
      setError("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} className={styles.loginForm}>
      <Box>
        <UiLabel htmlFor="email" className={styles.label}>
          Email Address
        </UiLabel>
        <UiInput
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className={styles.input}
          placeholder="Enter your email"
        />
      </Box>

      <Box>
        <UiLabel htmlFor="password" className={styles.label}>
          Password
        </UiLabel>
        <UiInput
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className={styles.input}
          placeholder="Enter your password"
        />
      </Box>

      {error && <Box className={styles.error}>{error}</Box>}

      <UiButton type="submit" className={styles.submit} disabled={isLoading}>
        {isLoading ? "Signing in..." : "Sign In"}
      </UiButton>

      <Box className={styles.footer}>
        <Typography component="p" className={styles.footerText}>
          Don't have an account?{" "}
          <Link component={RouterLink} to="/signup" className={styles.link}>
            Create one here
          </Link>
        </Typography>
      </Box>
    </Box>
  );
}
