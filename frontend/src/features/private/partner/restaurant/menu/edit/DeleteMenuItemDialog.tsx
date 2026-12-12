import CloseIcon from "@mui/icons-material/Close";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  useMediaQuery,
} from "@mui/material";
import { useRestaurant } from "@partner/contexts/RestaurantProvider";
import { useDeleteMenuItem } from "@partner/hooks/restaurants/menu/items/useDeleteMenuItem";
import { useTranslation } from "react-i18next";

import { MenuItemResource } from "@/api/backend/models";

type DeleteMenuItemDialogProps = {
  menuItem: MenuItemResource;
  openDeleteMenuItemDialog: boolean;
  setOpenDeleteMenuItemDialog: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function DeleteMenuItemDialog({
  menuItem,
  openDeleteMenuItemDialog,
  setOpenDeleteMenuItemDialog,
}: DeleteMenuItemDialogProps) {
  const { t } = useTranslation();
  const { restaurantData } = useRestaurant();

  const { mutate: deleteMenuItem, isPending: isDeleting } = useDeleteMenuItem({
    restaurantId: restaurantData.data.id,
    menuItemId: menuItem.id,
    setOpenDeleteMenuItemDialog,
  });

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("lg"));

  function handleDeleteMenuItem() {
    deleteMenuItem();
  }

  return (
    <Dialog
      open={openDeleteMenuItemDialog}
      onClose={() => setOpenDeleteMenuItemDialog(false)}
      fullWidth={!isMobile}
      fullScreen={isMobile}
      disableRestoreFocus
    >
      <Stack spacing={2} sx={{ p: 2 }}>
        <Stack direction="row" sx={{ justifyContent: "space-between" }}>
          <DialogTitle sx={{ p: 0, fontWeight: 700 }}>
            {t("partner.menu.deleteMenuItem")}
          </DialogTitle>

          <IconButton
            color="inherit"
            aria-label={t("common.close")}
            onClick={() => setOpenDeleteMenuItemDialog(false)}
            sx={{ p: 0 }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>

        <DialogContent sx={{ p: 0 }}>
          {t("partner.menu.areYouSureDeleteMenuItem")}
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenDeleteMenuItemDialog(false)}>
            {t("common.cancel")}
          </Button>

          <Button
            onClick={handleDeleteMenuItem}
            disabled={isDeleting}
            loading={isDeleting}
            loadingIndicator={t("partner.menu.deleting")}
            autoFocus
          >
            {t("common.confirm")}
          </Button>
        </DialogActions>
      </Stack>
    </Dialog>
  );
}
