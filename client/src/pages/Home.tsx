import Box from "@mui/material/Box";
import Header from "../components/Header/Header";
import HomeHero from "../components/HomeHero/HomeHero";
import ServiceHighlights from "../components/ServiceHighlights/ServiceHighlights";
import WeEvolveSection from "../components/StatementSection/WeEvolveSection";
import ExpertiseSection from "../components/StatementSection/ExpertiseSection";
import TrustedByLeaders from "../components/TrustedByLeaders/TrustedByLeaders";
import Footer from "../components/Footer/Footer";
import styles from "./Pages.module.css";

export default function Home() {
  return (
    <Box className={styles.home}>
      <Header />
      <HomeHero />
      <ServiceHighlights />
      <WeEvolveSection />
      <ExpertiseSection />
      <TrustedByLeaders />
      <Footer />
    </Box>
  );
}
