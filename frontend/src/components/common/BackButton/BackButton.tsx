import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Button, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

export default function BackButton() {
  const { t } = useTranslation();

  const navigate = useNavigate();

  return (
    <Button
      onClick={() => navigate(-1)}
      variant="text"
      startIcon={<ArrowBackIcon color="primary" />}
    >
      <Typography
        component="span"
        color="textPrimary"
        sx={{ textTransform: "none", "&:hover": { bgcolor: "none" } }}
      >
        {t("common.back")}
      </Typography>
    </Button>
  );
}
