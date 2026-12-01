import FormLabel, { type FormLabelProps } from "@mui/material/FormLabel";
import styles from "./UiLabel.module.css";
import { cx } from "../../lib/assets";

/** MUI FormLabel styled like the original shadcn/ui Label. */
export default function UiLabel({ className, ...props }: FormLabelProps) {
  return <FormLabel className={cx(styles.root, className)} {...props} />;
}
