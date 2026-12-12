import { Box, Button, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

type MenuItemsEmptyProps = {
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
};

export default function MenuItemsEmpty({ setSearchTerm }: MenuItemsEmptyProps) {
  const { t } = useTranslation();

  return (
    <Stack
      sx={{
        alignItems: "center",
        justifyContent: "center",
        pb: 4,
      }}
    >
      <Box
        component="img"
        src="/no-results.png"
        alt={t("common.noResults")}
        sx={{ height: 150 }}
      />

      <Typography
        component="h2"
        variant="h5"
        sx={{ fontWeight: 700 }}
        gutterBottom
      >
        {t("menu.noResultsTitle")}
      </Typography>

      <Typography component="h4" variant="body1">
        {t("menu.noResultsSubtitle")}
      </Typography>

      <Box sx={{ mt: 3 }}>
        <Button variant="contained" onClick={() => setSearchTerm("")}>
          {t("menu.backToMenu")}
        </Button>
      </Box>
    </Stack>
  );
}
