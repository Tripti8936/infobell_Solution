import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import SignupForm from "../components/AuthForms/SignupForm";
import styles from "./Pages.module.css";

export default function SignupPage() {
  return (
    <Box className={styles.auth}>
      <Header />
      <Box component="main" className={styles.authMain}>
        <Box className={styles.authWrapLg}>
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
                Create Account
              </Typography>
              <Typography component="p" className={styles.authSubtitle}>
                Join Infobell System & Services
              </Typography>
            </Box>
            <SignupForm />
          </Box>
        </Box>
      </Box>
      <Footer />
    </Box>
  );
}
