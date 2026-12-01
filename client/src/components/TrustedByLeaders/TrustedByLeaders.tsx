import { useQuery } from "@apollo/client";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { BRANDS_QUERY } from "../../graphql/operations";
import { assetUrl } from "../../lib/assets";
import styles from "./TrustedByLeaders.module.css";

export default function TrustedByLeaders() {
  const { data } = useQuery(BRANDS_QUERY, { variables: { section: "trusted" } });
  const brands = data?.brands ?? [];

  return (
    <Box component="section" className={styles.section}>
      <Box className={styles.container}>
        <Typography component="h2" className={styles.title}>
          TRUSTED BY LEADERS
        </Typography>

        <Box className={styles.grid}>
          {brands.map((brand) => (
            <Box key={brand.id} className={styles.item}>
              <Box
                component="img"
                src={assetUrl(brand.logo || "/uploads/placeholder.svg")}
                alt={`${brand.name} logo`}
                className={styles.logo}
              />
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
