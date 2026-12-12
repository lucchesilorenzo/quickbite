import CancelIcon from "@mui/icons-material/Cancel";
import EditIcon from "@mui/icons-material/Edit";
import Save from "@mui/icons-material/Save";
import { Button, Stack } from "@mui/material";
import { useFees } from "@partner/restaurant/settings/contexts/FeesProvider";
import { TRestaurantSettingsFeesFormSchema } from "@partner/schemas/restaurant-settings.schema";
import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";

import HeadingBlock from "@/components/common/HeadingBlock";

type FeesHeaderProps = {
  isUpdating: boolean;
};

export default function FeesHeader({ isUpdating }: FeesHeaderProps) {
  const { t } = useTranslation();
  const { editMode, setEditMode } = useFees();

  const {
    formState: { isSubmitting },
  } = useFormContext<TRestaurantSettingsFeesFormSchema>();

  function handleEditMode(e: React.MouseEvent<HTMLButtonElement>) {
    if (!editMode) {
      e.preventDefault();
      setEditMode(true);
    }
  }

  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      sx={{
        justifyContent: { sm: "space-between" },
        alignItems: { sm: "center" },
        mb: { xs: 2, sm: 0 },
      }}
    >
      <HeadingBlock
        title={t("partner.settings.fees")}
        description={t("partner.settings.feesDescription")}
        backButton
      />

      <Stack direction="row" spacing={2}>
        {editMode && (
          <Button
            variant="outlined"
            startIcon={<CancelIcon />}
            onClick={() => setEditMode(false)}
          >
            {t("common.cancel")}
          </Button>
        )}

        <Button
          type={editMode ? "submit" : "button"}
          variant="contained"
          loading={isSubmitting || isUpdating}
          loadingIndicator={t("common.saving")}
          startIcon={editMode ? <Save /> : <EditIcon />}
          onClick={handleEditMode}
        >
          {editMode ? t("common.save") : t("common.edit")}
        </Button>
      </Stack>
    </Stack>
  );
}
