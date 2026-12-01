import Card, { type CardProps } from "@mui/material/Card";
import CardHeader, { type CardHeaderProps } from "@mui/material/CardHeader";
import CardContent, { type CardContentProps } from "@mui/material/CardContent";
import Typography, { type TypographyProps } from "@mui/material/Typography";
import styles from "./UiCard.module.css";
import { cx } from "../../lib/assets";

/** MUI Card styled like the original shadcn/ui Card. */
export function UiCard({ className, ...props }: CardProps) {
  return <Card className={cx(styles.card, className)} {...props} />;
}

export function UiCardHeader({ className, ...props }: CardHeaderProps) {
  return <CardHeader className={cx(styles.header, className)} {...props} />;
}

export function UiCardTitle({ className, ...props }: TypographyProps) {
  return <Typography component="div" className={cx(styles.title, className)} {...props} />;
}

export function UiCardContent({ className, ...props }: CardContentProps) {
  return <CardContent className={cx(styles.content, className)} {...props} />;
}
