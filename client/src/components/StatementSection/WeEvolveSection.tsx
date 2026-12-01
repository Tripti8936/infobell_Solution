import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { cx } from "../../lib/assets";
import styles from "./StatementSection.module.css";

export default function WeEvolveSection() {
  return (
    <Box component="section" className={cx(styles.section, styles.bgWhite)}>
      <Box className={styles.container}>
        <Box className={styles.row}>
          <Box className={styles.left}>
            <Box className={styles.headingWrap}>
              <Typography component="h2" className={styles.heading}>
                WE
                <br />
                <Typography component="span" className={cx(styles.highlight, styles.highlightBlue)}>
                  EVOLVE TO
                </Typography>
                <br />
                EMPOWER
              </Typography>
              <Box className={cx(styles.bar, styles.barBlue)} />
            </Box>
          </Box>

          <Box className={styles.right}>
            <Box className={styles.body}>
              <Typography component="p" className={styles.paragraph}>
                The world as we see it is evolving, with new opportunities and fresh challenges transforming at every
                turn. We look forward to each day with an optimistic outlook and a positive attitude, ready to take on
                any challenges with powerful ideas – from our early days to the present where we have grown to provide
                solutions to the electronics industry.
              </Typography>

              <Typography component="p" className={styles.paragraph}>
                This mindset has helped us anticipate and adapt to new developments. As our customers navigate the
                shape-shifting world of commerce, we stand by them, ever ready to transform and offer up-to-date
                support.
              </Typography>

              <Typography component="p" className={styles.tagline}>
                We call this Infinite Evolution.
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
