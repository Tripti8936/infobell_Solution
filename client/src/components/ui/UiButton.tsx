import ButtonBase, { type ButtonBaseProps } from "@mui/material/ButtonBase";
import styles from "./UiButton.module.css";
import { cx } from "../../lib/assets";

type Variant = "default" | "outline";
type Size = "default" | "sm";

export type UiButtonProps = ButtonBaseProps & {
  variant?: Variant;
  size?: Size;
};

/**
 * MUI ButtonBase styled exactly like the original shadcn/ui Button.
 * Pass a CSS-module class via `className` to apply the same overrides the original used.
 */
export default function UiButton({ variant = "default", size = "default", className, ...props }: UiButtonProps) {
  return (
    <ButtonBase
      className={cx(
        styles.root,
        variant === "default" ? styles.default : styles.outline,
        size === "default" ? styles.sizeDefault : styles.sizeSm,
        className,
      )}
      {...props}
    />
  );
}
