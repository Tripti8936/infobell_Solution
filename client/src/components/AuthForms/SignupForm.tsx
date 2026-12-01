import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import UiButton from "../ui/UiButton";
import { UiInput } from "../ui/UiInput";
import UiLabel from "../ui/UiLabel";
import { useAuth } from "../../context/AuthContext";
import styles from "./AuthForms.module.css";

const FIELDS = [
  { name: "name", label: "Full Name", type: "text", required: true, placeholder: "Enter your full name" },
  { name: "email", label: "Email Address", type: "email", required: true, placeholder: "Enter your email" },
  { name: "phone", label: "Phone Number", type: "tel", required: true, placeholder: "Enter your phone number" },
  { name: "company", label: "Company", type: "text", required: false, placeholder: "Enter your company name" },
  {
    name: "password",
    label: "Password",
    type: "password",
    required: true,
    placeholder: "Create a password (min. 6 characters)",
  },
  {
    name: "confirmPassword",
    label: "Confirm Password",
    type: "password",
    required: true,
    placeholder: "Confirm your password",
  },
] as const;

type FormState = Record<(typeof FIELDS)[number]["name"], string>;

export default function SignupForm() {
  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    company: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }

    setIsLoading(true);

    try {
      const success = await signup(formData);
      if (success) {
        navigate("/");
      } else {
        setError("Email already exists");
      }
    } catch {
      setError("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} className={styles.signupForm}>
      <Box className={styles.fields}>
        {FIELDS.map((field) => (
          <Box key={field.name}>
            <UiLabel htmlFor={field.name} className={styles.label}>
              {field.label}
              {field.name === "company" && (
                <>
                  {" "}
                  <Typography component="span" className={styles.optional}>
                    (Optional)
                  </Typography>
                </>
              )}
            </UiLabel>
            <UiInput
              id={field.name}
              name={field.name}
              type={field.type}
              value={formData[field.name]}
              onChange={handleChange}
              required={field.required}
              className={styles.input}
              placeholder={field.placeholder}
            />
          </Box>
        ))}
      </Box>

      {error && <Box className={styles.error}>{error}</Box>}

      <UiButton type="submit" className={styles.submit} disabled={isLoading}>
        {isLoading ? "Creating Account..." : "Create Account"}
      </UiButton>

      <Box className={styles.footer}>
        <Typography component="p" className={styles.footerText}>
          Already have an account?{" "}
          <Link component={RouterLink} to="/login" className={styles.link}>
            Sign in here
          </Link>
        </Typography>
      </Box>
    </Box>
  );
}
