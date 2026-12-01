import { Link as RouterLink } from "react-router-dom";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import SvgIcon from "@mui/material/SvgIcon";
import Typography from "@mui/material/Typography";
import { cx, uploadUrl } from "../../lib/assets";
import styles from "./HomeHero.module.css";

function ArrowIcon() {
  return (
    <SvgIcon className={styles.arrow} viewBox="0 0 20 20">
      <path
        fillRule="evenodd"
        d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
        clipRule="evenodd"
      />
    </SvgIcon>
  );
}

const FEATURES = ["24/7 Support", "Modern Solutions", "Trusted by Leaders"];

export default function HomeHero() {
  return (
    <Box component="section" className={styles.hero}>
      <Box className={styles.dotsWrap}>
        <Box className={styles.dots} />
      </Box>

      <Box className={styles.container}>
        <Box className={styles.row}>
          <Box className={styles.col}>
            <Box className={cx(styles.showcase, styles.animateFloat)}>
              <Box className={styles.glass}>
                <Box
                  component="img"
                  src={uploadUrl("modern-pos-system.png")}
                  alt="Modern POS System Setup"
                  className={styles.showcaseImg}
                />
              </Box>
              <Box className={styles.bubbleAccent} />
              <Box className={styles.bubbleWhite} />
            </Box>
          </Box>

          <Box className={styles.copy}>
            <Box className={styles.headingGroup}>
              <Typography component="h1" className={cx(styles.title, styles.animateFadeIn)}>
                Modern Tools for Modern Commerce
              </Typography>
              <Typography component="p" className={cx(styles.subtitle, styles.animateFadeInDelay)}>
                Evolving to Empower
              </Typography>
              <Box className={cx(styles.rule, styles.animateScaleIn)} />
            </Box>

            <Box className={cx(styles.ctaRow, styles.animateSlideUp)}>
              <Link component={RouterLink} to="/offerings" className={cx(styles.cta, styles.ctaSales)}>
                <Box component="span" className={styles.ctaInner}>
                  SALES
                  <ArrowIcon />
                </Box>
              </Link>
              <Link component={RouterLink} to="/services" className={cx(styles.cta, styles.ctaServices)}>
                <Box component="span" className={styles.ctaInner}>
                  SERVICES
                  <ArrowIcon />
                </Box>
              </Link>
            </Box>

            <Box className={cx(styles.features, styles.animateFadeInDelay2)}>
              {FEATURES.map((feature) => (
                <Box key={feature} className={styles.feature}>
                  <Box className={styles.featureDot} />
                  <Typography component="span">{feature}</Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
