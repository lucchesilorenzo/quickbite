import CloseIcon from "@mui/icons-material/Close";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  useMediaQuery,
} from "@mui/material";
import { useTranslation } from "react-i18next";

import EditMenuCategoryForm from "./EditMenuCategoryForm";

import { PartnerMenuCategoryResource } from "@/api/backend/models";

type EditMenuCategoryDialogProps = {
  menuCategory: PartnerMenuCategoryResource;
  openEditMenuCategoryDialog: boolean;
  setOpenEditMenuCategoryDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function EditMenuCategoryDialog({
  menuCategory,
  openEditMenuCategoryDialog,
  setOpenEditMenuCategoryDialog,
}: EditMenuCategoryDialogProps) {
  const { t } = useTranslation();

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  return (
    <Dialog
      open={openEditMenuCategoryDialog}
      onClose={() => setOpenEditMenuCategoryDialog(false)}
      fullWidth={!isMobile}
      fullScreen={isMobile}
      disableRestoreFocus
    >
      <Stack spacing={2} sx={{ p: 2 }}>
        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
          <DialogTitle sx={{ p: 0, fontWeight: 700 }}>
            {t("partner.menu.editMenuItem")}
          </DialogTitle>

          <IconButton
            color="inherit"
            aria-label={t("common.close")}
            onClick={() => setOpenEditMenuCategoryDialog(false)}
            sx={{ p: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>

        <DialogContent sx={{ p: 1 }}>
          <EditMenuCategoryForm
            menuCategory={menuCategory}
            setOpenEditMenuCategoryDialog={setOpenEditMenuCategoryDialog}
          />
        </DialogContent>
      </Stack>
    </Dialog>
  );
}
