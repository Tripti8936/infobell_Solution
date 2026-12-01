import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import styles from "./ManagementTeam.module.css";

export default function ManagementTeam() {
  return (
    <Box component="section" className={styles.section}>
      <Box className={styles.inner}>
        <Box className={styles.header}>
          <Typography component="h2" className={styles.title}>
            Management Team
          </Typography>
          <Box className={styles.divider} />
        </Box>

        <Box className={styles.list}>
          <Box className={styles.card}>
            <Typography component="h3" className={styles.name}>
              Kanchana Devi
            </Typography>
            <Typography component="p" className={styles.bio}>
              Kanachana Devi is a passionate and results-driven professional with over 8 years of experience in the
              Information Technology sector. She completed her Bachelor of Computer Applications (BCA) in 2016, equipping
              herself with a strong foundation in programming, database management, and software development. Her deep
              interest in technology and continuous learning has empowered her to contribute effectively to innovative IT
              projects across various domains. <br /> <br />
              As a key member of the team at InfoBell System & Services Pvt. Ltd., Kanachana plays a significant role in
              designing and delivering efficient IT solutions tailored to client needs. Her commitment to quality,
              attention to detail, and collaborative approach have made her an asset in achieving organizational goals.
              With a forward-looking mindset and dedication to excellence, she continues to grow as a valuable
              professional in the evolving digital landscape.
            </Typography>
          </Box>

          <Box className={styles.card}>
            <Typography component="h3" className={styles.name}>
              {" "}
              Bishnu Kumar Sah
            </Typography>
            <Typography component="p" className={styles.bio}>
              Bishnu Kumar Sah is a strategic and dedicated professional with over 8 years of experience in the
              Information Technology industry. He earned his Bachelor of Science degree in Mathematics in 2016, building a
              strong foundation in analytical thinking, problem-solving, and data-driven decision-making. Transitioning
              his passion for logic and structure into the world of technology, he has developed significant expertise in
              software solutions, systems integration, and IT project management.
              <br />
              <br /> Currently serving as the Chief Technology Officer (CTO) at InfoBell System & Services Pvt. Ltd.,
              Bishnu plays a key role in driving the company’s technical innovation and operational efficiency. His
              ability to bridge mathematical precision with real-world IT challenges makes him a valuable leader in
              today’s fast-paced tech environment. With a focus on scalable infrastructure and emerging technologies, he
              remains committed to steering InfoBell toward sustainable growth and technological excellence.
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
