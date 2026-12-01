import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { cx } from "../../lib/assets";
import styles from "./PageIntro.module.css";

export default function OfferingsHero() {
  return (
    <Box component="section" className={styles.section}>
      <Box className={styles.container}>
        <Typography component="h1" className={styles.title}>
          Our Premium Products
        </Typography>
        <Typography component="p" className={cx(styles.lead, styles.leadOfferings)}>
          Discover our comprehensive range of professional-grade printers, workstations, and computing solutions
        </Typography>
      </Box>
    </Box>
  );
}
