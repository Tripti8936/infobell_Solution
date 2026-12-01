import Box from "@mui/material/Box";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import ContactContent from "../components/ContactContent/ContactContent";
import styles from "./Pages.module.css";

export default function Contact() {
  return (
    <Box className={styles.white}>
      <Header />
      {/* <ContactHero /> — disabled in the original as well (see components/ContactHero) */}
      <ContactContent />
      <Footer />
    </Box>
  );
}
