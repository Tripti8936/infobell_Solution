import Box from "@mui/material/Box";
import Header from "../components/Header/Header";
import BrandsWeService from "../components/BrandsWeService/BrandsWeService";
import CustomerTestimonials from "../components/CustomerTestimonials/CustomerTestimonials";
import Footer from "../components/Footer/Footer";
import styles from "./Pages.module.css";

export default function OurCustomers() {
  return (
    <Box className={styles.stone100}>
      <Header />
      <BrandsWeService />
      <CustomerTestimonials />
      <Footer />
    </Box>
  );
}
