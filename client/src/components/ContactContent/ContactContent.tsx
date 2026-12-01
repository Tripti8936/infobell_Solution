import { useState, type ChangeEvent, type FormEvent } from "react";
import { useMutation } from "@apollo/client";
import Box from "@mui/material/Box";
import FormLabel from "@mui/material/FormLabel";
import Typography from "@mui/material/Typography";
import UiButton from "../ui/UiButton";
import { UiInput, UiTextarea } from "../ui/UiInput";
import { UiCard, UiCardContent, UiCardHeader, UiCardTitle } from "../ui/UiCard";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "../icons/icons";
import { SUBMIT_CONTACT_MUTATION } from "../../graphql/operations";
import { cx } from "../../lib/assets";
import styles from "./ContactContent.module.css";

const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d104315.76613093211!2d80.91959752395903!3d26.79927755385681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x399be31ddee2a1dd%3A0x1748592710a61ec2!2s1st%20Floor%2C%20Bappa%20Complex%2C%20Arjunganj%2C%20Ahmamau%2C%20Lucknow%2C%20Uttar%20Pradesh%20226002!3m2!1d26.799301399999997!2d81.001999!5e1!3m2!1sen!2sin!4v1756072094207!5m2!1sen!2sin";

export default function ContactContent() {
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [submitContact] = useMutation(SUBMIT_CONTACT_MUTATION);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await submitContact({ variables: { input: formData } });
      setSubmitStatus("success");
      setFormData({ name: "", phone: "", email: "", message: "" });
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box component="section" className={styles.section}>
      <Box className={styles.container}>
        <Box className={styles.intro}>
          <Typography component="h2" className={styles.title}>
            Get In Touch
          </Typography>
          <Typography component="p" className={styles.lead}>
            Ready to transform your business with cutting-edge technology solutions? We'd love to hear from you and
            discuss how we can help.
          </Typography>
        </Box>

        <Box className={styles.grid}>
          {/* Contact Form */}
          <UiCard className={styles.formCard}>
            <UiCardHeader title={<UiCardTitle className={styles.formTitle}>Send us a Message</UiCardTitle>} />
            <UiCardContent>
              <Box component="form" onSubmit={handleSubmit} className={styles.form}>
                <Box>
                  <FormLabel htmlFor="name" className={styles.label}>
                    Full Name *
                  </FormLabel>
                  <UiInput
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    className={styles.field}
                  />
                </Box>

                <Box>
                  <FormLabel htmlFor="phone" className={styles.label}>
                    Phone Number *
                  </FormLabel>
                  <UiInput
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                    className={styles.field}
                  />
                </Box>

                <Box>
                  <FormLabel htmlFor="email" className={styles.label}>
                    Email Address *
                  </FormLabel>
                  <UiInput
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email address"
                    className={styles.field}
                  />
                </Box>

                <Box>
                  <FormLabel htmlFor="message" className={styles.label}>
                    Message *
                  </FormLabel>
                  <UiTextarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your requirements..."
                    className={styles.field}
                  />
                </Box>

                <UiButton type="submit" disabled={isSubmitting} className={styles.submit}>
                  {isSubmitting ? "Sending..." : "Send Message"}
                </UiButton>

                {submitStatus === "success" && (
                  <Typography component="p" className={styles.success}>
                    Message sent successfully!
                  </Typography>
                )}
                {submitStatus === "error" && (
                  <Typography component="p" className={styles.error}>
                    Failed to send message. Please try again.
                  </Typography>
                )}
              </Box>
            </UiCardContent>
          </UiCard>

          {/* Contact Information and Map */}
          <Box className={styles.side}>
            <Box className={styles.infoGrid}>
              <UiCard className={styles.infoCard}>
                <MapPinIcon className={styles.infoIcon} />
                <Typography component="h3" className={styles.infoTitle}>
                  Address
                </Typography>
                <Typography component="p" className={styles.infoText}>
                  Infobell System & Services Pvt. Ltd.
                  <br />
                  1st Floor, Bappa Complex, Arjunganj, Ahmamau, Lucknow, Uttar Pradesh
                  <br />
                  Pin code: 226002
                </Typography>
              </UiCard>
              <UiCard className={styles.infoCard}>
                <PhoneIcon className={styles.infoIcon} />
                <Typography component="h3" className={styles.infoTitle}>
                  Phone
                </Typography>
                <Typography component="p" className={styles.infoText}>
                  +91 7200418092
                  <br />
                  +91 7483582983
                </Typography>
              </UiCard>

              <UiCard className={styles.infoCard}>
                <MailIcon className={styles.infoIcon} />
                <Typography component="h3" className={styles.infoTitle}>
                  Email
                </Typography>
                <Typography component="p" className={styles.infoText}>
                  support@Infobell.co.in
                  <br />
                  support@infobllservices.com
                </Typography>
              </UiCard>

              <UiCard className={styles.infoCard}>
                <ClockIcon className={styles.infoIcon} />
                <Typography component="h3" className={styles.infoTitle}>
                  Business Hours
                </Typography>
                <Typography component="p" className={styles.infoText}>
                  Mon - Fri: 9:00 AM - 6:00 PM
                  <br />
                  Sat: 9:00 AM - 2:00 PM
                </Typography>
              </UiCard>
            </Box>

            {/* Location Map */}
            <UiCard className={styles.mapCard}>
              <UiCardHeader title={<UiCardTitle className={styles.mapTitle}>Our Location</UiCardTitle>} />
              <UiCardContent className={styles.mapContent}>
                <Box className={styles.mapFrameWrap}>
                  <Box
                    component="iframe"
                    src={MAP_SRC}
                    width="100%"
                    height="256"
                    className={styles.mapFrame}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Infobell System & Services Location"
                  />
                </Box>
              </UiCardContent>
            </UiCard>
          </Box>
        </Box>

        <Box className={styles.why}>
          <Box className={styles.whyIntro}>
            <Typography component="h3" className={styles.whyTitle}>
              Why Choose Infobell?
            </Typography>
            <Typography component="p" className={styles.whyLead}>
              Over 20 years of excellence in technology solutions and customer service
            </Typography>
          </Box>

          <Box className={styles.whyGrid}>
            {[
              {
                badge: "20+",
                color: styles.badgeBlue,
                title: "Years Experience",
                text: "Two decades of expertise in technology solutions and innovation",
              },
              {
                badge: "24/7",
                color: styles.badgeGreen,
                title: "Support Available",
                text: "Round-the-clock customer support for all your technical needs",
              },
              {
                badge: "100%",
                color: styles.badgePurple,
                title: "Customer Satisfaction",
                text: "Committed to delivering excellence and exceeding expectations",
              },
            ].map((item) => (
              <Box key={item.title} className={styles.whyItem}>
                <Box className={cx(styles.badge, item.color)}>
                  <Typography component="span" className={styles.badgeText}>
                    {item.badge}
                  </Typography>
                </Box>
                <Typography component="h4" className={styles.whyItemTitle}>
                  {item.title}
                </Typography>
                <Typography component="p" className={styles.whyItemText}>
                  {item.text}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
