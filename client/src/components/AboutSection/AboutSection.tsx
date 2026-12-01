import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { cx } from "../../lib/assets";
import styles from "./AboutSection.module.css";

function Strong({ children }: { children: string }) {
  return (
    <Typography component="strong" className={styles.strong}>
      {children}
    </Typography>
  );
}

export default function AboutSection() {
  return (
    <Box component="section" className={styles.section}>
      <Box className={styles.inner}>
        <Typography component="h2" className={styles.title}>
          ABOUT US
        </Typography>
        <Box className={cx(styles.divider, styles.dividerLg)} />

        <Box className={styles.body}>
          <Typography component="p" className={styles.paragraph}>
            <Strong>Infobell System & Services Pvt. Ltd.</Strong> is a dynamic and customer-centric company specializing
            in a wide range of sales and services. We provide innovative solutions tailored to meet the unique needs of
            our clients across various industries. Our goal is to enhance business operations and efficiency by offering
            top-quality products, services, and support.
          </Typography>

          <Typography component="p" className={styles.paragraph}>
            At <Strong>Infobell System & Services Pvt. Ltd.</Strong>, we are committed to delivering cutting-edge{" "}
            <Strong>technology solutions</Strong>, backed by an experienced team dedicated to providing exceptional
            customer service. From <Strong>sales</Strong> to <Strong>maintenance</Strong>, our comprehensive service
            offerings ensure that our clients achieve maximum value and success.
          </Typography>

          <Typography component="p" className={styles.paragraph}>
            Whether you need expert advice, installation services, or ongoing support, we are here to help you navigate
            the complex world of technology with ease. With a focus on quality, reliability, and customer satisfaction,
            we aim to become your trusted partner in achieving long-term business growth.
          </Typography>
        </Box>

        <Box className={styles.values}>
          <Typography component="h3" className={styles.valuesTitle}>
            Core Values
          </Typography>
          <Box className={cx(styles.divider, styles.dividerMd)} />
          <Box className={styles.valuesBody}>
            <Typography component="p" className={cx(styles.paragraph, styles.mb4)}>
              Our values inspire us to deliver excellence, prioritize people, and embrace innovation.
            </Typography>
            <Typography component="p" className={styles.paragraph}>
              We believe in building lasting relationships through trust, quality, and service.
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
