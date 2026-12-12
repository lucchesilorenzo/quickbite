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

import EditMenuItemForm from "./EditMenuItemForm";

import { MenuItemResource } from "@/api/backend/models";

type EditMenuItemDialogProps = {
  menuItem: MenuItemResource;
  openEditMenuItemDialog: boolean;
  setOpenEditMenuItemDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function EditMenuItemDialog({
  menuItem,
  openEditMenuItemDialog,
  setOpenEditMenuItemDialog,
}: EditMenuItemDialogProps) {
  const { t } = useTranslation();

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  return (
    <Dialog
      open={openEditMenuItemDialog}
      onClose={() => setOpenEditMenuItemDialog(false)}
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
            onClick={() => setOpenEditMenuItemDialog(false)}
            sx={{ p: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>

        <DialogContent sx={{ p: 1 }}>
          <EditMenuItemForm
            menuItem={menuItem}
            setOpenEditMenuItemDialog={setOpenEditMenuItemDialog}
          />
        </DialogContent>
      </Stack>
    </Dialog>
  );
}
