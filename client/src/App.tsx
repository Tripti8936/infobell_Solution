import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Offerings from "./pages/Offerings";
import OurCustomers from "./pages/OurCustomers";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import LoginPage from "./pages/Login";
import SignupPage from "./pages/Signup";
import ProductPage from "./pages/ProductPage";
import NotFound from "./pages/NotFound";

/** Next.js scrolled to the top on navigation; React Router doesn't by default. */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/offerings" element={<Offerings />} />
        <Route path="/our-customers" element={<OurCustomers />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/products/:slug" element={<ProductPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
