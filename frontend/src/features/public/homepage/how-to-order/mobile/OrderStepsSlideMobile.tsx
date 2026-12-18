import { SvgIconComponent } from "@mui/icons-material";
import { Stack, Typography, useMediaQuery } from "@mui/material";
import { useTranslation } from "react-i18next";

type OrderStepsSlideMobileProps = {
  step: {
    icon: SvgIconComponent;
    title: string;
    subtitle: string;
  };
};

export default function OrderStepsSlideMobile({
  step,
}: OrderStepsSlideMobileProps) {
  const { t } = useTranslation();

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  return (
    <Stack
      spacing={2}
      sx={{
        width: 1,
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      <step.icon color="primary" fontSize="large" />

      <Typography
        variant={isMobile ? "body1" : "h6"}
        component="h5"
        sx={{ fontWeight: 700 }}
      >
        {t(step.title)}
      </Typography>

      <Typography variant="body2" component="p">
        {t(step.subtitle)}
      </Typography>
    </Stack>
  );
}
