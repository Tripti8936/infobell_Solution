import InputBase, { type InputBaseProps } from "@mui/material/InputBase";
import styles from "./UiInput.module.css";
import { cx } from "../../lib/assets";

/** MUI InputBase styled like the original shadcn/ui Input. */
export function UiInput({ className, ...props }: InputBaseProps) {
  return <InputBase className={cx(styles.root, className)} {...props} />;
}

/**
 * MUI InputBase rendering a native <textarea>, styled like the original shadcn/ui Textarea.
 * Sizing comes from CSS `field-sizing: content` (as in the original), not MUI's JS autosize.
 */
export function UiTextarea({ className, inputProps, ...props }: Omit<InputBaseProps, "multiline">) {
  return (
    <InputBase
      inputComponent="textarea"
      className={cx(styles.root, styles.textarea, className)}
      inputProps={{ ...inputProps, className: cx(styles.textareaEl, inputProps?.className) }}
      {...props}
    />
  );
}
