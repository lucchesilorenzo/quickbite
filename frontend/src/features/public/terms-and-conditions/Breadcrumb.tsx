import ChevronRightOutlinedIcon from "@mui/icons-material/ChevronRightOutlined";
import { Breadcrumbs, Link as MuiLink, Typography } from "@mui/material";
import { grey } from "@mui/material/colors";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export default function Breadcrumb() {
  const { t } = useTranslation();

  return (
    <Breadcrumbs
      separator={
        <ChevronRightOutlinedIcon fontSize="small" sx={{ color: "#FFFFFF" }} />
      }
      aria-label={t("common.breadcrumb")}
      sx={{
        bgcolor: grey[600],
        px: 2,
        borderRadius: 5,
        width: "fit-content",
      }}
    >
      <MuiLink
        component={Link}
        to="/"
        underline="hover"
        sx={{ color: "#FFFFFF", fontWeight: 700 }}
      >
        {t("common.home")}
      </MuiLink>

      <Typography sx={{ color: "#FFFFFF" }}>
        {t("nav.termsAndConditions")}
      </Typography>
    </Breadcrumbs>
  );
}
