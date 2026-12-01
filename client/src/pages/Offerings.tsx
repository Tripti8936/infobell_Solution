import Box from "@mui/material/Box";
import Header from "../components/Header/Header";
import OfferingsHero from "../components/PageIntro/OfferingsHero";
import ProductCategories from "../components/ProductCategories/ProductCategories";
import Footer from "../components/Footer/Footer";
import styles from "./Pages.module.css";

export default function Offerings() {
  return (
    <Box className={styles.stone100}>
      <Header />
      <OfferingsHero />
      <ProductCategories />
      <Footer />
    </Box>
  );
}
