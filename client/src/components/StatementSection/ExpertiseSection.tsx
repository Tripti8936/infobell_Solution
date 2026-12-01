import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { cx } from "../../lib/assets";
import styles from "./StatementSection.module.css";

export default function ExpertiseSection() {
  return (
    <Box component="section" className={cx(styles.section, styles.bgStone)}>
      <Box className={styles.container}>
        <Box className={styles.row}>
          <Box className={styles.left}>
            <Box className={styles.headingWrap}>
              <Typography component="h2" className={styles.heading}>
                <Typography component="span" className={cx(styles.highlight, styles.highlightGreen)}>
                  EXPERTISE
                </Typography>
                <br />
                ACROSS
                <br />
                SEGMENTS
              </Typography>
              <Box className={cx(styles.bar, styles.barGreen)} />
            </Box>
          </Box>

          <Box className={styles.right}>
            <Box className={styles.body}>
              <Typography component="p" className={styles.paragraph}>
                In addition to our legacy products, where we continue to be market leaders, we have also added a range
                of services covering the entire spectrum of after sales service and e-waste management.
              </Typography>

              <Typography component="p" className={styles.paragraph}>
                With our century-old legacy of quality and trust and over two decades of expertise in developing
                cutting-edge technology products and services – we are poised to deliver need of the hour solutions that
                span across geographies and categories.
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
