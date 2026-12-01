import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import LoginForm from "../components/AuthForms/LoginForm";
import styles from "./Pages.module.css";

export default function LoginPage() {
  return (
    <Box className={styles.auth}>
      <Header />
      <Box component="main" className={styles.authMain}>
        <Box className={styles.authWrapMd}>
          <Box className={styles.authCard}>
            <Box className={styles.authHeader}>
              <Box className={styles.authBadgeRow}>
                <Box className={styles.authBadge}>
                  <Typography component="span" className={styles.authBadgeLetter}>
                    i
                  </Typography>
                </Box>
              </Box>
              <Typography component="h1" className={styles.authTitle}>
                Welcome Back
              </Typography>
              <Typography component="p" className={styles.authSubtitle}>
                Sign in to your Infobell account
              </Typography>
            </Box>
            <LoginForm />
          </Box>
        </Box>
      </Box>
      <Footer />
    </Box>
  );
}
