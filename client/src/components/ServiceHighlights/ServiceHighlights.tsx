import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { cx } from "../../lib/assets";
import styles from "./ServiceHighlights.module.css";

const services = [
  {
    icon: "🖥️",
    title: "POS Systems",
    description: "Modern point-of-sale solutions for retail and hospitality businesses",
    color: styles.iconPrimary,
  },
  {
    icon: "🖨️",
    title: "Printing Solutions",
    description: "Professional printing equipment for labels, receipts, and documents",
    color: styles.iconAccent,
  },
  {
    icon: "📱",
    title: "Mobile Integration",
    description: "Seamless mobile connectivity for modern business operations",
    color: styles.iconGreen,
  },
  {
    icon: "🔧",
    title: "Technical Support",
    description: "24/7 expert support and maintenance for all your systems",
    color: styles.iconPurple,
  },
];

export default function ServiceHighlights() {
  return (
    <Box component="section" className={styles.section}>
      <Box className={styles.container}>
        <Box className={styles.header}>
          <Typography component="h2" className={styles.title}>
            Our Core Services
          </Typography>
          <Typography component="p" className={styles.lead}>
            Comprehensive technology solutions designed to empower your business growth
          </Typography>
          <Box className={styles.rule} />
        </Box>

        <Box className={styles.grid}>
          {services.map((service) => (
            <Box key={service.title} className={styles.card}>
              <Box className={cx(styles.icon, service.color)}>{service.icon}</Box>
              <Typography component="h3" className={styles.cardTitle}>
                {service.title}
              </Typography>
              <Typography component="p" className={styles.cardText}>
                {service.description}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
