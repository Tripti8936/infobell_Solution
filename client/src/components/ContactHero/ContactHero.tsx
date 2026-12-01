import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Typography from "@mui/material/Typography";
import styles from "./ContactHero.module.css";

/** Ported for completeness — commented out on the Contact page, exactly like the original. */
export default function ContactHero() {
  return (
    <Box component="section" className={styles.section}>
      <Box className={styles.container}>
        <Box className={styles.grid}>
          <Box className={styles.copy}>
            <Typography component="h1" className={styles.title}>
              Modern Tools for Modern Commerce
            </Typography>
            <Typography component="p" className={styles.lead}>
              Evolving to Empower
            </Typography>

            <Box className={styles.buttons}>
              <ButtonBase className={styles.button}>SALES</ButtonBase>
              <ButtonBase className={styles.button}>SERVICES</ButtonBase>
            </Box>
          </Box>

          <Box className={styles.media}>
            <Box
              component="img"
              src="/uploads/placeholder.svg?height=400&width=500"
              alt="Modern POS System"
              className={styles.image}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
