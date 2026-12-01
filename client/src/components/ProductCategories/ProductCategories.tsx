import { useQuery } from "@apollo/client";
import { Link as RouterLink } from "react-router-dom";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { CATEGORIES_QUERY } from "../../graphql/operations";
import { assetUrl } from "../../lib/assets";
import styles from "./ProductCategories.module.css";

export default function ProductCategories() {
  const { data } = useQuery(CATEGORIES_QUERY);
  const productCategories = data?.categories ?? [];

  return (
    <Box component="section" className={styles.section}>
      <Box className={styles.container}>
        {productCategories.map((category) => (
          <Box key={category.id} className={styles.category}>
            <Box className={styles.categoryHeader}>
              <Typography component="h2" className={styles.categoryTitle}>
                {category.title}
              </Typography>
              {/* "View More" button was commented out in the original */}
            </Box>

            <Box className={styles.grid}>
              {category.products.map((product) => (
                <Link
                  key={product.id}
                  component={RouterLink}
                  to={`/products/${product.slug}`}
                  className={styles.card}
                >
                  <Box className={styles.imageWrap}>
                    <Box
                      component="img"
                      src={assetUrl(product.image || "/uploads/placeholder.svg")}
                      alt={product.name}
                      className={styles.image}
                    />
                  </Box>
                  <Typography component="h3" className={styles.name}>
                    {product.name}
                  </Typography>
                </Link>
              ))}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
