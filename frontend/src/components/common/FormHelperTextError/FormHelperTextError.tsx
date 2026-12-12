import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import { Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

type FormHelperTextErrorProps = {
  message: string;
};

export default function FormHelperTextError({
  message,
}: FormHelperTextErrorProps) {
  const { t } = useTranslation();

  return (
    <Typography
      role="alert"
      component="span"
      variant="body2"
      color="error"
      sx={{ display: "flex", alignItems: "center", gap: 1 }}
    >
      <ErrorOutlineIcon fontSize="small" />
      {t(message, { defaultValue: message })}
    </Typography>
  );
}
