import { LinearProgress, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

type PasswordStrengthIndicatorProps = {
  strength: number;
};

export default function PasswordStrengthIndicator({
  strength,
}: PasswordStrengthIndicatorProps) {
  const { t } = useTranslation();

  return (
    <Stack spacing={1}>
      <LinearProgress
        variant="determinate"
        value={strength}
        sx={{
          borderRadius: 5,
          bgcolor: "#eee",
          "& .MuiLinearProgress-bar": {
            bgcolor: strength < 50 ? "red" : strength < 80 ? "orange" : "green",
          },
        }}
      />

      <Stack direction="row" spacing={0.5}>
        <Typography variant="body2" component="div">
          {t("common.passwordStrength")}:
        </Typography>

        <Typography variant="body2" component="span" sx={{ fontWeight: 700 }}>
          {strength < 50
            ? t("common.tooWeak")
            : strength < 80
              ? t("common.medium")
              : t("common.strong")}
        </Typography>
      </Stack>
    </Stack>
  );
}
