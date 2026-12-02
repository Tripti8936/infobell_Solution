import { Link as RouterLink } from "react-router-dom";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import UiButton from "../components/ui/UiButton";
import styles from "./NotFound.module.css";

export default function NotFound() {
  return (
    <Box className={styles.page}>
      <Header />

      <Box component="main" className={styles.main}>
        <Box className={styles.container}>
          <Typography component="p" className={styles.code}>
            404
          </Typography>
          <Typography component="h1" className={styles.title}>
            Page not found
          </Typography>
          <Typography component="p" className={styles.message}>
            We couldn&apos;t find the page you&apos;re looking for. It may have been moved or the URL may be incorrect.
          </Typography>
          <Link component={RouterLink} to="/" className={styles.action}>
            <UiButton>Back to Home</UiButton>
          </Link>
        </Box>
      </Box>

      <Footer />
    </Box>
  );
}
