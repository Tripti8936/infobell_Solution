import { Link as RouterLink } from "react-router-dom";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Typography from "@mui/material/Typography";
import {
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  TwitterIcon,
} from "../icons/icons";
import { cx } from "../../lib/assets";
import styles from "./Footer.module.css";

type Accent = "blue" | "green" | "purple";

const LINK_COLUMNS: { title: string; accent: Accent; links: { label: string; href: string }[] }[] = [
  {
    title: "About Us",
    accent: "blue",
    links: [
      { label: "Our Core Values", href: "/about" },
      { label: "Quality Policy", href: "/about" },
      { label: "Directors and Management", href: "/about" },
      { label: "Why INFOBELL Services", href: "/about" },
      { label: "Brands We Service", href: "/our-customers" },
      { label: "Testimonials", href: "/our-customers" },
      { label: "E-waste Policy", href: "/about" },
    ],
  },
  {
    title: "Services",
    accent: "green",
    links: [
      { label: "Warranty Support", href: "/services" },
      { label: "L4 Repairs", href: "/services" },
      { label: "Help Desk Services", href: "/services" },
      { label: "RMS Services", href: "/services" },
      { label: "Spare Parts Management", href: "/services" },
      { label: "Facility Management", href: "/services" },
    ],
  },
  {
    title: "Contact Us",
    accent: "purple",
    links: [
      { label: "Get In Touch", href: "/contact" },
      { label: "Infobell Service Centers", href: "/contact" },
    ],
  },
];

const hoverClass: Record<Accent, string> = {
  blue: styles.hoverBlue,
  green: styles.hoverGreen,
  purple: styles.hoverPurple,
};
const dotClass: Record<Accent, string> = {
  blue: styles.dotBlue,
  green: styles.dotGreen,
  purple: styles.dotPurple,
};

export default function Footer() {
  return (
    <Box component="footer" className={styles.footer}>
      <Box className={styles.glow} />
      <Box className={styles.stripes} />

      <Box className={styles.inner}>
        {/* Top section */}
        <Box className={styles.topGrid}>
          <Box className={styles.col}>
            <Box className={styles.brandRow}>
              <Box className={styles.brandBadge}>
                <Typography component="span" className={styles.brandBadgeLetter}>
                  I
                </Typography>
              </Box>
              <Typography component="h3" className={cx(styles.gradientTitle, styles.titleBlue)}>
                About Infobell System & Services
              </Typography>
            </Box>
            <Typography component="p" className={styles.aboutText}>
              Infobell System & Services Private Limited, is a service provider in the field of IT, telecom, Security
              Surveillance, Home Automation and other areas.
            </Typography>
          </Box>

          <Box className={styles.col}>
            <Typography component="h3" className={cx(styles.gradientTitle, styles.titleGreen)}>
              Get In Touch
            </Typography>
            <Box className={styles.contactList}>
              <Box className={styles.glassRow}>
                <Box className={cx(styles.iconCircle, styles.circleBlue)}>
                  <MailIcon className={cx(styles.smallIcon, styles.iconBlue400)} />
                </Box>
                <Link href="mailto:support@Infobell.co.in" className={styles.mailLink}>
                  support@Infobell.co.in
                </Link>
              </Box>
              <Box className={styles.glassRow}>
                <Box className={cx(styles.iconCircle, styles.circleGreen)}>
                  <ClockIcon className={cx(styles.smallIcon, styles.iconGreen400)} />
                </Box>
                <Typography component="span" className={styles.mutedText}>
                  Service Center Timings: 10 am to 5 pm
                </Typography>
              </Box>
            </Box>
          </Box>

          <Box className={styles.col}>
            <Typography component="h3" className={cx(styles.gradientTitle, styles.titlePurple)}>
              Find Us
            </Typography>
            <Box className={styles.socialRow}>
              <Box className={cx(styles.social, styles.socialFacebook)}>
                <FacebookIcon className={styles.socialIcon} />
              </Box>
              <Box className={cx(styles.social, styles.socialTwitter)}>
                <TwitterIcon className={styles.socialIcon} />
              </Box>
              <Box className={cx(styles.social, styles.socialInstagram)}>
                <InstagramIcon className={styles.socialIcon} />
              </Box>
              <Box className={cx(styles.social, styles.socialLinkedin)}>
                <LinkedinIcon className={styles.socialIcon} />
              </Box>
            </Box>
            <Box className={styles.addressCard}>
              <Box className={cx(styles.iconCircle, styles.circleRed)}>
                <MapPinIcon className={cx(styles.smallIcon, styles.iconRed400)} />
              </Box>
              <Box className={styles.mutedText}>
                <Typography component="p" className={styles.addressName}>
                  Infobell System & Services Pvt. Ltd
                </Typography>
                <Typography component="p"> 1st Floor, Bappa Complex, Arjunganj, Ahmamau, Lucknow, Uttar Pradesh,</Typography>
                <Typography component="p">Pin code: 226002</Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Bottom section */}
        <Box className={styles.bottom}>
          <Box className={styles.linksGrid}>
            {LINK_COLUMNS.map((column) => (
              <Box key={column.title}>
                <Typography component="h4" className={styles.linksTitle}>
                  {column.title}
                </Typography>
                <List disablePadding className={styles.linksList}>
                  {column.links.map((link) => (
                    <ListItem key={link.label} disablePadding className={styles.linkItem}>
                      <Link
                        component={RouterLink}
                        to={link.href}
                        className={cx(styles.footLink, hoverClass[column.accent])}
                      >
                        <Box component="span" className={cx(styles.dot, dotClass[column.accent])} />
                        {link.label}
                      </Link>
                    </ListItem>
                  ))}
                </List>
              </Box>
            ))}
          </Box>

          <Box className={styles.copyrightWrap}>
            <Box className={styles.copyrightBox}>
              <Typography component="p" className={styles.copyright}>
                © {new Date().getFullYear()}{" "}
                <Typography component="span" className={styles.copyrightName}>
                  Infobell System & Services Pvt. Ltd.
                </Typography>{" "}
                All rights reserved.
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
