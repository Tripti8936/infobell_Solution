import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import SvgIcon from "@mui/material/SvgIcon";
import Typography from "@mui/material/Typography";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import { cx } from "../lib/assets";
import styles from "./Services.module.css";

/** The original's inline heroicons-style SVGs (stroke, 24×24), rendered through MUI SvgIcon. */
function StrokeIcon({ className, children }: { className: string; children: ReactNode }) {
  return (
    <SvgIcon className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor">
      {children}
    </SvgIcon>
  );
}

const strokeProps = { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2 } as const;

const EXPECT = [
  {
    title: "Technical Support",
    text: "24/7 technical assistance and troubleshooting",
    bg: styles.bgBlue100,
    paths: [
      "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z",
      "M15 12a3 3 0 11-6 0 3 3 0 016 0z",
    ],
  },
  {
    title: "Maintenance",
    text: "Regular maintenance and system optimization",
    bg: styles.bgGreen100,
    paths: ["M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"],
  },
  {
    title: "Installation",
    text: "Professional installation and setup services",
    bg: styles.bgPurple100,
    paths: ["M13 10V3L4 14h7v7l9-11h-7z"],
  },
];

export default function Services() {
  return (
    <Box className={styles.page}>
      <Header />
      <Box component="main" className={styles.main}>
        {/* Hero Section */}
        <Box component="section" className={styles.hero}>
          <Box className={styles.container4xl}>
            <Typography component="h1" className={styles.heroTitle}>
              Our Services
            </Typography>
            <Typography component="p" className={styles.heroLead}>
              Comprehensive IT solutions tailored to your business needs
            </Typography>
          </Box>
        </Box>

        {/* Under Progress Section */}
        <Box component="section" className={styles.progressSection}>
          <Box className={styles.container4xl}>
            <Box className={styles.progressCard}>
              {/* Icon */}
              <Box className={styles.progressIcon}>
                <StrokeIcon className={styles.progressSvg}>
                  <path
                    {...strokeProps}
                    d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 11.172V5L8 4z"
                  />
                </StrokeIcon>
              </Box>

              {/* Content */}
              <Typography component="h2" className={styles.progressTitle}>
                Services Page Under Development
              </Typography>
              <Typography component="p" className={styles.progressText}>
                We're working hard to bring you comprehensive service information. Our team is crafting detailed content
                about our IT solutions, support services, and maintenance offerings.
              </Typography>

              {/* Progress Indicator */}
              <Box className={styles.indicator}>
                <Box className={styles.dots}>
                  <Box className={styles.dot} />
                  <Box className={cx(styles.dot, styles.delay1)} />
                  <Box className={cx(styles.dot, styles.delay2)} />
                </Box>
                <Typography component="p" className={styles.comingSoon}>
                  Coming Soon...
                </Typography>
              </Box>

              {/* Call to Action */}
              <Box className={styles.cta}>
                <Typography component="h3" className={styles.ctaTitle}>
                  Need Immediate Assistance?
                </Typography>
                <Typography component="p" className={styles.ctaText}>
                  Contact our support team for any service inquiries
                </Typography>
                <Link href="mailto:support@infobellservices.com" className={styles.ctaButton}>
                  <StrokeIcon className={styles.ctaSvg}>
                    <path
                      {...strokeProps}
                      d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </StrokeIcon>
                  Contact Support
                </Link>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Features Preview */}
        <Box component="section" className={styles.expectSection}>
          <Box className={styles.container6xl}>
            <Typography component="h3" className={styles.expectTitle}>
              What to Expect
            </Typography>
            <Box className={styles.expectGrid}>
              {EXPECT.map((item) => (
                <Box key={item.title} className={styles.expectCard}>
                  <Box className={cx(styles.expectIcon, item.bg)}>
                    <StrokeIcon className={styles.expectSvg}>
                      {item.paths.map((d) => (
                        <path key={d} {...strokeProps} d={d} />
                      ))}
                    </StrokeIcon>
                  </Box>
                  <Typography component="h4" className={styles.expectCardTitle}>
                    {item.title}
                  </Typography>
                  <Typography component="p" className={styles.expectCardText}>
                    {item.text}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>
      <Footer />
    </Box>
  );
}
