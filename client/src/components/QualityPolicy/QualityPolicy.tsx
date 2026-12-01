import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import styles from "./QualityPolicy.module.css";

export default function QualityPolicy() {
  return (
    <Box component="section" className={styles.section}>
      <Box className={styles.inner}>
        <Typography component="h2" className={styles.title}>
          Quality Policy
        </Typography>
        <Box className={styles.divider} />

        <Typography component="blockquote" className={styles.quote}>
          "TO BE THE CUSTOMER'S MOST TRUSTED CHOICE BY DELIVERING HIGH QUALITY SALES AND SERVICE SOLUTIONS WITH
          RELIABILITY, INNOVATION, AND EXCELLENCE. WE STRIVE FOR CONTINUOUS IMPROVEMENT TO EXCEED EXPECTATIONS AND BUILD
          LONG-TERM RELATIONSHIPS."
        </Typography>
      </Box>
    </Box>
  );
}
