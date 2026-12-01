import { useQuery } from "@apollo/client";
import { Link as RouterLink, useParams } from "react-router-dom";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Typography from "@mui/material/Typography";
import UiButton from "../components/ui/UiButton";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import { ArrowLeftIcon, PhoneIcon, ShoppingCartIcon, StarIcon } from "../components/icons/icons";
import { PRODUCT_PAGE_QUERY } from "../graphql/operations";
import { assetUrl, cx } from "../lib/assets";
import styles from "./ProductPage.module.css";

export default function ProductPage() {
  const { slug = "" } = useParams();
  const { data } = useQuery(PRODUCT_PAGE_QUERY, { variables: { slug } });
  const page = data?.productPage;

  return (
    <Box className={styles.page}>
      <Header />

      {/* Hero Section */}
      <Box component="section" className={styles.hero}>
        <Box className={styles.container}>
          <Link component={RouterLink} to="/offerings" className={styles.back}>
            <ArrowLeftIcon className={styles.backIcon} />
            Back to Offerings
          </Link>
          <Typography component="h1" className={styles.title}>
            {page?.title}
          </Typography>
          <Typography component="p" className={styles.description}>
            {page?.description}
          </Typography>
        </Box>
      </Box>

      {/* Products Grid */}
      <Box component="section" className={styles.productsSection}>
        <Box className={styles.container}>
          <Box className={styles.grid}>
            {page?.items.map((product) => (
              <Box key={product.id} className={styles.card}>
                <Box className={styles.cardBody}>
                  <Box className={styles.imageWrap}>
                    <Box
                      component="img"
                      src={assetUrl(product.image || "/uploads/placeholder.svg")}
                      alt={product.name}
                      className={styles.image}
                    />
                  </Box>

                  <Box className={styles.brandRow}>
                    <Typography component="span" className={styles.brand}>
                      {product.brand}
                    </Typography>
                  </Box>

                  <Typography component="h3" className={styles.name}>
                    {product.name}
                  </Typography>

                  <Box className={styles.ratingRow}>
                    <Box className={styles.stars}>
                      {[...Array(5)].map((_, i) => (
                        <StarIcon
                          key={i}
                          className={cx(styles.star, i < Math.floor(product.rating) ? styles.starOn : styles.starOff)}
                        />
                      ))}
                    </Box>
                    <Typography component="span" className={styles.ratingValue}>
                      ({product.rating})
                    </Typography>
                  </Box>

                  <Box className={styles.priceRow}>
                    <Typography component="p" className={styles.price}>
                      {product.price}
                    </Typography>
                  </Box>

                  <Box className={styles.features}>
                    <Typography component="h4" className={styles.featuresTitle}>
                      Key Features:
                    </Typography>
                    <List disablePadding className={styles.featureList}>
                      {product.features.map((feature, index) => (
                        <ListItem key={index} disablePadding className={styles.featureItem}>
                          <Box className={styles.featureDot} />
                          {feature}
                        </ListItem>
                      ))}
                    </List>
                  </Box>

                  <Box className={styles.actions}>
                    <UiButton className={styles.quote}>
                      <ShoppingCartIcon className={styles.quoteIcon} />
                      Get Quote
                    </UiButton>
                    <UiButton variant="outline" className={styles.call}>
                      <PhoneIcon className={styles.callIcon} />
                    </UiButton>
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      <Footer />
    </Box>
  );
}
