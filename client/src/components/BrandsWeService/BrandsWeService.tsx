import { useQuery } from "@apollo/client";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { BRANDS_QUERY, type Brand } from "../../graphql/operations";
import { assetUrl, cx } from "../../lib/assets";
import styles from "./BrandsWeService.module.css";

const PER_ROW = 6;

function chunk(list: Brand[]): Brand[][] {
  const rows: Brand[][] = [];
  for (let i = 0; i < list.length; i += PER_ROW) rows.push(list.slice(i, i + PER_ROW));
  return rows;
}

export default function BrandsWeService() {
  const { data } = useQuery(BRANDS_QUERY, { variables: { section: "service" } });
  const rows = chunk(data?.brands ?? []);

  return (
    <Box component="section" className={styles.section}>
      <Box className={styles.container}>
        <Typography component="h1" className={styles.title}>
          Brands We Service
        </Typography>

        {rows.map((row, rowIndex) => {
          const isLast = rowIndex === rows.length - 1;
          // The original centres the short last row by starting it at column 2 on desktop.
          const centreLastRow = isLast && rows.length > 1 && row.length < PER_ROW;
          return (
            <Box key={rowIndex} className={cx(styles.row, !isLast && styles.rowSpaced)}>
              {row.map((brand, i) => (
                <Box key={brand.id} className={cx(styles.tile, centreLastRow && i === 0 && styles.colStart2)}>
                  <Box component="img" src={assetUrl(brand.logo)} alt={brand.name} className={styles.logo} />
                </Box>
              ))}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
