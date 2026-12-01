import Box from "@mui/material/Box";
import Header from "../components/Header/Header";
import AboutSection from "../components/AboutSection/AboutSection";
import ManagementTeam from "../components/ManagementTeam/ManagementTeam";
import QualityPolicy from "../components/QualityPolicy/QualityPolicy";
import Footer from "../components/Footer/Footer";
import styles from "./Pages.module.css";

export default function About() {
  return (
    <Box className={styles.stone100}>
      <Header />
      <AboutSection />
      <ManagementTeam />
      <QualityPolicy />
      <Footer />
    </Box>
  );
}
