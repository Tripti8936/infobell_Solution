import { useState } from "react";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Typography from "@mui/material/Typography";
import { ChevronLeftIcon, ChevronRightIcon } from "../icons/icons";
import { cx } from "../../lib/assets";
import styles from "./CustomerTestimonials.module.css";

const testimonials = [
  {
    text: "Thank you for your exceptional service! Your professionalism and commitment to quality are truly commendable. We appreciate the outstanding support and solutions provided by Infobell System & Services Pvt. Ltd. Keep up the great work!",
    author: "Tech Solutions Inc.",
  },
  {
    text: "Infobell has been our trusted technology partner for over 3 years. Their innovative solutions and reliable support have helped us streamline our operations and improve efficiency across all departments.",
    author: "Global Enterprises Ltd.",
  },
  {
    text: "Outstanding service quality and professional approach. The team at Infobell consistently delivers beyond expectations and provides excellent technical support whenever needed.",
    author: "Digital Innovations Corp.",
  },
];

const stats = [
  { value: "500+", label: "Happy Customers", color: styles.blue },
  { value: "15+", label: "Brand Partners", color: styles.green },
  { value: "10+", label: "Years Experience", color: styles.purple },
];

export default function CustomerTestimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = () => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () =>
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <Box component="section" className={styles.section}>
      <Box className={styles.container}>
        <Typography component="h2" className={styles.title}>
          Happy Clients
        </Typography>

        <Box className={styles.card}>
          <Typography component="h3" className={styles.subtitle}>
            What People Say About
          </Typography>

          <Box className={styles.row}>
            <ButtonBase onClick={prevTestimonial} className={styles.navButton} aria-label="Previous testimonial">
              <ChevronLeftIcon className={styles.navIcon} />
            </ButtonBase>

            <Box className={styles.quoteWrap}>
              <Typography component="p" className={styles.quote}>
                "{testimonials[currentTestimonial].text}"
              </Typography>
              <Typography component="p" className={styles.author}>
                - {testimonials[currentTestimonial].author}
              </Typography>
            </Box>

            <ButtonBase onClick={nextTestimonial} className={styles.navButton} aria-label="Next testimonial">
              <ChevronRightIcon className={styles.navIcon} />
            </ButtonBase>
          </Box>

          {/* Testimonial indicators */}
          <Box className={styles.dots}>
            {testimonials.map((_, index) => (
              <ButtonBase
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={cx(styles.dot, index === currentTestimonial && styles.dotActive)}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </Box>
        </Box>

        {/* Additional customer stats section */}
        <Box className={styles.stats}>
          {stats.map((stat) => (
            <Box key={stat.label} className={styles.stat}>
              <Box className={cx(styles.statValue, stat.color)}>{stat.value}</Box>
              <Box className={styles.statLabel}>{stat.label}</Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
